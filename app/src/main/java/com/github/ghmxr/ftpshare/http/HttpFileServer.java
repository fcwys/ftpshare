package com.github.ghmxr.ftpshare.http;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.media.MediaMetadataRetriever;
import com.github.ghmxr.ftpshare.data.AccountPermissions;

import java.io.*;
import java.net.*;
import java.nio.channels.Channels;
import java.nio.channels.WritableByteChannel;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.*;
import java.util.zip.*;

/** Small streaming HTTP server. Each request has one connection and bounded worker resources. */
public final class HttpFileServer implements Closeable {
    public static final class User {
        public final String name;
        public final File root;
        public final boolean upload;
        private final int permissions;
        public User(String name, File root, boolean upload) {
            this(name, root, upload ? AccountPermissions.ALL : AccountPermissions.DOWNLOAD);
        }
        public User(String name, File root, int permissions) {
            this.name = name; this.root = root; this.permissions = permissions & AccountPermissions.ALL;
            this.upload = allows(AccountPermissions.UPLOAD);
        }
        public boolean allows(int required) { return (permissions & required) == required; }
        private void require(int required) throws Failure {
            if (!allows(required)) throw new Failure(403, "Access denied");
        }
    }
    public interface Config {
        String networks();
        User anonymous();
        User login(String name, String password);
        boolean zipEnabled();
        String defaultView();
        default boolean thumbnailsEnabled() { return true; }
        default boolean documentPreviewEnabled() { return true; }
        default long maxUploadBytes() { return HttpSettings.DEFAULT_UPLOAD_LIMIT_BYTES; }
        default long usableSpace(File directory) { return directory.getUsableSpace(); }
        default long noProgressTimeoutMillis() { return 60_000; }
        InputStream asset(String name) throws IOException;
        default String locations(String scope) { return "[]"; }
        default void saveLocations(String scope, String json) { }
        default String webSettings(String user) { return "{}"; }
        default void saveWebSettings(String user, String json) { }
    }
    private static final class Session {
        final User user;
        final long expires = System.currentTimeMillis() + 12 * 3600_000L;
        Session(User user) { this.user = user; }
    }
    public final HttpTransferIdle transferIdle = new HttpTransferIdle();
    private final Config config;
    private final ServerSocket listener;
    private volatile javax.net.ssl.SSLContext tls;
    private final Thread acceptThread;
    private final Object lifecycleLock = new Object();
    private final Set<Socket> clients = ConcurrentHashMap.newKeySet();
    private final Map<Socket, Long> progress = new ConcurrentHashMap<>();
    private final ScheduledExecutorService watchdog = Executors.newSingleThreadScheduledExecutor(r -> {
        Thread thread = new Thread(r, "http-progress"); thread.setDaemon(true); return thread;
    });
    private final Semaphore transferSlots = new Semaphore(4);
    private static final long DISK_RESERVE_BYTES = 64L * 1024 * 1024;
    private final Object uploadLock = new Object();
    private final Object webSettingsLock = new Object();
    private long reservedUploadBytes;
    private final Map<String, Session> sessions = new ConcurrentHashMap<>();
    private static final class Bundle {
        final String user, root, base;
        final List<String> paths;
        final long expires = System.currentTimeMillis() + 60_000;
        Bundle(User user, File root, File base, List<String> paths) { this.user = user.name; this.root = root.getPath(); this.base = base.getPath(); this.paths = paths; }
    }
    private final Map<String, Bundle> bundles = new ConcurrentHashMap<>();
    private final Object fsLock = new Object();
    private static final long LIST_CACHE_TTL = 2000;
    private static final int LIST_CACHE_LIMIT = 64;
    private static final int THUMBNAIL_CACHE_LIMIT = 512;
    private static final long THUMBNAIL_CACHE_BYTES = 12L * 1024 * 1024;
    private static final class ListCacheEntry {
        final long revision, directoryModified, expires;
        final String files;
        ListCacheEntry(long revision, long directoryModified, long expires, String files) { this.revision = revision; this.directoryModified = directoryModified; this.expires = expires; this.files = files; }
    }
    private final Object cacheLock = new Object();
    private final LinkedHashMap<String, ListCacheEntry> listCache = new LinkedHashMap<>(16, 0.75f, true);
    private final LinkedHashMap<String, byte[]> thumbnailCache = new LinkedHashMap<>(32, 0.75f, true);
    private long listRevision;
    private long thumbnailCacheBytes;
    private final ThreadPoolExecutor workers = new ThreadPoolExecutor(8, 8, 30, TimeUnit.SECONDS,
            new ArrayBlockingQueue<>(24));
    /** Disk-heavy work is isolated from request handling and bounded to protect the device. */
    private final ThreadPoolExecutor ioWorkers = new ThreadPoolExecutor(2, 2, 30, TimeUnit.SECONDS,
            new ArrayBlockingQueue<>(8), new ThreadPoolExecutor.AbortPolicy());
    private final Semaphore thumbnailSlots = new Semaphore(2);
    private static final long ZERO_COPY_MIN_BYTES = 1024L * 1024;
    private volatile boolean closed;
    public HttpFileServer(int port, Config config) throws IOException {
        this(port, config, null);
    }
    public HttpFileServer(int port, Config config, javax.net.ssl.SSLContext tls) throws IOException {
        validateNetworks(config.networks());
        this.config = config;
        this.tls = tls;
        workers.allowCoreThreadTimeOut(true);
        ioWorkers.allowCoreThreadTimeOut(true);
        acceptThread = new Thread(this::accept, "http-accept");
        listener = openListener(port, tls);
        try {
            acceptThread.setDaemon(true);
            acceptThread.start();
            watchdog.scheduleAtFixedRate(this::expireStalledConnections, 1, 1, TimeUnit.SECONDS);
        } catch (RuntimeException | Error e) {
            close();
            throw e;
        }
    }
    public int port() { return listener.getLocalPort(); }
    public void updateTlsContext(javax.net.ssl.SSLContext context) {
        if (tls == null || context == null) throw new IllegalArgumentException("HTTPS requires a TLS context");
        tls = context;
    }
    private static ServerSocket openListener(int port, javax.net.ssl.SSLContext tls) throws IOException {
        ServerSocket candidate = null;
        String phase = "create socket";
        try {
            // Retain the TCP socket so timeout/stop can interrupt a blocked TLS write.
            candidate = new ServerSocket();
            phase = "configure socket";
            candidate.setReuseAddress(true);
            phase = "bind";
            candidate.bind(new InetSocketAddress(port));
            return candidate;
        } catch (IOException | RuntimeException | Error e) {
            if (candidate != null) try { candidate.close(); } catch (IOException cleanup) { e.addSuppressed(cleanup); }
            if (!(e instanceof IOException)) throw e;
            String message = "HTTP listener " + phase + " (port=" + port + ", tls=" + (tls != null) + "): " + e.getMessage();
            IOException failure = e instanceof BindException ? new BindException(message) : new IOException(message);
            failure.initCause(e);
            throw failure;
        }
    }
    private void accept() {
        while (!closed) {
            try {
                Socket socket = listener.accept();
                boolean dispatched = false;
                try {
                    synchronized (lifecycleLock) {
                        if (closed) return;
                        socket.setSoTimeout(60_000);
                        socket.setTcpNoDelay(true);
                        clients.add(socket);
                        progress.put(socket, System.nanoTime());
                        try {
                            workers.execute(() -> handle(socket));
                            dispatched = true;
                        } catch (RejectedExecutionException ignored) { }
                    }
                } finally {
                    if (!dispatched) {
                        clients.remove(socket);
                        progress.remove(socket);
                        socket.close();
                    }
                }
            } catch (IOException e) { if (!closed) close(); }
        }
    }
    @Override public void close() {
        synchronized (lifecycleLock) {
            if (!closed) {
                closed = true;
                try { listener.close(); } catch (IOException ignored) { }
                for (Socket socket : clients) try { socket.close(); } catch (IOException ignored) { }
                workers.shutdownNow();
                ioWorkers.shutdownNow();
                watchdog.shutdownNow();
                progress.clear();
                sessions.clear();
                bundles.clear();
                synchronized (cacheLock) { listCache.clear(); thumbnailCache.clear(); thumbnailCacheBytes = 0; }
            }
        }
        // Closing the listener wakes accept(), but native socket cleanup may finish on that
        // thread. Wait outside the lock so a racing accepted connection can also be closed.
        if (Thread.currentThread() != acceptThread) {
            boolean interrupted = false;
            while (acceptThread.isAlive()) {
                try { acceptThread.join(); }
                catch (InterruptedException e) { interrupted = true; }
            }
            if (interrupted) Thread.currentThread().interrupt();
        }
    }
    private void expireStalledConnections() {
        long now = System.nanoTime();
        long timeout = TimeUnit.MILLISECONDS.toNanos(Math.max(1, config.noProgressTimeoutMillis()));
        progress.forEach((socket, last) -> {
            if (now - last >= timeout) try { socket.close(); } catch (IOException ignored) { }
        });
    }
    private void touch(Socket socket) { progress.computeIfPresent(socket, (key, previous) -> System.nanoTime()); }
    private Socket secureConnection(Socket socket) throws IOException {
        javax.net.ssl.SSLContext tls = this.tls;
        if (tls == null) return socket;
        javax.net.ssl.SSLSocket secure = (javax.net.ssl.SSLSocket) tls.getSocketFactory().createSocket(
                socket, socket.getInetAddress().getHostAddress(), socket.getPort(), true);
        try {
            secure.setUseClientMode(false);
            List<String> protocols = new ArrayList<>();
            for (String protocol : secure.getSupportedProtocols())
                if (protocol.equals("TLSv1.2") || protocol.equals("TLSv1.3")) protocols.add(protocol);
            secure.setEnabledProtocols(protocols.toArray(new String[0]));
            return secure;
        } catch (RuntimeException | Error e) { secure.close(); throw e; }
    }
    private void reserveUpload(File parent, long size) throws Failure {
        synchronized (uploadLock) {
            long available = config.usableSpace(parent) - DISK_RESERVE_BYTES;
            if (available < reservedUploadBytes || size > available - reservedUploadBytes)
                throw new Failure(507, "存储空间不足，需保留 64 MiB 可用空间");
            reservedUploadBytes += size;
        }
    }
    public static void validateNetworks(String networks) {
        if (networks.trim().isEmpty()) return;
        for (String entry : networks.trim().split("[,;\\s]+")) network(entry, null);
    }
    private static boolean network(String entry, InetAddress peer) {
        try {
            String[] parts = entry.split("/", -1);
            if (parts.length > 2 || !parts[0].matches("[0-9a-fA-F:.]+")) throw new IllegalArgumentException();
            byte[] address = InetAddress.getByName(parts[0]).getAddress();
            int bits = parts.length == 1 ? address.length * 8 : Integer.parseInt(parts[1]);
            if (bits < 0 || bits > address.length * 8) throw new IllegalArgumentException();
            if (peer == null) return true;
            byte[] remote = peer.getAddress();
            if (remote.length != address.length) return false;
            for (int i = 0; i < address.length; i++) {
                int mask = i * 8 >= bits ? 0 : (0xff << (8 - Math.min(8, bits - i * 8))) & 0xff;
                if ((address[i] & mask) != (remote[i] & mask)) return false;
            }
            return true;
        } catch (Exception e) { throw new IllegalArgumentException("无效的网段：" + entry); }
    }
    private boolean allowed(InetAddress peer) {
        String networks = config.networks().trim();
        if (networks.isEmpty()) return true;
        for (String entry : networks.split("[,;\\s]+")) if (network(entry, peer)) return true;
        return false;
    }
    private static final class Failure extends Exception {
        final int status;
        final String extra;
        Failure(int status, String message) { this(status, message, null); }
        Failure(int status, String message, String extra) {
            super(status == 401 ? "Authentication failed" : status == 403 ? "Access denied" : message);
            this.status = status; this.extra = status == 401 || status == 403 ? null : extra;
        }
    }
    private static String line(InputStream in) throws IOException {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        for (int b; (b = in.read()) != -1;) {
            if (b == '\n') return new String(bytes.toByteArray(), StandardCharsets.US_ASCII).replace("\r", "");
            if (bytes.size() >= 8192) throw new IOException("Header too large");
            bytes.write(b);
        }
        throw new EOFException();
    }
    private void handle(Socket socket) {
        boolean[] started = { false };
        boolean transferring = false;
        // Capture the peer before TLS wrapping so the network policy always uses
        // the address that opened this TCP connection, never a request header.
        InetAddress peer = socket.getInetAddress();
        try (Socket transport = socket; Socket connection = secureConnection(transport)) {
            InputStream in = new BufferedInputStream(new FilterInputStream(connection.getInputStream()) {
                @Override public int read() throws IOException { int n = super.read(); if (n >= 0) touch(socket); return n; }
                @Override public int read(byte[] b, int off, int len) throws IOException {
                    int n = in.read(b, off, len); if (n > 0) touch(socket); return n;
                }
            }, 64 * 1024);
            OutputStream out = new BufferedOutputStream(new FilterOutputStream(connection.getOutputStream()) {
                @Override public void write(int b) throws IOException { out.write(b); touch(socket); }
                @Override public void write(byte[] b, int off, int len) throws IOException {
                    // Small writes expose progress even when a later socket write blocks.
                    while (len > 0) { int n = Math.min(len, 8192); out.write(b, off, n); touch(socket); off += n; len -= n; }
                }
            }, 64 * 1024);
            try {
                if (!allowed(peer)) return;
                String[] request = line(in).split(" ");
                if (request.length != 3) throw new Failure(400, "请求无效");
                Map<String, String> headers = new HashMap<>();
                for (int count = 0;; count++) {
                    String header = line(in);
                    if (header.isEmpty()) break;
                    int colon = header.indexOf(':');
                    if (count >= 64 || colon < 1) throw new Failure(400, "请求头无效");
                    String key = header.substring(0, colon).toLowerCase(Locale.ROOT);
                    if (headers.put(key, header.substring(colon + 1).trim()) != null) throw new Failure(400, "重复请求头");
                }
                // Accept a local hostname (including mDNS) while rejecting hosts
                // that resolve somewhere other than this listener's address.
                String host = headers.getOrDefault("host", "");
                if (!validHost(host, connection.getLocalAddress(), connection.getInetAddress().isLoopbackAddress()))
                    throw new Failure(403, "请使用设备 IP 地址或本机域名访问");
                String method = request[0];
                URI uri = URI.create(request[1]);
                String path = uri.getPath();
                Map<String, String> query = query(uri.getRawQuery());
                boolean post = method.equals("POST");
                boolean uploadRequest = path.equals("/api/upload") && post;
                if (!post && !method.equals("GET") && !(method.equals("HEAD") && (path.equals("/api/media") || path.equals("/api/download") || path.equals("/api/document") || path.startsWith("/file-viewer/3.4.2/")))) throw new Failure(405, "方法不支持");
                if (headers.containsKey("transfer-encoding")) throw new Failure(400, "需要 Content-Length");
                if (post && !"1".equals(headers.get("x-ftpshare"))) throw new Failure(403, "请求验证失败");
                // Separate names prevent an old Secure cookie from blocking HTTP logins.
                boolean secure = connection instanceof javax.net.ssl.SSLSocket;
                String cookieName = secure ? "ftpshares" : "ftpshare";
                String cookiePrefix = cookieName + "=";
                String cookieAttributes = "; Path=/; HttpOnly; SameSite=Strict" + (secure ? "; Secure" : "");
                String token = "";
                for (String cookie : headers.getOrDefault("cookie", "").split(";"))
                    if (cookie.trim().startsWith(cookiePrefix)) token = cookie.trim().substring(cookiePrefix.length());
                sessions.entrySet().removeIf(e -> e.getValue().expires < System.currentTimeMillis());
                if (path.equals("/api/login") && post) {
                    long length = length(headers);
                    if (length > 8192) throw new Failure(413, "登录信息过长");
                    ByteArrayOutputStream body = new ByteArrayOutputStream();
                    copy(in, body, length);
                    Map<String, String> form = query(body.toString("UTF-8"));
                    String name = form.getOrDefault("name", ""), password = form.getOrDefault("password", "");
                    try { name = new String(Base64.getDecoder().decode(name), StandardCharsets.UTF_8); password = new String(Base64.getDecoder().decode(password), StandardCharsets.UTF_8); }
                    catch (IllegalArgumentException e) { throw new Failure(400, "登录编码无效"); }
                    User authenticated = config.login(name, password);
                    if (authenticated == null) throw new Failure(401, "用户名或密码错误");
                    if (sessions.size() >= 256) throw new Failure(503, "登录会话已满，请稍后重试");
                    byte[] random = new byte[32]; new SecureRandom().nextBytes(random);
                    String next = Base64.getUrlEncoder().withoutPadding().encodeToString(random);
                    sessions.remove(token);
                    sessions.put(next, new Session(authenticated));
                    respond(out, started, 200, "{}", "Set-Cookie: " + cookiePrefix + next + cookieAttributes + "\r\n");
                } else if (path.equals("/api/logout") && post) {
                    sessions.remove(token);
                    respond(out, started, 200, "{}", "Set-Cookie: " + cookiePrefix + "; Max-Age=0" + cookieAttributes + "\r\n");
                } else if ((method.equals("GET") || method.equals("HEAD")) && path.startsWith("/file-viewer/3.4.2/")) {
                    if (!config.documentPreviewEnabled()) throw new Failure(403, "文档在线预览未启用");
                    // Serve only the pinned vendor tree. Stream large engines without
                    // retaining raw and gzip copies of every asset in Android memory.
                    if (!path.matches("/file-viewer/3\\.4\\.2/(?:[A-Za-z0-9_@+.,() -]+/)*[A-Za-z0-9_@+.,() -]+")
                            || Arrays.asList(path.split("/")).contains("..") || Arrays.asList(path.split("/")).contains("."))
                        throw new Failure(404, "资源不存在");
                    InputStream resource;
                    try { resource = config.asset(path.substring(1)); }
                    catch (IOException e) { throw new Failure(404, "资源不存在"); }
                    try (InputStream data = resource) {
                        head(out, started, 200, assetType(path), -1, "Cache-Control: public, max-age=31536000, immutable\r\n" + viewerAssetPolicy(path));
                        if (!method.equals("HEAD")) copy(data, out, -1);
                    }
                } else if (method.equals("GET") && (path.equals("/") || path.equals("/app.js") || path.equals("/style.css") || path.equals("/scrollbars.css") || path.equals("/favicon.ico") || path.equals("/preview-formats.js") || path.equals("/preview.html") || path.equals("/document-preview.js") || path.equals("/document-preview.css"))) {
                    if ((path.equals("/preview.html") || path.startsWith("/document-preview.")) && !config.documentPreviewEnabled()) throw new Failure(403, "文档在线预览未启用");
                    String asset = path.equals("/") ? "index.html" : path.substring(1);
                    String type = assetType(asset);
                    StaticAsset entry = staticAsset(asset);
                    boolean compressed = headers.getOrDefault("accept-encoding", "").matches(".*\\bgzip\\b.*") && !headers.get("accept-encoding").contains("gzip;q=0");
                    byte[] data = compressed ? entry.gzip : entry.data;
                    // The embedded copy of the preview page allows same-origin framing.
                    // It is still a distinct CSP representation, so it must not share
                    // a validator with the standalone page that denies all framing.
                    boolean embeddedPreview = asset.equals("preview.html") && "1".equals(query.get("embed"));
                    String etag = "\"" + entry.digest + (compressed ? "-gzip" : "") + (embeddedPreview ? "-embed" : "") + "\"";
                    String policy = !asset.equals("index.html") && entry.digest.equals(query.get("v")) ? "public, max-age=31536000, immutable" : "public, no-cache";
                    String caching = "Cache-Control: " + policy + "\r\nVary: Accept-Encoding\r\nETag: " + etag + "\r\n" + (compressed ? "Content-Encoding: gzip\r\n" : "");
                    if (asset.equals("preview.html")) caching += previewPolicy(embeddedPreview);
                    if (etag.equals(headers.get("if-none-match"))) head(out, started, 304, type, -1, caching);
                    else { head(out, started, 200, type, data.length, caching); out.write(data); }
                } else {
                    Session session = sessions.get(token);
                    User user = session == null ? config.anonymous() : session.user;
                    if (user == null) throw new Failure(401, "请登录后访问");
                    switch (path) {
                        case "/api/download": case "/api/media": case "/api/document":
                        case "/api/file": case "/api/thumbnail": case "/api/bundle":
                            user.require(AccountPermissions.DOWNLOAD); break;
                        case "/api/upload": case "/api/upload-check":
                            user.require(AccountPermissions.UPLOAD); break;
                        case "/api/mkdir": user.require(AccountPermissions.CREATE_DIRECTORY); break;
                        case "/api/rename": case "/api/move": user.require(AccountPermissions.RENAME); break;
                        case "/api/delete": user.require(AccountPermissions.DELETE); break;
                        case "/api/copy": user.require(AccountPermissions.DOWNLOAD | AccountPermissions.UPLOAD); break;
                    }
                    if (((path.equals("/api/download") || path.equals("/api/media") || path.equals("/api/document") || path.equals("/api/file")) && !post && !method.equals("HEAD")) || (path.equals("/api/bundle") && !post) || uploadRequest) {
                        if (!transferSlots.tryAcquire()) throw new Failure(503, "传输繁忙，请稍后重试");
                        transferring = true; transferIdle.begin();
                    }
                    File root = user.root.getCanonicalFile();
                    if (!root.isDirectory()) throw new Failure(404, "共享目录不存在");
                    File file = resolve(root, query.getOrDefault("path", ""));
                    if (path.equals("/api/upload-check") && !post) {
                        if (file.equals(root)) throw new Failure(400, "上传路径无效");
                        if (file.exists()) throw new Failure(409, "目标位置存在同名项目", ",\"code\":\"conflict\",\"name\":" + quote(file.getName()));
                        respond(out, started, 200, "{}", "");
                    } else if (path.equals("/api/list") && !post) {
                        if (!file.isDirectory()) throw new Failure(404, "文件夹不存在");
                        // Folder sizes are loaded only for rows that become visible. This keeps
                        // a directory listing from walking every child directory first.
                        boolean deferredCounts = "0".equals(query.get("counts"));
                        String filesJson = listFilesJson(root, file, "1".equals(query.get("refresh")), !deferredCounts);
                        WebPreferences savedPreferences = WebPreferences.parse(config.webSettings(user.name));
                        String json = "{\"user\":" + quote(user.name)
                                + ",\"scope\":" + quote(user.name + ":" + Integer.toHexString(root.getPath().hashCode()))
                                + ",\"upload\":" + user.upload + ",\"zip\":" + config.zipEnabled()
                                + ",\"download\":" + user.allows(AccountPermissions.DOWNLOAD)
                                + ",\"delete\":" + user.allows(AccountPermissions.DELETE)
                                + ",\"rename\":" + user.allows(AccountPermissions.RENAME)
                                + ",\"createDirectory\":" + user.allows(AccountPermissions.CREATE_DIRECTORY)
                                + ",\"defaultView\":" + quote(config.defaultView()) + ",\"thumbnails\":" + (config.thumbnailsEnabled() && user.allows(AccountPermissions.DOWNLOAD))
                                + ",\"documentPreview\":" + (config.documentPreviewEnabled() && user.allows(AccountPermissions.DOWNLOAD))
                                + ",\"documentPreviewEnabled\":" + config.documentPreviewEnabled()
                                + ",\"webSettings\":" + savedPreferences.toJson() + ",\"files\":" + filesJson + "}";
                        respond(out, started, 200, json, "");
                    } else if (path.equals("/api/settings") && !post) {
                        WebPreferences savedPreferences = WebPreferences.parse(config.webSettings(user.name));
                        respond(out, started, 200, "{\"settings\":" + savedPreferences.toJson() + "}", "");
                    } else if (path.equals("/api/settings") && post) {
                        long size = length(headers);
                        if (size > 16384) throw new Failure(413, "设置内容过长");
                        ByteArrayOutputStream body = new ByteArrayOutputStream(); copy(in, body, size);
                        Map<String, String> form = query(body.toString("UTF-8"));
                        synchronized (webSettingsLock) {
                            WebPreferences preferences = WebPreferences.parse(config.webSettings(user.name));
                            try {
                                if ("folderSort".equals(form.get("key"))) {
                                    preferences.putFolderSort(form.get("path"), form.get("sort"), form.get("direction"));
                                } else preferences.put(form.get("key"), form.get("value"));
                            } catch (IllegalArgumentException e) { throw new Failure(400, "设置内容无效"); }
                            String saved = preferences.toJson();
                            config.saveWebSettings(user.name, saved);
                            respond(out, started, 200, "{\"settings\":" + saved + "}", "");
                        }
                    } else if (path.equals("/api/count") && !post) {
                        if (!file.isDirectory()) throw new Failure(404, "文件夹不存在");
                        respond(out, started, 200, "{\"count\":" + childCount(file, root) + "}", "");
                    } else if (path.equals("/api/bundle") && post) {
                        if (!config.zipEnabled()) throw new Failure(403, "ZIP 打包下载未开启");
                        long size = length(headers);
                        if (size > 256 * 1024) throw new Failure(413, "选择的项目过多");
                        ByteArrayOutputStream body = new ByteArrayOutputStream(); copy(in, body, size);
                        Map<String, String> form = query(body.toString("UTF-8"));
                        int count = Integer.parseInt(form.getOrDefault("count", "0"));
                        if (count < 1 || count > 1000) throw new Failure(400, "请选择 1–1000 个项目");
                        File base = resolve(root, form.getOrDefault("base", ""));
                        if (!base.isDirectory()) throw new Failure(400, "路径无效");
                        List<String> selected = new ArrayList<>();
                        for (int i = 0; i < count; i++) {
                            String relative = form.get("path" + i);
                            if (relative == null || relative.isEmpty()) throw new Failure(400, "选择路径无效");
                            File entry = resolve(root, relative);
                            if (!inside(base, entry) || entry.equals(base)) throw new Failure(400, "选择路径无效");
                            if (!entry.exists()) throw new Failure(404, "选择的文件不存在");
                            if (!selected.contains(relative)) selected.add(relative);
                        }
                        bundles.entrySet().removeIf(e -> e.getValue().expires < System.currentTimeMillis());
                        if (bundles.size() >= 128) throw new Failure(503, "下载任务已满");
                        String ticket = UUID.randomUUID().toString();
                        bundles.put(ticket, new Bundle(user, root, base, selected));
                        respond(out, started, 200, "{\"ticket\":" + quote(ticket) + "}", "");
                    } else if (path.equals("/api/bundle") && !post) {
                        if (!config.zipEnabled()) throw new Failure(403, "ZIP 打包下载未开启");
                        String ticket = query.getOrDefault("ticket", "");
                        Bundle bundle = bundles.get(ticket);
                        if (bundle == null || bundle.expires < System.currentTimeMillis()
                                || !bundle.user.equals(user.name) || !bundle.root.equals(root.getPath())) throw new Failure(404, "下载任务无效或已过期");
                        bundles.remove(ticket);
                        File base = new File(bundle.base).getCanonicalFile();
                        if (!inside(root, base) || !base.isDirectory()) throw new Failure(400, "路径无效");
                        List<File> files = new ArrayList<>();
                        for (String relative : bundle.paths) {
                            File entry = resolve(root, relative);
                            if (!inside(base, entry) || entry.equals(base)) throw new Failure(400, "选择路径无效");
                            if (!entry.exists()) throw new Failure(404, "选择的文件不存在");
                            files.add(entry);
                        }
                            runIo(() -> {
                                head(out, started, 200, "application/zip", -1, "Content-Disposition: attachment; filename=" + bundleFilename() + "\r\n");
                                ZipOutputStream zip = new ZipOutputStream(out);
                                zip.setLevel(Deflater.BEST_SPEED);
                                Set<String> visited = new HashSet<>();
                                for (File entry : files) {
                                    boolean nested = false;
                                    for (File other : files) if (!entry.equals(other) && other.isDirectory() && inside(other, entry)) { nested = true; break; }
                                    if (!nested) {
                                        String relative = base.toURI().relativize(entry.toURI()).getPath();
                                        zip(base, entry, relative, zip, visited);
                                    }
                                }
                                zip.finish();
                                return null;
                            });
                    } else if (path.equals("/api/download") && !post) {
                        if (!file.exists()) throw new Failure(404, "文件不存在");
                        if (file.isDirectory() && !config.zipEnabled()) throw new Failure(403, "文件夹 ZIP 下载未开启");
                        String filename = file.isDirectory() ? bundleFilename() : file.getName();
                        String disposition = "Content-Disposition: attachment; filename*=UTF-8''" + URLEncoder.encode(filename, "UTF-8").replace("+", "%20") + "\r\n";
                        if (file.isDirectory()) {
                            if (method.equals("HEAD")) throw new Failure(405, "文件夹打包不支持HEAD请求");
                            File zipFile = file;
                            runIo(() -> {
                                head(out, started, 200, "application/zip", -1, disposition);
                                ZipOutputStream zip = new ZipOutputStream(out);
                                zip.setLevel(Deflater.BEST_SPEED);
                                zip(root, zipFile, zipFile.getName() + "/", zip, new HashSet<>());
                                zip.finish();
                                return null;
                            });
                        } else streamDownload(file,method,headers,out,started,disposition);
                    } else if (path.equals("/api/document") && !post) {
                        if (!config.documentPreviewEnabled()) throw new Failure(403, "文档在线预览未启用");
                        if (!file.isFile()) throw new Failure(404, "文件不存在");
                        // Fetch as bytes, never execute uploaded HTML/SVG in our origin.
                        streamDownload(file, method, headers, out, started, "Content-Disposition: attachment\r\n");
                    } else if (path.equals("/api/media") && !post) {
                        if (!file.isFile()) throw new Failure(404, "文件不存在");
                        String type = mediaType(file.getName());
                        if (type == null) throw new Failure(415, "此文件类型不支持预览");
                        long total = file.length(), start = 0, end = total - 1;
                        String range = headers.get("range");
                        boolean partial = range != null;
                        if (partial) {
                            try {
                                if (!range.matches("bytes=[0-9]*-[0-9]*") || total == 0) throw new IllegalArgumentException();
                                String[] parts = range.substring(6).split("-", -1);
                                if (parts[0].isEmpty()) {
                                    long suffix = Long.parseLong(parts[1]);
                                    if (suffix <= 0) throw new IllegalArgumentException();
                                    start = Math.max(0, total - suffix);
                                } else {
                                    start = Long.parseLong(parts[0]);
                                    if (!parts[1].isEmpty()) end = Math.min(end, Long.parseLong(parts[1]));
                                }
                                if (start > end || start >= total) throw new IllegalArgumentException();
                            } catch (IllegalArgumentException e) {
                                head(out, started, 416, type, 0, "Content-Range: bytes */" + total + "\r\nAccept-Ranges: bytes\r\n");
                                out.flush(); return;
                            }
                        }
                        long count = Math.max(0, end - start + 1);
                        String extra = "Accept-Ranges: bytes\r\nContent-Disposition: inline\r\n"
                                // Also isolate SVG when the media URL is opened directly.
                                + (type.equals("image/svg+xml") ? "Content-Security-Policy: sandbox; default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src data:; frame-ancestors 'none'; base-uri 'none'\r\n" : "")
                                + (partial ? "Content-Range: bytes " + start + "-" + end + "/" + total + "\r\n" : "");
                        try (FileInputStream data = new FileInputStream(file)) {
                            data.getChannel().position(start);
                            head(out, started, partial ? 206 : 200, type, count, extra);
                            if (!method.equals("HEAD")) copy(data, out, count);
                        }
                    } else if (uploadRequest) {
                        long size = length(headers);
                        long limit = config.maxUploadBytes();
                        if (limit > 0 && size > limit) throw new Failure(413, "超过单文件上传限制");
                        File parent = file.getParentFile();
                        if (file.equals(root)) throw new Failure(400, "上传路径无效");
                        if (!parent.isDirectory()) user.require(AccountPermissions.CREATE_DIRECTORY);
                        if (!parent.isDirectory() && !parent.mkdirs()) throw new Failure(403, "无法创建目录");
                        reserveUpload(parent, size);
                        File temp = null;
                        final long[] reservation = { size };
                        try {
                            temp = File.createTempFile(".ftpshare-upload-", ".tmp", parent);
                            final File uploadTemp = temp;
                            runIo(() -> {
                                boolean complete = false;
                                try (OutputStream data = new FileOutputStream(uploadTemp)) {
                                    byte[] buffer = transferBuffer.get();
                                    long remaining = size;
                                    while (remaining > 0) {
                                        if (Thread.currentThread().isInterrupted()) throw new InterruptedIOException();
                                        int n = in.read(buffer, 0, (int) Math.min(buffer.length, remaining));
                                        if (n < 0) throw new EOFException();
                                        synchronized (uploadLock) {
                                            if (reservation[0] == 0) throw new InterruptedIOException();
                                            if (config.usableSpace(parent) - DISK_RESERVE_BYTES < n)
                                                throw new Failure(507, "存储空间不足，上传已停止");
                                            data.write(buffer, 0, n);
                                            reservedUploadBytes -= n; reservation[0] -= n;
                                        }
                                        remaining -= n;
                                    }
                                    complete = true;
                                } finally { if (!complete) uploadTemp.delete(); }
                                return null;
                            });
                            synchronized (fsLock) {
                                String strategy = query.getOrDefault("conflict", "conflict");
                                if (!strategy.equals("conflict") && !strategy.equals("skip") && !strategy.equals("keep") && !strategy.equals("replace"))
                                    throw new Failure(400, "冲突处理方式无效");
                                if (file.exists()) {
                                    if (strategy.equals("skip")) {
                                        respond(out, started, 200, "{\"skipped\":true}", "");
                                        out.flush();
                                        return;
                                    }
                                    if (strategy.equals("keep")) file = uniqueTarget(file, parent);
                                    else if (!strategy.equals("replace") || !file.isFile())
                                        throw new Failure(409, "目标位置存在同名项目", ",\"code\":\"conflict\",\"name\":" + quote(file.getName()));
                                }
                                File backup = null;
                                if (strategy.equals("replace") && file.exists()) {
                                    backup = File.createTempFile(".ftpshare-upload-", ".bak", parent);
                                    if (!backup.delete() || !file.renameTo(backup)) {
                                        backup.delete();
                                        throw new Failure(500, "无法替换目标文件");
                                    }
                                }
                                if (!temp.renameTo(file)) {
                                    if (backup != null) backup.renameTo(file);
                                    throw new Failure(500, "无法保存文件");
                                }
                                if (backup != null) backup.delete();
                            }
                        } finally {
                            if (temp != null) temp.delete();
                            synchronized (uploadLock) { reservedUploadBytes -= reservation[0]; reservation[0] = 0; }
                        }
                        invalidateListCache();
                        respond(out, started, 200, "{}", "");
                    } else if (path.equals("/api/mkdir") && post) {
                        if (file.exists() && "1".equals(query.get("exclusive"))) throw new Failure(409, "同名文件或文件夹已存在");
                        if (!file.mkdirs() && !file.isDirectory()) throw new Failure(403, "无法创建文件夹");
                        invalidateListCache();
                        respond(out, started, 200, "{}", "");
                    } else if (path.equals("/api/thumbnail") && !post) {
                        if (!file.isFile()) throw new Failure(404, "文件不存在");
                        int size = intParam(query.get("size"), 240, 48, 1024);
                        String etag = "\"" + file.lastModified() + "-" + file.length() + "-" + size + "\"";
                        String caching = "Cache-Control: private, no-cache\r\nETag: " + etag + "\r\n";
                        if (etag.equals(headers.get("if-none-match"))) { head(out, started, 304, "image/jpeg", -1, caching); out.flush(); return; }
                        if (!thumbnailSlots.tryAcquire()) throw new Failure(503, "缩略图正在生成，请稍后重试");
                        byte[] jpeg;
                        File thumbnailFile = file;
                        try { jpeg = runIo(() -> cachedThumbnail(thumbnailFile, size)); } finally { thumbnailSlots.release(); }
                        head(out, started, 200, "image/jpeg", jpeg.length, caching);
                        out.write(jpeg);
                    } else if (path.equals("/api/file") && !post) {
                        if (!file.isFile()) throw new Failure(404, "文件不存在");
                        String inline = inlineType(file.getName());
                        String type = inline == null ? "application/octet-stream" : inline;
                        try (FileInputStream data = new FileInputStream(file)) {
                            head(out, started, 200, type, file.length(),
                                    "Content-Disposition: " + (inline == null ? "attachment" : "inline") + "; filename*=UTF-8''"
                                            + URLEncoder.encode(file.getName(), "UTF-8").replace("+", "%20") + "\r\n");
                            copy(data, out, file.length());
                        }
                    } else if (path.equals("/api/search") && !post) {
                        String keyword = query.getOrDefault("q", "");
                        if (keyword.isEmpty()) throw new Failure(400, "请输入搜索关键词");
                        respond(out, started, 200, search(root, keyword, intParam(query.get("limit"), 300, 1, 1000)), "");
                    } else if (path.equals("/api/locations") && !post) {
                        String scope = user.name + ":" + Integer.toHexString(root.getPath().hashCode());
                        synchronized (fsLock) {
                            respond(out, started, 200, "{\"locations\":" + locationsJson(parseLocations(config.locations(scope))) + "}", "");
                        }
                    } else if (path.equals("/api/locations") && post) {
                        user.require(AccountPermissions.UPLOAD);
                        Map<String, String> form = form(in, headers, 64 * 1024);
                        String action = form.getOrDefault("action", "");
                        String locationPath = form.get("path");
                        if (locationPath == null || locationPath.isEmpty()) throw new Failure(400, "路径无效");
                        File locationDir = resolve(root, locationPath);
                        if (locationDir.equals(root)) throw new Failure(400, "路径无效");
                        locationPath = relative(root, locationDir);
                        String scope = user.name + ":" + Integer.toHexString(root.getPath().hashCode());
                        synchronized (fsLock) {
                            List<String[]> locations = parseLocations(config.locations(scope));
                            if (action.equals("add")) {
                                if (!locationDir.isDirectory()) throw new Failure(404, "文件夹不存在");
                                boolean present = false;
                                for (String[] item : locations) if (item[0].equals(locationPath)) { present = true; break; }
                                if (!present) {
                                    if (locations.size() >= 100) throw new Failure(409, "收藏位置已达上限");
                                    locations.add(new String[]{locationPath, ""});
                                    config.saveLocations(scope, locationsJson(locations));
                                }
                            } else if (action.equals("remove")) {
                                for (Iterator<String[]> it = locations.iterator(); it.hasNext();)
                                    if (it.next()[0].equals(locationPath)) it.remove();
                                config.saveLocations(scope, locationsJson(locations));
                            } else if (action.equals("rename")) {
                                String remark = form.getOrDefault("remarkName", "").trim();
                                if (remark.length() > 80) throw new Failure(400, "备注名称不能超过80个字符");
                                boolean found = false;
                                for (String[] item : locations) if (item[0].equals(locationPath)) { item[1] = remark; found = true; break; }
                                if (!found) throw new Failure(404, "收藏位置不存在");
                                config.saveLocations(scope, locationsJson(locations));
                            } else throw new Failure(400, "操作无效");
                            respond(out, started, 200, "{\"locations\":" + locationsJson(locations) + "}", "");
                        }
                    } else if (path.equals("/api/rename") && post) {
                        Map<String, String> form = form(in, headers, 64 * 1024);
                        String name = form.get("name");
                        validateName(name);
                        String relativePath = form.get("path");
                        if (relativePath == null || relativePath.isEmpty()) throw new Failure(400, "路径无效");
                        File source = resolve(root, relativePath);
                        if (source.equals(root)) throw new Failure(400, "不能重命名共享根目录");
                        synchronized (fsLock) {
                            if (!source.exists()) throw new Failure(404, "文件不存在");
                            if (!source.getName().equals(name)) {
                                File target = new File(source.getParentFile(), name);
                                if (!inside(root, target.getCanonicalFile())) throw new Failure(400, "路径无效");
                                if (target.exists()) throw new Failure(409, "同名项目已存在", ",\"code\":\"conflict\"");
                                boolean done = source.renameTo(target);
                                if (!done) {
                                    try {
                                        copyRecursive(root, source, target);
                                        done = deleteRecursive(source);
                                    } catch (IOException e) { done = false; }
                                    if (!done) { deleteRecursive(target); throw new Failure(500, "重命名失败"); }
                                }
                            }
                            invalidateListCache();
                            respond(out, started, 200, "{\"name\":" + quote(name) + "}", "");
                        }
                    } else if (path.equals("/api/delete") && post) {
                        Map<String, String> form = form(in, headers, 256 * 1024);
                        int count;
                        try { count = Integer.parseInt(form.getOrDefault("count", "0")); }
                        catch (NumberFormatException e) { count = 0; }
                        if (count < 1 || count > 1000) throw new Failure(400, "请选择 1–1000 个项目");
                        int deleted = 0;
                        synchronized (fsLock) {
                            for (int i = 0; i < count; i++) {
                                String relativePath = form.get("path" + i);
                                if (relativePath == null || relativePath.isEmpty()) throw new Failure(400, "选择路径无效");
                                File entry = resolve(root, relativePath);
                                if (entry.equals(root)) throw new Failure(400, "不能删除共享根目录");
                                if (!entry.exists()) throw new Failure(404, "选择的文件不存在");
                                if (!deleteRecursive(entry)) throw new Failure(500, "删除失败");
                                deleted++;
                            }
                            invalidateListCache();
                        }
                        respond(out, started, 200, "{\"deleted\":" + deleted + "}", "");
                    } else if ((path.equals("/api/copy") || path.equals("/api/move")) && post) {
                        boolean move = path.equals("/api/move");
                        Map<String, String> form = form(in, headers, 64 * 1024);
                        String relativePath = form.get("path");
                        if (relativePath == null || relativePath.isEmpty()) throw new Failure(400, "路径无效");
                        File source = resolve(root, relativePath);
                        File destination = resolve(root, form.getOrDefault("dest", ""));
                        String strategy = form.getOrDefault("conflict", "");
                        if (strategy.isEmpty()) strategy = "conflict";
                        if (!strategy.equals("conflict") && !strategy.equals("skip") && !strategy.equals("keep") && !strategy.equals("replace"))
                            throw new Failure(400, "冲突处理方式无效");
                        String result;
                        synchronized (fsLock) {
                            if (!source.exists()) throw new Failure(404, "源文件不存在");
                            if (!move && source.isDirectory()) user.require(AccountPermissions.CREATE_DIRECTORY);
                            if (!destination.isDirectory()) throw new Failure(400, "目标文件夹不存在");
                            if (source.isDirectory() && inside(source, destination))
                                throw new Failure(400, move ? "不能移动到自身或其子目录" : "不能复制到自身或其子目录");
                            if (move && destination.equals(source.getParentFile())) {
                                result = "{\"path\":" + quote(relative(root, source)) + ",\"name\":" + quote(source.getName()) + "}";
                            } else {
                                File target = new File(destination, source.getName());
                                if (!inside(root, target.getCanonicalFile())) throw new Failure(400, "目标位置无效");
                                boolean skipped = false;
                                boolean unchanged = false;
                                if (target.exists()) {
                                    if (strategy.equals("conflict"))
                                        throw new Failure(409, "目标位置存在同名项目", ",\"code\":\"conflict\",\"name\":" + quote(target.getName()));
                                    if (strategy.equals("skip")) skipped = true;
                                    else if (strategy.equals("keep")) target = uniqueTarget(source, destination);
                                    else if (!move && target.getCanonicalFile().equals(source.getCanonicalFile())) unchanged = true;
                                    else {
                                        user.require(AccountPermissions.DELETE);
                                        if (!deleteRecursive(target)) throw new Failure(500, "无法替换目标项目");
                                    }
                                }
                                if (skipped) {
                                    result = "{\"skipped\":true}";
                                } else if (unchanged) {
                                    result = "{\"path\":" + quote(relative(root, source)) + ",\"name\":" + quote(source.getName()) + "}";
                                } else {
                                    if (move) {
                                        if (!source.renameTo(target)) {
                                            boolean done;
                                            try {
                                                copyRecursive(root, source, target);
                                                done = deleteRecursive(source);
                                            } catch (IOException e) { done = false; }
                                            if (!done) { deleteRecursive(target); throw new Failure(500, "移动失败"); }
                                        }
                                    } else {
                                        try { copyRecursive(root, source, target); }
                                        catch (IOException e) { deleteRecursive(target); throw new Failure(500, "复制失败"); }
                                    }
                                    result = "{\"path\":" + quote(relative(root, target)) + ",\"name\":" + quote(target.getName()) + "}";
                                }
                            }
                            invalidateListCache();
                        }
                        respond(out, started, 200, result, "");
                    } else throw new Failure(404, "未找到页面");
                }
            } catch (Failure e) {
                if (!started[0]) respond(out, started, e.status, "{\"error\":" + quote(e.getMessage()) + (e.extra == null ? "" : e.extra) + "}", "");
            } catch (Exception e) {
                if (!started[0]) respond(out, started, 400, "{\"error\":\"请求或文件操作失败\"}", "");
            }
            out.flush();
        } catch (IOException ignored) { } finally {
            if (transferring) { transferIdle.end(); transferSlots.release(); }
            clients.remove(socket); progress.remove(socket);
        }
    }
    private boolean validHost(String host, InetAddress local, boolean loopback) {
        try {
            URI authority = new URI("http://" + host);
            String address = authority.getHost();
            if (address == null || authority.getUserInfo() != null || authority.getRawQuery() != null
                    || authority.getRawFragment() != null || !authority.getRawPath().isEmpty()) return false;
            int requestedPort = authority.getPort() < 0 ? (tls != null ? 443 : 80) : authority.getPort();
            if (requestedPort != port()) return false;
            if (loopback && address.equals("localhost")) return true;
            if (address.startsWith("[") && address.endsWith("]")) address = address.substring(1, address.length() - 1);
            // Android's resolver may not expose an mDNS name to the server-side
            // InetAddress API even though the browser resolved it to this device.
            if (address.toLowerCase(Locale.ROOT).endsWith(".local")) return true;
            for (InetAddress resolved : InetAddress.getAllByName(address))
                if (resolved.equals(local)) return true;
            return false;
        } catch (Exception e) { return false; }
    }
    private static String mediaType(String name) {
        int dot = name.lastIndexOf('.');
        String extension = dot < 0 ? "" : name.substring(dot + 1).toLowerCase(Locale.ROOT);
        switch (extension) {
            case "jpg": case "jpeg": case "jpe": return "image/jpeg";
            case "png": return "image/png";
            case "svg": return "image/svg+xml";
            case "gif": return "image/gif";
            case "webp": return "image/webp";
            case "avif": return "image/avif";
            case "bmp": return "image/bmp";
            case "ico": return "image/x-icon";
            case "heic": return "image/heic";
            case "heif": return "image/heif";
            case "tif": case "tiff": return "image/tiff";
            case "mp4": case "m4v": return "video/mp4";
            case "webm": return "video/webm";
            case "ogv": return "video/ogg";
            case "mp3": return "audio/mpeg";
            case "wav": return "audio/wav";
            case "ogg": case "oga": case "opus": return "audio/ogg";
            case "m4a": return "audio/mp4";
            case "aac": return "audio/aac";
            case "flac": return "audio/flac";
            case "mid": case "midi": return "audio/midi";
            case "amr": return "audio/amr";
            case "weba": return "audio/webm";
            case "mov": return "video/quicktime";
            case "mkv": return "video/x-matroska";
            case "avi": return "video/x-msvideo";
            case "3gp": return "video/3gpp";
            case "ts": return "video/mp2t";
            default: return null;
        }
    }
    private static long length(Map<String, String> headers) throws Failure {
        try { long n = Long.parseLong(headers.getOrDefault("content-length", "-1")); if (n >= 0) return n; }
        catch (NumberFormatException ignored) { }
        throw new Failure(411, "需要有效的 Content-Length");
    }
    static boolean inside(File root, File file) { return file.equals(root) || file.getPath().startsWith(root.getPath() + File.separator); }
    public static File resolve(File root, String relative) throws IOException {
        root = root.getCanonicalFile();
        if (relative.indexOf('\0') >= 0 || relative.contains("\\") || relative.startsWith("/")) throw new IOException("Invalid path");
        for (String part : relative.split("/")) if (part.equals("..") || part.startsWith(".ftpshare-upload-")) throw new IOException("Invalid path");
        File file = new File(root, relative).getCanonicalFile();
        if (!inside(root, file)) throw new IOException("Outside root");
        return file;
    }
    private static void zip(File root, File file, String path, ZipOutputStream out, Set<String> visited) throws IOException {
        File canonical = file.getCanonicalFile();
        if (!inside(root, canonical) || !visited.add(canonical.getPath()) || file.getName().startsWith(".ftpshare-upload-")) return;
        if (Thread.currentThread().isInterrupted()) throw new InterruptedIOException();
        out.putNextEntry(new ZipEntry(path));
        if (file.isDirectory()) {
            out.closeEntry();
            File[] children = file.listFiles();
            if (children == null) throw new IOException("Cannot list directory");
            for (File child : children) zip(root, child, path + child.getName() + (child.isDirectory() ? "/" : ""), out, visited);
        } else {
            try (InputStream in = new FileInputStream(file)) { copy(in, out, -1); }
            out.closeEntry();
        }
    }
    private static final ThreadLocal<byte[]> transferBuffer = ThreadLocal.withInitial(() -> new byte[64 * 1024]);
    private static void copy(InputStream in, OutputStream out, long remaining) throws IOException {
        byte[] buffer = transferBuffer.get();
        while (remaining != 0) {
            if (Thread.currentThread().isInterrupted()) throw new InterruptedIOException();
            int n = in.read(buffer, 0, remaining < 0 ? buffer.length : (int) Math.min(buffer.length, remaining));
            if (n < 0) { if (remaining > 0) throw new EOFException(); break; }
            out.write(buffer, 0, n);
            if (remaining > 0) remaining -= n;
        }
    }
    private <T> T runIo(Callable<T> task) throws Exception {
        final Future<T> future;
        try {
            future = ioWorkers.submit(task);
        } catch (RejectedExecutionException e) {
            throw new Failure(503, "磁盘任务队列已满，请稍后重试");
        }
        try {
            return future.get();
        } catch (InterruptedException e) {
            future.cancel(true);
            Thread.currentThread().interrupt();
            throw new InterruptedIOException("磁盘任务被中断");
        } catch (ExecutionException e) {
            Throwable cause = e.getCause();
            if (cause instanceof Failure) throw (Failure) cause;
            if (cause instanceof IOException) throw (IOException) cause;
            if (cause instanceof RuntimeException) throw (RuntimeException) cause;
            if (cause instanceof Error) throw (Error) cause;
            throw new IOException("磁盘任务失败", cause);
        }
    }
    private static void streamDownload(File file, String method, Map<String,String> headers, OutputStream out, boolean[] started, String disposition) throws IOException {
        long total = file.length(), start = 0, end = total - 1;
        String etag = "\"" + file.lastModified() + "-" + total + "\"";
        String range = headers.get("range"), condition = headers.get("if-range");
        boolean partial = range != null && (condition == null || condition.equals(etag));
        String extra = disposition + "Accept-Ranges: bytes\r\nETag: " + etag + "\r\n";
        if (partial) {
            try {
                if (!range.matches("bytes=[0-9]*-[0-9]*") || total == 0) throw new IllegalArgumentException();
                String[] parts = range.substring(6).split("-",-1);
                if (parts[0].isEmpty()) { long suffix = Long.parseLong(parts[1]); if (suffix <= 0) throw new IllegalArgumentException(); start = Math.max(0,total-suffix); }
                else { start = Long.parseLong(parts[0]); if (!parts[1].isEmpty()) end = Math.min(end,Long.parseLong(parts[1])); }
                if (start > end || start >= total) throw new IllegalArgumentException();
            } catch (IllegalArgumentException e) { head(out,started,416,"application/octet-stream",0,extra + "Content-Range: bytes */" + total + "\r\n"); return; }
            extra += "Content-Range: bytes " + start + "-" + end + "/" + total + "\r\n";
        }
        long count = Math.max(0,end-start+1);
        head(out,started,partial ? 206 : 200,"application/octet-stream",count,extra);
        if (!method.equals("HEAD")) try(FileInputStream input = new FileInputStream(file)) {
            input.getChannel().position(start);
            if (count < ZERO_COPY_MIN_BYTES) {
                copy(input, out, count);
                return;
            }
            WritableByteChannel target = Channels.newChannel(out);
            long position = start, remaining = count;
            while (remaining > 0) {
                long transferred = input.getChannel().transferTo(position, remaining, target);
                if (transferred <= 0) break;
                position += transferred;
                remaining -= transferred;
            }
            if (remaining > 0) {
                input.getChannel().position(position);
                copy(input, out, remaining);
            }
        }
    }
    private static Map<String, String> query(String raw) throws UnsupportedEncodingException {
        Map<String, String> result = new HashMap<>();
        if (raw != null && !raw.isEmpty()) for (String part : raw.split("&")) {
            String[] pair = part.split("=", 2);
            result.put(URLDecoder.decode(pair[0], "UTF-8"), URLDecoder.decode(pair.length > 1 ? pair[1] : "", "UTF-8"));
        }
        return result;
    }
    private static String quote(String value) {
        StringBuilder out = new StringBuilder("\"");
        for (char c : value.toCharArray()) {
            if (c == '"' || c == '\\') out.append('\\').append(c);
            else if (c < 32) out.append(String.format(Locale.ROOT, "\\u%04x", (int) c));
            else out.append(c);
        }
        return out.append('"').toString();
    }
    private static void head(OutputStream out, boolean[] started, int status, String type, long length, String extra) throws IOException {
        started[0] = true;
        String headers = "HTTP/1.1 " + status + " " + (status == 200 ? "OK" : status == 206 ? "Partial Content" : status == 304 ? "Not Modified" : status == 401 ? "Unauthorized" : status == 403 ? "Forbidden" : status == 416 ? "Range Not Satisfiable" : "Error") + "\r\nContent-Type: " + type
                + "\r\nConnection: close\r\n" + (extra.contains("Cache-Control:") ? "" : "Cache-Control: no-store\r\n") + "X-Content-Type-Options: nosniff\r\n"
                + (extra.contains("Content-Security-Policy:") ? "" : "Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'\r\n")
                + (length >= 0 ? "Content-Length: " + length + "\r\n" : "") + extra + "\r\n";
        out.write(headers.getBytes(StandardCharsets.UTF_8));
    }
    private static void respond(OutputStream out, boolean[] started, int status, String json, String extra) throws IOException {
        byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
        head(out, started, status, "application/json; charset=utf-8", bytes.length, extra);
        out.write(bytes);
    }
    private static String viewerAssetPolicy(String path) {
        // Emscripten's LibreDWG bindings generate JS call adapters inside this
        // dedicated module Worker. Keep eval confined to this pinned entry;
        // the preview page and every other Worker retain the stricter policy.
        if (path.equals("/file-viewer/3.4.2/wasm/cad/0.8.5/dwg-worker.js"))
            return "Content-Security-Policy: default-src 'none'; script-src 'self' 'unsafe-eval'; connect-src 'self'; worker-src 'none'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'\r\n";
        return previewPolicy(true);
    }
    private static String previewPolicy(boolean embedded) {
        // Inline styles and local Workers/WASM are required by the viewer. No
        // external HTTP(S) origin is allowed, including links inside documents.
        // Only the explicit in-page preview variant may be framed, and only by
        // this same origin. Opening preview.html normally remains unframeable.
        return "Content-Security-Policy: default-src 'none'; script-src 'self' blob: 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: blob:; connect-src 'self' blob:; worker-src 'self' blob: data:; media-src 'self' blob: data:; frame-src 'self' blob:; object-src 'none'; frame-ancestors " + (embedded ? "'self'" : "'none'") + "; base-uri 'none'; form-action 'none'\r\n";
    }
    private static String assetType(String name) {
        if (name.endsWith(".js") || name.endsWith(".mjs")) return "text/javascript; charset=utf-8";
        if (name.endsWith(".css")) return "text/css; charset=utf-8";
        if (name.endsWith(".html")) return "text/html; charset=utf-8";
        if (name.endsWith(".wasm")) return "application/wasm";
        if (name.endsWith(".json")) return "application/json; charset=utf-8";
        if (name.endsWith(".woff2")) return "font/woff2";
        if (name.endsWith(".woff")) return "font/woff";
        if (name.endsWith(".ttf")) return "font/ttf";
        if (name.endsWith(".otf")) return "font/otf";
        if (name.endsWith(".svg")) return "image/svg+xml";
        if (name.endsWith(".png")) return "image/png";
        if (name.endsWith(".ico")) return "image/x-icon";
        return "application/octet-stream";
    }
    private static final class StaticAsset {
        final byte[] data, gzip;
        final String digest;
        StaticAsset(byte[] data) throws IOException {
            this.data = data;
            ByteArrayOutputStream compressed = new ByteArrayOutputStream();
            try (GZIPOutputStream stream = new GZIPOutputStream(compressed)) { stream.write(data); }
            gzip = compressed.toByteArray();
            try { digest = Base64.getUrlEncoder().withoutPadding().encodeToString(java.security.MessageDigest.getInstance("SHA-256").digest(data)); }
            catch (java.security.NoSuchAlgorithmException e) { throw new IOException(e); }
        }
    }
    private final Map<String, StaticAsset> staticAssets = new HashMap<>();
    private synchronized StaticAsset staticAsset(String name) throws IOException {
        StaticAsset cached = staticAssets.get(name);
        if (cached != null) return cached;
        ByteArrayOutputStream data = new ByteArrayOutputStream();
        try (InputStream input = config.asset(name)) { copy(input, data, -1); }
        byte[] bytes = data.toByteArray();
        if (name.equals("index.html")) {
            String html = new String(bytes,StandardCharsets.UTF_8);
            for (String resource : new String[]{"app.js","style.css","scrollbars.css","preview-formats.js"}) html = html.replace("\"/"+resource+"\"", "\"/"+resource+"?v="+staticAsset(resource).digest+"\"");
            bytes = html.getBytes(StandardCharsets.UTF_8);
        }
        cached = new StaticAsset(bytes); staticAssets.put(name, cached); return cached;
    }
    private void invalidateListCache() {
        synchronized (cacheLock) { listRevision++; listCache.clear(); }
    }
    private String listFilesJson(File root, File directory, boolean refresh, boolean includeCounts) throws Failure, IOException {
        // Keep the default response fully backwards compatible. Listings used by the
        // web client opt out of child counts and obtain them for visible rows on demand.
        String key = root.getPath() + '\n' + directory.getPath() + (includeCounts ? "" : "\ncounts=0");
        long modified = directory.lastModified(), now = System.currentTimeMillis();
        synchronized (cacheLock) {
            ListCacheEntry cached = listCache.get(key);
            if (!refresh && cached != null && cached.revision == listRevision && cached.directoryModified == modified && cached.expires >= now) return cached.files;
        }
        File[] files = directory.listFiles();
        if (files == null) throw new Failure(403, "无法读取目录");
        StringBuilder json = new StringBuilder("["); boolean first = true;
        for (File child : files) {
            if (child.getName().startsWith(".ftpshare-upload-")) continue;
            File canonical = child.getCanonicalFile();
            if (!inside(root, canonical)) continue;
            if (!first) json.append(','); first = false;
            boolean childDirectory = canonical.isDirectory();
            json.append("{\"name\":").append(quote(child.getName())).append(",\"directory\":").append(childDirectory)
                    .append(",\"size\":").append(childDirectory ? 0 : canonical.length())
                    .append(",\"modified\":").append(canonical.lastModified());
            if (!childDirectory) json.append(",\"children\":0");
            else if (includeCounts) json.append(",\"children\":").append(childCount(child, root));
            else json.append(",\"children\":null");
            json.append('}');
        }
        String result = json.append(']').toString();
        synchronized (cacheLock) {
            if (!listCache.containsKey(key) && listCache.size() >= LIST_CACHE_LIMIT) listCache.remove(listCache.entrySet().iterator().next().getKey());
            listCache.put(key, new ListCacheEntry(listRevision, modified, now + LIST_CACHE_TTL, result));
        }
        return result;
    }
    private byte[] cachedThumbnail(File file, int size) throws Failure {
        String key = file.getPath() + '\n' + size + '\n' + file.lastModified() + '\n' + file.length();
        synchronized (cacheLock) { byte[] cached = thumbnailCache.get(key); if (cached != null) return cached; }
        byte[] jpeg = thumbnail(file, size);
        if (jpeg.length <= THUMBNAIL_CACHE_BYTES) {
            synchronized (cacheLock) {
                byte[] previous = thumbnailCache.put(key, jpeg);
                if (previous != null) thumbnailCacheBytes -= previous.length;
                thumbnailCacheBytes += jpeg.length;
                Iterator<Map.Entry<String, byte[]>> iterator = thumbnailCache.entrySet().iterator();
                while (iterator.hasNext() && (thumbnailCacheBytes > THUMBNAIL_CACHE_BYTES || thumbnailCache.size() > THUMBNAIL_CACHE_LIMIT)) {
                    thumbnailCacheBytes -= iterator.next().getValue().length; iterator.remove();
                }
            }
        }
        return jpeg;
    }
    private static int childCount(File directory, File root) {
        File[] children = directory.listFiles();
        if (children == null) return 0;
        int count = 0;
        for (File child : children) {
            if (child.getName().startsWith(".ftpshare-upload-")) continue;
            try { if (inside(root, child.getCanonicalFile())) count++; }
            catch (IOException ignored) { }
        }
        return count;
    }
    private static int intParam(String value, int fallback, int min, int max) {
        if (value == null) return fallback;
        try { return (int) Math.max(min, Math.min(max, Long.parseLong(value.trim()))); }
        catch (NumberFormatException e) { return fallback; }
    }
    private static Map<String, String> form(InputStream in, Map<String, String> headers, int max) throws IOException, Failure {
        long size = length(headers);
        if (size > max) throw new Failure(413, "请求内容过长");
        ByteArrayOutputStream body = new ByteArrayOutputStream();
        copy(in, body, size);
        return query(body.toString("UTF-8"));
    }
    private static void discard(InputStream in, long remaining) throws IOException {
        byte[] buffer = new byte[64 * 1024];
        while (remaining > 0) {
            int n = in.read(buffer, 0, (int) Math.min(buffer.length, remaining));
            if (n < 0) throw new EOFException();
            remaining -= n;
        }
    }
    private static String inlineType(String name) {
        String extension = extension(name);
        switch (extension) {
            case "txt": case "md": case "log": case "csv": case "json": case "xml":
            case "js": case "css": case "html": case "htm":
                return "text/plain; charset=utf-8";
            case "pdf": return "application/pdf";
            default: break;
        }
        return mediaType(name);
    }
    private static String extension(String name) {
        int dot = name.lastIndexOf('.');
        return dot < 0 ? "" : name.substring(dot + 1).toLowerCase(Locale.ROOT);
    }
    private static byte[] thumbnail(File file, int size) throws Failure {
        String type = mediaType(file.getName());
        if (type == null || !(type.startsWith("image/") || type.startsWith("video/")))
            throw new Failure(415, "此文件类型不支持缩略图");
        Bitmap bitmap = null;
        try {
            if (type.startsWith("image/")) {
                BitmapFactory.Options options = new BitmapFactory.Options();
                options.inJustDecodeBounds = true;
                BitmapFactory.decodeFile(file.getPath(), options);
                if (options.outWidth <= 0 || options.outHeight <= 0) throw new Failure(415, "无法解码此图片");
                options.inJustDecodeBounds = false;
                options.inSampleSize = sampleSize(options.outWidth, options.outHeight, size);
                bitmap = BitmapFactory.decodeFile(file.getPath(), options);
            } else {
                MediaMetadataRetriever retriever = new MediaMetadataRetriever();
                try {
                    retriever.setDataSource(file.getPath());
                    if (android.os.Build.VERSION.SDK_INT >= 27) {
                        int width = Integer.parseInt(retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH));
                        int height = Integer.parseInt(retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT));
                        if (width <= 0 || height <= 0) throw new IllegalArgumentException("Invalid video size");
                        float scale = Math.min(1f, (float) size / Math.max(width,height));
                        bitmap = retriever.getScaledFrameAtTime(-1, MediaMetadataRetriever.OPTION_CLOSEST_SYNC,
                                Math.max(1,Math.round(width*scale)),Math.max(1,Math.round(height*scale)));
                    } else bitmap = retriever.getFrameAtTime();
                } finally {
                    try { retriever.release(); } catch (Throwable ignored) { }
                }
            }
            if (bitmap == null) throw new Failure(415, "无法生成缩略图");
            int width = bitmap.getWidth(), height = bitmap.getHeight();
            if (width <= 0 || height <= 0) throw new Failure(415, "无法生成缩略图");
            int maximum = Math.max(width, height);
            if (maximum > size) {
                float scale = (float) size / maximum;
                int scaledWidth = Math.max(1, Math.round(width * scale));
                int scaledHeight = Math.max(1, Math.round(height * scale));
                Bitmap scaled = Bitmap.createScaledBitmap(bitmap, scaledWidth, scaledHeight, true);
                if (scaled != bitmap) {
                    bitmap.recycle();
                    bitmap = scaled;
                }
            }
            ByteArrayOutputStream jpeg = new ByteArrayOutputStream();
            if (!bitmap.compress(Bitmap.CompressFormat.JPEG, 82, jpeg)) throw new Failure(500, "缩略图编码失败");
            return jpeg.toByteArray();
        } catch (Failure e) {
            throw e;
        } catch (Throwable t) {
            throw new Failure(415, "无法生成缩略图");
        } finally {
            if (bitmap != null) {
                try { bitmap.recycle(); } catch (Throwable ignored) { }
            }
        }
    }
    private static int sampleSize(int width, int height, int size) {
        int maximum = Math.max(width, height);
        int sample = 1;
        while (sample < 1024 && maximum / (sample * 2) >= size) sample *= 2;
        return sample;
    }
    private static void validateName(String name) throws Failure {
        if (name == null || name.isEmpty() || name.equals(".") || name.equals("..") || name.length() > 255)
            throw new Failure(400, "名称无效");
        if (name.startsWith(".ftpshare-upload-")) throw new Failure(400, "名称无效");
        for (int i = 0; i < name.length(); i++) {
            char c = name.charAt(i);
            if (c < 32 || c == 127 || "/\\?*:|<>".indexOf(c) >= 0) throw new Failure(400, "名称无效");
        }
    }
    private static void copyRecursive(File root, File source, File target) throws IOException {
        if (source.isDirectory()) {
            if (!target.isDirectory() && !target.mkdirs()) throw new IOException("Cannot create directory");
            File[] children = source.listFiles();
            if (children == null) throw new IOException("Cannot list directory");
            for (File child : children) {
                if (child.getName().startsWith(".ftpshare-upload-")) continue;
                if (!inside(root, child.getCanonicalFile())) continue;
                copyRecursive(root, child, new File(target, child.getName()));
            }
        } else {
            File parent = target.getParentFile();
            if (parent != null && !parent.isDirectory() && !parent.mkdirs()) throw new IOException("Cannot create directory");
            try (InputStream input = new FileInputStream(source); OutputStream output = new FileOutputStream(target)) {
                copy(input, output, -1);
            }
        }
    }
    private static boolean deleteRecursive(File file) {
        try {
            if (!file.getCanonicalFile().equals(file.getAbsoluteFile())) return file.delete();
        } catch (IOException e) { return false; }
        if (file.isDirectory()) {
            File[] children = file.listFiles();
            if (children != null) for (File child : children) if (!deleteRecursive(child)) return false;
        }
        return file.delete();
    }
    private static File uniqueTarget(File source, File destination) {
        String name = source.getName(), base = name, extension = "";
        if (!source.isDirectory()) {
            int dot = name.lastIndexOf('.');
            if (dot > 0) { base = name.substring(0, dot); extension = name.substring(dot); }
        }
        for (int index = 1; ; index++) {
            File candidate = new File(destination, base + " (" + index + ")" + extension);
            if (!candidate.exists()) return candidate;
        }
    }
    private static String relative(File root, File file) {
        String path = root.toURI().relativize(file.toURI()).getPath();
        return path.endsWith("/") && !path.isEmpty() ? path.substring(0, path.length() - 1) : path;
    }
    private static String bundleFilename() {
        return "ShareFiles_" + new SimpleDateFormat("yyyyMMdd_HHmmss", Locale.ROOT).format(new Date()) + ".zip";
    }
    private static final class SearchEntry {
        final File file;
        final int depth;
        SearchEntry(File file, int depth) { this.file = file; this.depth = depth; }
    }
    private static String search(File root, String keyword, int limit) throws IOException {
        String needle = keyword.toLowerCase(Locale.ROOT);
        StringBuilder json = new StringBuilder("{\"query\":").append(quote(keyword)).append(",\"files\":[");
        Deque<SearchEntry> stack = new ArrayDeque<>();
        Set<String> visited = new HashSet<>();
        visited.add(root.getCanonicalPath());
        pushSearchChildren(stack, visited, root, root, 1);
        int found = 0;
        while (!stack.isEmpty() && found < limit) {
            SearchEntry entry = stack.pop();
            File item = entry.file;
            boolean directory = item.isDirectory();
            if (item.getName().toLowerCase(Locale.ROOT).contains(needle)) {
                File parent = item.getParentFile();
                String parentPath = parent == null || parent.equals(root) ? "" : relative(root, parent);
                if (found > 0) json.append(',');
                json.append("{\"path\":").append(quote(relative(root, item)))
                        .append(",\"name\":").append(quote(item.getName()))
                        .append(",\"parent\":").append(quote(parentPath))
                        .append(",\"directory\":").append(directory)
                        .append(",\"size\":").append(directory ? 0 : item.length())
                        .append(",\"modified\":").append(item.lastModified())
                        .append(",\"children\":").append(directory ? childCount(item, root) : 0)
                        .append('}');
                found++;
                if (found >= limit) break;
            }
            if (directory && entry.depth < 32) pushSearchChildren(stack, visited, root, item, entry.depth + 1);
        }
        return json.append("]}").toString();
    }
    private static void pushSearchChildren(Deque<SearchEntry> stack, Set<String> visited, File root, File dir, int depth) {
        File[] children = dir.listFiles();
        if (children == null) return;
        for (File child : children) {
            if (child.getName().startsWith(".ftpshare-upload-")) continue;
            File canonical;
            try { canonical = child.getCanonicalFile(); } catch (IOException e) { continue; }
            if (!inside(root, canonical) || !visited.add(canonical.getPath())) continue;
            stack.push(new SearchEntry(child, depth));
        }
    }
    private static String locationsJson(List<String[]> locations) {
        StringBuilder json = new StringBuilder("[");
        for (int i = 0; i < locations.size(); i++) {
            if (i > 0) json.append(',');
            json.append("{\"path\":").append(quote(locations.get(i)[0]))
                    .append(",\"remarkName\":").append(quote(locations.get(i)[1])).append('}');
        }
        return json.append(']').toString();
    }
    private static List<String[]> parseLocations(String json) {
        List<String[]> result = new ArrayList<>();
        if (json == null) return result;
        int[] index = {0};
        try {
            skipSpace(json, index);
            if (nextChar(json, index) != '[') return result;
            skipSpace(json, index);
            if (peekChar(json, index) == ']') return result;
            while (true) {
                skipSpace(json, index);
                if (nextChar(json, index) != '{') return new ArrayList<>();
                String path = null, remark = "";
                skipSpace(json, index);
                if (peekChar(json, index) == '}') index[0]++;
                else while (true) {
                    skipSpace(json, index);
                    String key = readJsonString(json, index);
                    skipSpace(json, index);
                    if (nextChar(json, index) != ':') return new ArrayList<>();
                    skipSpace(json, index);
                    boolean quoted = peekChar(json, index) == '"';
                    String value = quoted ? readJsonString(json, index) : readJsonToken(json, index);
                    if (quoted) {
                        if (key.equals("path")) path = value;
                        else if (key.equals("remarkName")) remark = value;
                    }
                    skipSpace(json, index);
                    char separator = nextChar(json, index);
                    if (separator == '}') break;
                    if (separator != ',') return new ArrayList<>();
                }
                if (path != null) result.add(new String[]{path, remark});
                skipSpace(json, index);
                char separator = nextChar(json, index);
                if (separator == ']') break;
                if (separator != ',') return new ArrayList<>();
            }
        } catch (RuntimeException e) { return new ArrayList<>(); }
        return result;
    }
    private static void skipSpace(String text, int[] index) {
        while (index[0] < text.length() && Character.isWhitespace(text.charAt(index[0]))) index[0]++;
    }
    private static char peekChar(String text, int[] index) {
        if (index[0] >= text.length()) throw new IllegalArgumentException();
        return text.charAt(index[0]);
    }
    private static char nextChar(String text, int[] index) {
        char c = peekChar(text, index);
        index[0]++;
        return c;
    }
    private static String readJsonToken(String text, int[] index) {
        int start = index[0];
        while (index[0] < text.length()) {
            char c = text.charAt(index[0]);
            if (c == ',' || c == '}' || Character.isWhitespace(c)) break;
            index[0]++;
        }
        return text.substring(start, index[0]);
    }
    private static String readJsonString(String text, int[] index) {
        if (nextChar(text, index) != '"') throw new IllegalArgumentException();
        StringBuilder out = new StringBuilder();
        while (true) {
            char c = nextChar(text, index);
            if (c == '"') return out.toString();
            if (c != '\\') { out.append(c); continue; }
            char escape = nextChar(text, index);
            switch (escape) {
                case '"': case '\\': case '/': out.append(escape); break;
                case 'b': out.append('\b'); break;
                case 'f': out.append('\f'); break;
                case 'n': out.append('\n'); break;
                case 'r': out.append('\r'); break;
                case 't': out.append('\t'); break;
                case 'u':
                    if (index[0] + 4 > text.length()) throw new IllegalArgumentException();
                    out.append((char) Integer.parseInt(text.substring(index[0], index[0] + 4), 16));
                    index[0] += 4;
                    break;
                default: throw new IllegalArgumentException();
            }
        }
    }
}
