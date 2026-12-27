package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.http.HttpFileServer;
import com.github.ghmxr.ftpshare.data.AccountPermissions;
import org.junit.*;
import org.junit.rules.TemporaryFolder;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.Map;
import java.util.Arrays;
import java.util.concurrent.ConcurrentHashMap;
import java.util.zip.*;
import static org.junit.Assert.*;

public class HttpFileServerTest {
    @Rule public TemporaryFolder temporary = new TemporaryFolder();
    private HttpFileServer server;
    private File root;
    private File userRoot;
    private volatile boolean anonymous = true, upload, zip = true, thumbnails = true, documentPreview = true, realAssets;
    private volatile int permissions = -1;
    private final java.util.concurrent.atomic.AtomicInteger loginChecks = new java.util.concurrent.atomic.AtomicInteger();
    private String loginName = "alice", loginPassword = "secret";
    private String networks = "";
    private volatile long uploadLimit = 10_000_000_000L, progressTimeout = 60_000;
    private volatile java.util.function.ToLongFunction<File> usableSpace = File::getUsableSpace;
    private final Map<String, String> locationStore = new ConcurrentHashMap<>();
    private final Map<String, String> webSettingsStore = new ConcurrentHashMap<>();
    @Before public void start() throws Exception {
        root = temporary.newFolder("share");
        userRoot = root;
        startServer(null);
    }
    private void startServer(javax.net.ssl.SSLContext tls) throws Exception {
        startServer(0, tls);
    }
    private void startServer(int port, javax.net.ssl.SSLContext tls) throws Exception {
        server = new HttpFileServer(port, config(), tls);
    }
    private HttpFileServer.Config config() {
        return new HttpFileServer.Config() {
            public String networks() { return networks; }
            public HttpFileServer.User anonymous() { return anonymous ? permissions < 0 ? new HttpFileServer.User("guest", root, upload) : new HttpFileServer.User("guest", root, permissions) : null; }
            public HttpFileServer.User login(String name, String password) { loginChecks.incrementAndGet(); return name.equals(loginName) && password.equals(loginPassword) ? new HttpFileServer.User(name, userRoot, permissions < 0 ? AccountPermissions.ALL : permissions) : null; }
            public boolean zipEnabled() { return zip; }
            public String defaultView() { return "list"; }
            public boolean thumbnailsEnabled() { return thumbnails; }
            public boolean documentPreviewEnabled() { return documentPreview; }
            public long maxUploadBytes() { return uploadLimit; }
            public long usableSpace(File directory) { return usableSpace.applyAsLong(directory); }
            public long noProgressTimeoutMillis() { return progressTimeout; }
            public InputStream asset(String name) throws IOException {
                return realAssets ? new FileInputStream(new File("src/main/assets/http", name)) : new ByteArrayInputStream("page".getBytes(StandardCharsets.UTF_8));
            }
            public String locations(String scope) { return locationStore.getOrDefault(scope, "[]"); }
            public void saveLocations(String scope, String json) { locationStore.put(scope, json); }
            public String webSettings(String user) { return webSettingsStore.getOrDefault(user, "{}"); }
            public void saveWebSettings(String user, String json) { webSettingsStore.put(user, json); }
        };
    }
    @After public void stop() { if (server != null) server.close(); }
    private void assertAccessError(Response response, int status) {
        assertEquals(status, response.status());
        assertEquals(status == 401 ? "{\"error\":\"Authentication failed\"}" : "{\"error\":\"Access denied\"}", response.text());
        assertTrue(response.header.startsWith(status == 401 ? "HTTP/1.1 401 Unauthorized\r\n" : "HTTP/1.1 403 Forbidden\r\n"));
    }
    @Test public void advancedPermissionsDenyEveryContentRouteIncludingHeadAndBundle() throws Exception {
        Files.write(new File(root, "secret.txt").toPath(), "secret".getBytes(StandardCharsets.UTF_8));
        permissions = 0;
        Response list = request("GET", "/api/list", "", "");
        assertEquals(200, list.status());
        for (String permission : new String[]{"download", "upload", "delete", "rename", "createDirectory", "thumbnails", "documentPreview"})
            assertTrue(permission, list.text().contains("\"" + permission + "\":false"));
        for (String route : new String[]{"download", "media", "document", "file", "thumbnail", "bundle"})
            assertAccessError(request("GET", "/api/" + route + "?path=secret.txt", "", ""), 403);
        for (String route : new String[]{"download", "media", "document"})
            assertEquals(403, request("HEAD", "/api/" + route + "?path=secret.txt", "", "").status());
        assertAccessError(post("/api/bundle", "count=1&path0=secret.txt"), 403);
        assertEquals(200, request("GET", "/api/search?q=secret", "", "").status());
        permissions = AccountPermissions.DOWNLOAD;
        assertEquals("secret", request("GET", "/api/download?path=secret.txt", "", "").text());
    }
    @Test public void independentWritePermissionsCannotAuthorizeOtherMutations() throws Exception {
        for (int bit : new int[]{AccountPermissions.UPLOAD, AccountPermissions.DELETE, AccountPermissions.RENAME, AccountPermissions.CREATE_DIRECTORY}) {
            permissions = bit;
            Files.write(new File(root, "original").toPath(), new byte[]{1});
            if (bit != AccountPermissions.UPLOAD) {
                assertAccessError(post("/api/upload?path=new-file", "data"), 403);
                assertAccessError(request("GET", "/api/upload-check?path=new-file", "", ""), 403);
            }
            if (bit != AccountPermissions.DELETE) assertAccessError(post("/api/delete", "count=1&path0=original"), 403);
            if (bit != AccountPermissions.RENAME) {
                assertAccessError(post("/api/rename", "path=original&name=renamed"), 403);
                assertAccessError(post("/api/move", "path=original&dest=target"), 403);
            }
            if (bit != AccountPermissions.CREATE_DIRECTORY) assertAccessError(post("/api/mkdir?path=new-dir", ""), 403);
            assertAccessError(post("/api/copy", "path=original&dest=target"), 403);
            assertTrue(new File(root, "original").exists());
            assertFalse(new File(root, "new-file").exists());
            assertFalse(new File(root, "new-dir").exists());
        }
    }
    @Test public void eachWritePermissionWorksIndependently() throws Exception {
        permissions = AccountPermissions.UPLOAD;
        assertEquals(200, post("/api/upload?path=original", "data").status());
        assertEquals(200, post("/api/upload?path=original&conflict=replace", "replacement").status());
        assertArrayEquals("replacement".getBytes(StandardCharsets.UTF_8), Files.readAllBytes(new File(root, "original").toPath()));
        assertAccessError(post("/api/upload?path=nested/file", "data"), 403);
        assertFalse(new File(root, "nested").exists());
        permissions = AccountPermissions.CREATE_DIRECTORY;
        assertEquals(200, post("/api/mkdir?path=target", "").status());
        permissions = AccountPermissions.RENAME;
        assertEquals(200, post("/api/rename", "path=original&name=renamed").status());
        assertEquals(200, post("/api/move", "path=renamed&dest=target").status());
        permissions = AccountPermissions.DELETE;
        assertEquals(200, post("/api/delete", "count=1&path0=target").status());
        assertFalse(new File(root, "target").exists());
        permissions = AccountPermissions.UPLOAD | AccountPermissions.CREATE_DIRECTORY;
        assertEquals(200, post("/api/upload?path=nested/file", "data").status());
    }
    @Test public void copyingDirectoriesAndReplacingTargetsCheckAdditionalPermissions() throws Exception {
        File source = new File(root, "source"), destination = new File(root, "dest");
        assertTrue(source.mkdir()); assertTrue(destination.mkdir());
        Files.write(new File(source, "file").toPath(), new byte[]{1});
        Files.write(new File(root, "file").toPath(), new byte[]{2});
        Files.write(new File(destination, "file").toPath(), new byte[]{3});
        permissions = AccountPermissions.DOWNLOAD | AccountPermissions.UPLOAD;
        assertAccessError(post("/api/copy", "path=source&dest=dest"), 403);
        assertFalse(new File(destination, "source").exists());
        assertAccessError(post("/api/copy", "path=file&dest=dest&conflict=replace"), 403);
        assertArrayEquals(new byte[]{3}, Files.readAllBytes(new File(destination, "file").toPath()));
        assertEquals(200, post("/api/copy", "path=file&dest=dest&conflict=keep").status());
        permissions |= AccountPermissions.CREATE_DIRECTORY;
        assertEquals(200, post("/api/copy", "path=source&dest=dest").status());
        permissions = AccountPermissions.RENAME;
        assertAccessError(post("/api/move", "path=file&dest=dest&conflict=replace"), 403);
        assertTrue(new File(root, "file").exists());
        permissions |= AccountPermissions.DELETE;
        assertEquals(200, post("/api/move", "path=file&dest=dest&conflict=replace").status());
        assertArrayEquals(new byte[]{2}, Files.readAllBytes(new File(destination, "file").toPath()));
    }
    @Test public void loggedInSessionsRetainTheirOwnPermissionSnapshot() throws Exception {
        anonymous = false; permissions = AccountPermissions.CREATE_DIRECTORY;
        Response login = post("/api/login", loginForm("alice", "secret"));
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        permissions = AccountPermissions.ALL;
        String headers = "Cookie: " + cookie + "\r\nX-FTPShare: 1\r\n";
        assertAccessError(request("POST", "/api/upload?path=denied", "data", headers), 403);
        assertEquals(200, request("POST", "/api/mkdir?path=allowed", "", headers).status());
        assertFalse(new File(root, "denied").exists());
    }
    @Test public void accessErrorsHideDenialReasonsAcrossPrivateAndPublicRoutes() throws Exception {
        networks = "192.0.2.0/24";
        try (Socket denied = new Socket("127.0.0.1", server.port())) {
            denied.setSoTimeout(5000);
            denied.getOutputStream().write("GET /api/list HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n".getBytes(StandardCharsets.US_ASCII));
            assertEquals(-1, denied.getInputStream().read());
        }
        networks = "";
        assertAccessError(request("POST", "/api/login", loginForm("alice", "secret"), ""), 403);
        assertAccessError(post("/api/upload?path=private", "data"), 403);
        documentPreview = false;
        assertAccessError(request("GET", "/preview.html", "", ""), 403);
        assertAccessError(request("GET", "/api/document?path=private", "", ""), 403);
        thumbnails = false;
        permissions = 0;
        assertAccessError(request("GET", "/api/thumbnail?path=private", "", ""), 403);
        permissions = -1;
        zip = false; new File(root, "folder").mkdir();
        assertAccessError(request("GET", "/api/download?path=folder", "", ""), 403);
        anonymous = false;
        assertAccessError(request("GET", "/api/list", "", ""), 401);
        assertAccessError(post("/api/login", loginForm("alice", "wrong")), 401);
    }
    private Socket pendingUpload(String path, long size) throws Exception {
        Socket socket = new Socket("127.0.0.1", server.port()); socket.setSoTimeout(8000);
        socket.getOutputStream().write(("POST /api/upload?path=" + path + " HTTP/1.1\r\nHost: 127.0.0.1:"
                + server.port() + "\r\nX-FTPShare: 1\r\nContent-Length: " + size + "\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
        socket.getOutputStream().flush(); return socket;
    }
    private String responseText(Socket socket) throws Exception {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        byte[] buffer = new byte[1024]; int n;
        while ((n = socket.getInputStream().read(buffer)) != -1) bytes.write(buffer, 0, n);
        return bytes.toString("UTF-8");
    }
    private void awaitNoUploads() throws Exception {
        long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(5);
        do {
            if (Arrays.stream(root.listFiles()).noneMatch(f -> f.getName().startsWith(".ftpshare-upload-"))) return;
            Thread.sleep(20);
        } while (System.nanoTime() < deadline);
        fail("Upload temporary files were not cleaned up");
    }
    @Test(timeout = 15000) public void uploadLimitRejectsBeforeBodyAndAllowsExactLimitAndUnlimited() throws Exception {
        upload = true; uploadLimit = 3;
        try (Socket socket = pendingUpload("nested/large", 4)) {
            assertTrue(responseText(socket).startsWith("HTTP/1.1 413 "));
        }
        assertFalse(new File(root, "nested").exists());
        assertEquals(200, post("/api/upload?path=exact", "abc").status());
        uploadLimit = 0;
        assertEquals(200, post("/api/upload?path=unlimited", "abcd").status());
        awaitNoUploads();
    }
    @Test(timeout = 15000) public void diskSpaceIsCheckedBeforeAndDuringUploadWithoutReplacingOriginal() throws Exception {
        upload = true;
        File target = new File(root, "original"); Files.write(target.toPath(), new byte[]{42});
        long reserve = 64L * 1024 * 1024;
        usableSpace = f -> reserve + 2;
        try (Socket socket = pendingUpload("new", 3)) { assertTrue(responseText(socket).startsWith("HTTP/1.1 507 ")); }
        java.util.concurrent.atomic.AtomicInteger checks = new java.util.concurrent.atomic.AtomicInteger();
        usableSpace = f -> checks.getAndIncrement() == 0 ? reserve + 100 : reserve;
        assertEquals(507, post("/api/upload?path=original&conflict=replace", "abc").status());
        assertArrayEquals(new byte[]{42}, Files.readAllBytes(target.toPath()));
        awaitNoUploads();
        usableSpace = f -> reserve + 3;
        assertEquals(200, post("/api/upload?path=retry", "abc").status());
    }
    @Test(timeout = 15000) public void incompleteUploadPreservesOriginalAndCleansTemporaryFile() throws Exception {
        upload = true;
        Files.write(new File(root, "original").toPath(), new byte[]{42});
        try (Socket socket = pendingUpload("original&conflict=replace", 100)) {
            socket.getOutputStream().write(new byte[]{1, 2}); socket.shutdownOutput(); responseText(socket);
        }
        awaitNoUploads();
        assertArrayEquals(new byte[]{42}, Files.readAllBytes(new File(root, "original").toPath()));
    }
    @Test(timeout = 15000) public void concurrentUploadsReserveSpaceAndReleaseItAfterDisconnect() throws Exception {
        upload = true; usableSpace = f -> 64L * 1024 * 1024 + 150;
        try (Socket first = pendingUpload("first", 100)) {
            long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(3);
            while (root.listFiles().length == 0 && System.nanoTime() < deadline) Thread.sleep(20);
            assertTrue(root.listFiles().length > 0);
            try (Socket second = pendingUpload("second", 100)) {
                assertTrue(responseText(second).startsWith("HTTP/1.1 507 "));
            }
            first.shutdownOutput(); responseText(first);
        }
        awaitNoUploads();
        assertEquals(200, request("POST", "/api/upload?path=retry", new byte[100], "X-FTPShare: 1\r\n").status());
    }
    @Test(timeout = 20000) public void stalledUploadsKeepBrowsingAvailableAndTimeoutReleasesCapacity() throws Exception {
        upload = true; progressTimeout = 2500;
        Files.write(new File(root, "small.txt").toPath(), new byte[]{1});
        Socket[] sockets = new Socket[4];
        try {
            for (int i = 0; i < sockets.length; i++) sockets[i] = pendingUpload("pending" + i, 100);
            long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(2);
            int status;
            do {
                status = request("GET", "/api/file?path=small.txt", "", "").status();
                if (status == 503) break;
                Thread.sleep(20);
            } while (System.nanoTime() < deadline);
            assertEquals(503, status);
            assertEquals(200, request("GET", "/api/list", "", "").status());
            for (Socket socket : sockets) responseText(socket);
            awaitNoUploads();
            assertEquals(200, post("/api/upload?path=recovered", "ok").status());
            for (int i = 0; i < sockets.length; i++) assertFalse(new File(root, "pending" + i).exists());
        } finally { for (Socket socket : sockets) if (socket != null) socket.close(); }
    }
    @Test(timeout = 15000) public void slowUploadWithContinuedProgressRemainsAvailable() throws Exception {
        upload = true; progressTimeout = 1200;
        try (Socket socket = pendingUpload("slow", 7)) {
            for (int i = 0; i < 7; i++) { socket.getOutputStream().write('x'); socket.getOutputStream().flush(); Thread.sleep(500); }
            assertTrue(responseText(socket).startsWith("HTTP/1.1 200 "));
        }
        assertEquals(7, new File(root, "slow").length());
    }
    @Test(timeout = 20000) public void stalledDownloadsTimeoutWithoutBlockingBrowsing() throws Exception {
        // Keep early downloads alive while the remaining connections are being established.
        progressTimeout = 60_000;
        try (RandomAccessFile file = new RandomAccessFile(new File(root, "large.bin"), "rw")) { file.setLength(32L * 1024 * 1024); }
        Files.write(new File(root, "small.txt").toPath(), new byte[]{1});
        Socket[] sockets = new Socket[4];
        try {
            for (int i = 0; i < sockets.length; i++) {
                Socket socket = clientTls == null ? new Socket() : clientTls.getSocketFactory().createSocket(); sockets[i] = socket;
                socket.setReceiveBufferSize(1024); socket.connect(new InetSocketAddress("127.0.0.1", server.port()));
                socket.setSoTimeout(5000);
                socket.getOutputStream().write(("GET /api/download?path=large.bin HTTP/1.1\r\nHost: 127.0.0.1:" + server.port() + "\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
                socket.getOutputStream().flush();
                // Wait for admission before probing capacity; otherwise the probe can take
                // the fourth slot and cause the final download itself to receive 503.
                ByteArrayOutputStream header = new ByteArrayOutputStream();
                int matched = 0;
                byte[] terminator = {'\r', '\n', '\r', '\n'};
                while (matched < terminator.length && header.size() < 8192) {
                    int next = socket.getInputStream().read();
                    assertTrue("Download closed before sending its response header", next >= 0);
                    header.write(next);
                    matched = next == terminator[matched] ? matched + 1 : next == '\r' ? 1 : 0;
                }
                assertEquals("Download response header is incomplete", terminator.length, matched);
                assertTrue("Download " + i + " must acquire a transfer slot: " + header.toString("US-ASCII"),
                        header.toString("US-ASCII").startsWith("HTTP/1.1 200 "));
            }
            assertEquals(503, request("GET", "/api/file?path=small.txt", "", "").status());
            assertEquals(200, request("GET", "/api/list", "", "").status());
            progressTimeout = 2500;
            long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(8);
            int status;
            do {
                status = request("GET", "/api/file?path=small.txt", "", "").status();
                if (status == 200) break;
                Thread.sleep(50);
            } while (System.nanoTime() < deadline);
            assertEquals("Stalled writers must release transfer capacity", 200, status);
        } finally { for (Socket socket : sockets) if (socket != null) socket.close(); }
    }
    @Test(timeout = 15000) public void stopDuringUploadCleansTemporaryFilesAndAllowsRestart() throws Exception {
        upload = true;
        try (Socket socket = pendingUpload("interrupted", 100)) {
            socket.getOutputStream().write(1); socket.getOutputStream().flush();
            long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(3);
            while (root.listFiles().length == 0 && System.nanoTime() < deadline) Thread.sleep(20);
            assertTrue(root.listFiles().length > 0);
            server.close(); awaitNoUploads();
        }
        startServer(null);
        usableSpace = f -> 64L * 1024 * 1024 + 3;
        assertEquals(200, post("/api/upload?path=after-stop", "abc").status());
        assertFalse(new File(root, "interrupted").exists());
    }
    @Test(timeout = 20000) public void stalledHttpsDownloadsAlsoReleaseCapacity() throws Exception {
        switchToHttps();
        stalledDownloadsTimeoutWithoutBlockingBrowsing();
    }
    @Test public void documentPreviewUsesAuthenticatedRootAndSupportsRange() throws Exception {
        Files.write(new File(root, "report.docx").toPath(), "document".getBytes(StandardCharsets.UTF_8));
        assertTrue(request("GET", "/api/list", "", "").text().contains("\"documentPreview\":true"));
        Response document = request("GET", "/api/document?path=report.docx", "", "Range: bytes=2-4\r\n");
        assertEquals(206, document.status());
        assertEquals("cum", document.text());
        assertTrue(document.header.contains("Content-Disposition: attachment"));
        assertTrue(document.header.contains("application/octet-stream"));
        assertEquals(200, request("HEAD", "/api/document?path=report.docx", "", "").status());
        assertEquals(400, request("GET", "/api/document?path=../outside.docx", "", "").status());
        anonymous = false;
        assertEquals(401, request("GET", "/api/document?path=report.docx", "", "").status());
    }
    @Test public void disablingDocumentPreviewBlocksResourcesAndSource() throws Exception {
        Files.write(new File(root, "report.pdf").toPath(), new byte[]{1});
        documentPreview = false;
        assertTrue(request("GET", "/api/list", "", "").text().contains("\"documentPreview\":false"));
        for (String path : new String[]{"/api/document?path=report.pdf", "/preview.html", "/preview.html?embed=1", "/file-viewer/3.4.2/wasm/cad/libredwg-web.wasm"})
            assertEquals(path, 403, request("GET", path, "", "").status());
        assertEquals(200, request("GET", "/api/download?path=report.pdf", "", "").status());
    }
    @Test public void vendorAssetsAreLocalStreamedAndRestrictedToPinnedTree() throws Exception {
        realAssets = true;
        Response script = request("GET", "/file-viewer/3.4.2/viewer.js", "", "");
        assertEquals(200, script.status());
        assertTrue(script.header.contains("text/javascript"));
        assertTrue(script.header.contains("immutable"));
        assertFalse(script.header.contains("Content-Length:"));
        assertEquals(404, request("GET", "/file-viewer/3.4.2/../package.json", "", "").status());
        assertEquals(404, request("GET", "/file-viewer/3.4.2/missing.js", "", "").status());
        Response preview = request("GET", "/preview.html", "", "");
        assertEquals(200, preview.status());
        assertTrue(preview.header.contains("connect-src 'self' blob:"));
        assertTrue(preview.header.contains("'wasm-unsafe-eval'"));
        assertTrue(preview.header.contains("frame-ancestors 'none'"));
        String etag = Arrays.stream(preview.header.split("\r\n")).filter(h -> h.startsWith("ETag:")).findFirst().get().substring(6);
        Response cached = request("GET", "/preview.html", "", "If-None-Match: " + etag + "\r\n");
        assertEquals(304, cached.status());
        assertTrue(cached.header.contains("connect-src 'self' blob:"));
        Response embedded = request("GET", "/preview.html?embed=1", "", "");
        assertEquals(200, embedded.status());
        assertTrue(embedded.header.contains("frame-ancestors 'self'"));
        assertFalse(embedded.header.contains("frame-ancestors 'none'"));
        String embeddedEtag = embedded.header.lines().filter(h -> h.startsWith("ETag:")).findFirst().get().substring(6);
        assertNotEquals(etag, embeddedEtag);
        Response cachedEmbedded = request("GET", "/preview.html?embed=1", "", "If-None-Match: " + embeddedEtag + (char) 13 + (char) 10);
        assertEquals(304, cachedEmbedded.status());
        assertTrue(cachedEmbedded.header.contains("frame-ancestors 'self'"));
        Response notEmbedded = request("GET", "/preview.html?embed=0", "", "");
        assertTrue(notEmbedded.header.contains("frame-ancestors 'none'"));
    }
    @Test public void offlineDocumentPreviewInBrowser() throws Exception {
        Assume.assumeTrue("Run .buildenv/file-viewer-tools/test-file-viewer.ps1 to enable browser checks", "1".equals(System.getenv("FTPSHARE_PREVIEW_BROWSER_TEST")));
        upload = true;
        realAssets = true;
        File bridge = new File(System.getenv("FTPSHARE_PREVIEW_BROWSER_BRIDGE"));
        Files.write(bridge.toPath(), ("http://127.0.0.1:" + server.port() + "\n" + root.getAbsolutePath()).getBytes(StandardCharsets.UTF_8));
        File result = new File(bridge.getPath() + ".result");
        long deadline = System.currentTimeMillis() + 240_000;
        while (!result.isFile() && System.currentTimeMillis() < deadline) Thread.sleep(100);
        assertTrue("Browser test timeout", result.isFile());
        assertEquals("Browser checks", "0", new String(Files.readAllBytes(result.toPath()), StandardCharsets.UTF_8).trim());
    }
    @Test public void independentListenersRemainAvailable() throws Exception {
        try (HttpFileServer other = new HttpFileServer(0, config())) {
            assertNotEquals(server.port(), other.port());
            assertEquals(200, request("GET", "/api/list", "", "").status());
            try (Socket connection = new Socket("127.0.0.1", other.port())) {
                assertTrue(connection.isConnected());
            }
        }
        assertEquals(200, request("GET", "/api/list", "", "").status());
    }
    @Test public void occupiedPortDoesNotCloseExistingListener() throws Exception {
        int port = server.port();
        try (HttpFileServer unexpected = new HttpFileServer(port, config())) {
            fail("A second listener must not replace an existing listener");
        } catch (BindException expected) {
            assertTrue(expected.getMessage().contains(Integer.toString(port)));
            assertTrue(expected.getCause() instanceof BindException);
        }
        assertEquals(200, request("GET", "/api/list", "", "").status());
        server.close();
        startServer(port, null);
        assertEquals(200, request("GET", "/api/list", "", "").status());
    }
    @Test public void immediatelyRebindsAfterActiveConnectionsAndRepeatedClose() throws Exception {
        int port = server.port();
        for (int attempt = 0; attempt < 12; attempt++) {
            assertEquals(200, request("GET", "/api/list", "", "").status());
            try (Socket active = new Socket("127.0.0.1", port)) {
                active.setSoTimeout(5000);
                active.getOutputStream().write("GET / HTTP/1.1\r\nHost: localhost\r\n".getBytes(StandardCharsets.US_ASCII));
                server.close();
                server.close();
                startServer(port, null);
            }
        }
        assertEquals(200, request("GET", "/api/list", "", "").status());
    }
    @Test(timeout = 30000) public void concurrentCloseReleasesConnectionsBeforeRebinding() throws Exception {
        int port = server.port();
        java.util.concurrent.ExecutorService closers = java.util.concurrent.Executors.newFixedThreadPool(2);
        try {
            for (int attempt = 0; attempt < 12; attempt++) {
                assertEquals(200, request("GET", "/api/list", "", "").status());
                try (Socket active = new Socket("127.0.0.1", port)) {
                    active.setSoTimeout(2000);
                    active.getOutputStream().write("GET / HTTP/1.1\r\nHost: localhost\r\n".getBytes(StandardCharsets.US_ASCII));
                    HttpFileServer previous = server;
                    java.util.concurrent.CountDownLatch ready = new java.util.concurrent.CountDownLatch(2);
                    java.util.concurrent.CountDownLatch go = new java.util.concurrent.CountDownLatch(1);
                    java.util.concurrent.Callable<Void> close = () -> {
                        ready.countDown();
                        go.await();
                        previous.close();
                        return null;
                    };
                    java.util.concurrent.Future<Void> first = closers.submit(close);
                    java.util.concurrent.Future<Void> second = closers.submit(close);
                    assertTrue(ready.await(5, java.util.concurrent.TimeUnit.SECONDS));
                    go.countDown();
                    first.get(5, java.util.concurrent.TimeUnit.SECONDS);
                    second.get(5, java.util.concurrent.TimeUnit.SECONDS);
                    try { assertEquals(-1, active.getInputStream().read()); }
                    catch (SocketException expected) { /* A reset also confirms closure. */ }
                    startServer(port, null);
                }
            }
            assertEquals(200, request("GET", "/api/list", "", "").status());
        } finally {
            closers.shutdownNow();
        }
    }
    @Test(timeout = 10000) public void closePreservesInterruptAndReleasesPort() throws Exception {
        int port = server.port();
        Thread.currentThread().interrupt();
        try {
            server.close();
            assertTrue(Thread.currentThread().isInterrupted());
        } finally {
            Thread.interrupted();
        }
        startServer(port, null);
        assertEquals(200, request("GET", "/api/list", "", "").status());
    }
    private static class Response {
        String header;
        byte[] body;
        int status() { return Integer.parseInt(header.split(" ")[1]); }
        String text() { return new String(body, StandardCharsets.UTF_8); }
    }
    private Response request(String method, String path, String body, String extra) throws Exception {
        return request(method, path, body.getBytes(StandardCharsets.UTF_8), extra);
    }
    private Response request(String method, String path, byte[] data, String extra) throws Exception {
        try (Socket socket = clientTls == null ? new Socket("127.0.0.1", server.port())
                : clientTls.getSocketFactory().createSocket("127.0.0.1", server.port())) {
            socket.setSoTimeout(5000);
            String header = method + " " + path + " HTTP/1.1\r\nHost: 127.0.0.1:" + server.port()
                    + "\r\nContent-Length: " + data.length + "\r\n" + extra + "\r\n";
            socket.getOutputStream().write(header.getBytes(StandardCharsets.UTF_8)); socket.getOutputStream().write(data);
            ByteArrayOutputStream output = new ByteArrayOutputStream();
            byte[] buffer = new byte[4096]; int n;
            while ((n = socket.getInputStream().read(buffer)) != -1) output.write(buffer, 0, n);
            byte[] all = output.toByteArray();
            int split = -1;
            for (int i = 0; i + 3 < all.length; i++) if (all[i] == 13 && all[i+1] == 10 && all[i+2] == 13 && all[i+3] == 10) { split = i; break; }
            assertTrue("HTTP header missing", split >= 0);
            Response response = new Response(); response.header = new String(all, 0, split, StandardCharsets.UTF_8);
            response.body = java.util.Arrays.copyOfRange(all, split + 4, all.length); return response;
        }
    }
    private javax.net.ssl.SSLContext clientTls;
    private void switchToHttps() throws Exception {
        java.security.KeyStore identity = java.security.KeyStore.getInstance("PKCS12");
        try (InputStream input = getClass().getResourceAsStream("/http-test.p12")) {
            assertNotNull(input); identity.load(input, "testpass".toCharArray());
        }
        javax.net.ssl.SSLContext tls = com.github.ghmxr.ftpshare.http.HttpTls.context(
                (java.security.PrivateKey) identity.getKey("test", "testpass".toCharArray()),
                new java.security.cert.X509Certificate[]{(java.security.cert.X509Certificate) identity.getCertificate("test")});
        clientTls = javax.net.ssl.SSLContext.getInstance("TLS");
        clientTls.init(null, new javax.net.ssl.TrustManager[]{new javax.net.ssl.X509TrustManager() {
            public void checkClientTrusted(java.security.cert.X509Certificate[] chain, String type) { }
            public void checkServerTrusted(java.security.cert.X509Certificate[] chain, String type) { }
            public java.security.cert.X509Certificate[] getAcceptedIssuers() { return new java.security.cert.X509Certificate[0]; }
        }}, new java.security.SecureRandom());
        int port = server.port();
        server.close(); startServer(port, tls);
    }
    @Test public void generatedHttpsCertificateMatchesExactMdnsNamesAfterRotation() throws Exception {
        java.security.KeyPairGenerator generator = java.security.KeyPairGenerator.getInstance("RSA");
        generator.initialize(2048);
        java.security.KeyPair keys = generator.generateKeyPair();
        long now = System.currentTimeMillis();
        java.util.Date from = new java.util.Date(now - 60_000), to = new java.util.Date(now + 60_000);
        java.security.cert.X509Certificate initial = com.github.ghmxr.ftpshare.http.HttpTls.selfSigned(
                keys, from, to, java.util.Collections.singletonList("fs.local"));
        java.security.cert.X509Certificate updated = com.github.ghmxr.ftpshare.http.HttpTls.selfSigned(
                keys, from, to, java.util.Arrays.asList("pa.local", "pa-1.local"));
        initial.verify(keys.getPublic());
        updated.verify(keys.getPublic());
        java.security.KeyStore trusted = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        trusted.load(null, null);
        trusted.setCertificateEntry("initial", initial);
        trusted.setCertificateEntry("updated", updated);
        javax.net.ssl.TrustManagerFactory trust = javax.net.ssl.TrustManagerFactory.getInstance(
                javax.net.ssl.TrustManagerFactory.getDefaultAlgorithm());
        trust.init(trusted);
        javax.net.ssl.SSLContext client = javax.net.ssl.SSLContext.getInstance("TLS");
        client.init(null, trust.getTrustManagers(), null);

        int port = server.port();
        server.close();
        startServer(port, com.github.ghmxr.ftpshare.http.HttpTls.context(
                keys.getPrivate(), new java.security.cert.X509Certificate[]{initial}));
        assertEquals(initial, handshake(client, "fs.local"));
        server.updateTlsContext(com.github.ghmxr.ftpshare.http.HttpTls.context(
                keys.getPrivate(), new java.security.cert.X509Certificate[]{updated}));
        assertEquals(port, server.port());
        assertEquals(updated, handshake(client, "pa.local"));
        assertEquals(updated, handshake(client, "pa-1.local"));
        assertThrows(javax.net.ssl.SSLHandshakeException.class, () -> handshake(client, "fs.local"));
        assertThrows(javax.net.ssl.SSLHandshakeException.class, () -> handshake(client, "other.local"));
        assertThrows(java.security.GeneralSecurityException.class, () -> com.github.ghmxr.ftpshare.http.HttpTls
                .selfSigned(keys, from, to, java.util.Collections.singletonList("*.local")));
    }

    private java.security.cert.Certificate handshake(javax.net.ssl.SSLContext client, String host) throws Exception {
        try (Socket tcp = new Socket("127.0.0.1", server.port());
             javax.net.ssl.SSLSocket tls = (javax.net.ssl.SSLSocket) client.getSocketFactory()
                     .createSocket(tcp, host, server.port(), true)) {
            tls.setSoTimeout(5000);
            javax.net.ssl.SSLParameters parameters = tls.getSSLParameters();
            parameters.setEndpointIdentificationAlgorithm("HTTPS");
            tls.setSSLParameters(parameters);
            tls.startHandshake();
            return tls.getSession().getPeerCertificates()[0];
        }
    }

    @Test public void protocolSwitchRotatesSessionsWithSeparateCookieNames() throws Exception {
        anonymous = false;
        switchToHttps();
        int port = server.port();
        Response secureLogin = post("/api/login", loginForm("alice", "secret"));
        assertEquals(200, secureLogin.status());
        String secureCookie = secureLogin.header.split("Set-Cookie: ")[1].split(";")[0];
        assertTrue(secureCookie.startsWith("ftpshares="));
        assertTrue(secureLogin.header.contains("; Secure"));
        assertEquals(200, request("GET", "/api/list", "", "Cookie: " + secureCookie + "\r\n").status());
        Response secureLogout = request("POST", "/api/logout", "", "X-FTPShare: 1\r\nCookie: " + secureCookie + "\r\n");
        assertTrue(secureLogout.header.contains("Set-Cookie: ftpshares=; Max-Age=0"));
        assertTrue(secureLogout.header.contains("; Secure"));
        assertEquals(401, request("GET", "/api/list", "", "Cookie: " + secureCookie + "\r\n").status());
        secureLogin = post("/api/login", loginForm("alice", "secret"));
        secureCookie = secureLogin.header.split("Set-Cookie: ")[1].split(";")[0];
        assertEquals(200, request("GET", "/api/list", "", "Cookie: " + secureCookie + "\r\n").status());

        // Keep the old HTTPS cookie as a browser would when moving to HTTP.
        server.close(); startServer(port, null); clientTls = null;
        assertEquals(401, request("GET", "/api/list", "", "Cookie: " + secureCookie + "\r\n").status());
        Response plainLogin = post("/api/login", loginForm("alice", "secret"));
        assertEquals(200, plainLogin.status());
        String plainCookie = plainLogin.header.split("Set-Cookie: ")[1].split(";")[0];
        assertTrue(plainCookie.startsWith("ftpshare="));
        assertFalse(plainLogin.header.contains("; Secure"));
        String cookies = "Cookie: " + plainCookie + "; " + secureCookie + "; ftpshare_http=legacy; ftpshare_https=legacy\r\n";
        assertEquals(200, request("GET", "/api/list", "", cookies).status());
        Response nextLogin = request("POST", "/api/login", loginForm("alice", "secret"), "X-FTPShare: 1\r\n" + cookies);
        String nextCookie = nextLogin.header.split("Set-Cookie: ")[1].split(";")[0];
        assertNotEquals(plainCookie, nextCookie);
        assertEquals(401, request("GET", "/api/list", "", "Cookie: " + plainCookie + "\r\n").status());
        assertEquals(200, request("GET", "/api/list", "", "Cookie: " + nextCookie + "\r\n").status());
        Response logout = request("POST", "/api/logout", "", "X-FTPShare: 1\r\nCookie: " + nextCookie + "\r\n");
        assertTrue(logout.header.contains("Set-Cookie: ftpshare=; Max-Age=0"));
        assertFalse(logout.header.contains("; Secure"));
        assertEquals(401, request("GET", "/api/list", "", "Cookie: " + nextCookie + "\r\n").status());
    }
    private Response post(String path, String body) throws Exception {
        return request("POST", path, body, "X-FTPShare: 1\r\n");
    }
    private static String enc(String value) throws Exception { return URLEncoder.encode(value, "UTF-8"); }
    private static String loginForm(String name, String password) throws Exception {
        return "name=" + enc(java.util.Base64.getEncoder().encodeToString(name.getBytes(StandardCharsets.UTF_8)))
                + "&password=" + enc(java.util.Base64.getEncoder().encodeToString(password.getBytes(StandardCharsets.UTF_8)));
    }
    private static String read(File file) throws Exception { return new String(Files.readAllBytes(file.toPath()), StandardCharsets.UTF_8); }
    private static int countOf(String text, String needle) {
        int count = 0;
        for (int index = text.indexOf(needle); index >= 0; index = text.indexOf(needle, index + needle.length())) count++;
        return count;
    }
    private static String entry(String json, String name) {
        int index = json.indexOf("\"name\":\"" + name + "\"");
        if (index < 0) return null;
        int start = json.lastIndexOf('{', index);
        int end = json.indexOf('}', index);
        return start < 0 || end < 0 ? null : json.substring(start, end + 1);
    }
    private static String repeat(char c, int count) {
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < count; i++) builder.append(c);
        return builder.toString();
    }
    @Test public void loginAlwaysUsesBase64WithoutAnEncodingField() throws Exception {
        anonymous = false;
        for (String field : new String[]{"name"}) {
            Response login = post("/api/login", loginForm("alice", "secret"));
            assertEquals(200, login.status());
            String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
            assertEquals(200, request("GET", "/api/list?path=", "", "Cookie: " + cookie + "\r\n").status());
            assertEquals(401, post("/api/login", loginForm("alice", "wrong")).status());
        }
        assertNotEquals(200, post("/api/login", "name=alice&password=secret").status());
        String legacyName = java.util.Base64.getEncoder().encodeToString("alice".getBytes(StandardCharsets.UTF_8));
        String legacyPassword = java.util.Base64.getEncoder().encodeToString("secret".getBytes(StandardCharsets.UTF_8));
        assertEquals(401, post("/api/login", "user="+enc(legacyName)+"&password="+enc(legacyPassword)).status());
        loginName = "测试用户😀"; loginPassword = "密码 +/&=😀";
        assertEquals(200, post("/api/login", loginForm(loginName, loginPassword)).status());
    }
    @Test public void encodedLoginCachesIdentityAndLogoutRevokesSession() throws Exception {
        anonymous = false;
        String name = java.util.Base64.getEncoder().encodeToString("alice".getBytes(StandardCharsets.UTF_8));
        String password = java.util.Base64.getEncoder().encodeToString("secret".getBytes(StandardCharsets.UTF_8));
        Response login = post("/api/login","name="+enc(name)+"&password="+enc(password));
        assertEquals(200,login.status());
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        for (int i=0;i<4;i++) assertEquals(200,request("GET","/api/list","","Cookie: "+cookie+"\r\n").status());
        assertEquals("Password derivation must only run at login",1,loginChecks.get());
        assertEquals(200,request("POST","/api/logout","","X-FTPShare: 1\r\nCookie: "+cookie+"\r\n").status());
        assertEquals(401,request("GET","/api/list","","Cookie: "+cookie+"\r\n").status());
        assertEquals(400,post("/api/login","name=!!!&password=!!!").status());
    }
    @Test public void removingAnonymousAccessImmediatelyProtectsEveryPrivateRoute() throws Exception {
        assertEquals(200, request("GET", "/api/list", "", "").status());
        anonymous = false;
        for (String path : new String[]{"/api/list", "/api/media?path=photo.jpg", "/api/download?path=private", "/api/thumbnail?path=photo.jpg", "/api/locations"})
            assertEquals(path, 401, request("GET", path, "", "").status());
        for (String path : new String[]{"/api/upload?path=private", "/api/mkdir?path=private", "/api/delete", "/api/bundle"})
            assertEquals(path, 401, post(path, "").status());
    }
    @Test public void assetsSupportGzipAndConditionalCacheWithoutCachingPrivateData() throws Exception {
        Response plain = request("GET","/app.js","","");
        assertEquals("page",plain.text()); assertTrue(plain.header.contains("Cache-Control: public, no-cache"));
        String etag = plain.header.split("ETag: ")[1].split("\r\n")[0];
        assertTrue(request("GET","/app.js?v="+etag.replace("\"",""),"","").header.contains("max-age=31536000, immutable"));
        assertTrue(request("GET","/app.js?v=old","","").header.contains("public, no-cache"));
        Response unchanged = request("GET","/app.js","","If-None-Match: "+etag+"\r\n");
        assertEquals(304,unchanged.status()); assertEquals(0,unchanged.body.length);
        Response gzip = request("GET","/app.js","","Accept-Encoding: gzip\r\n");
        assertTrue(gzip.header.contains("Content-Encoding: gzip"));
        try(GZIPInputStream input = new GZIPInputStream(new ByteArrayInputStream(gzip.body))) { assertEquals('p',input.read()); assertEquals('a',input.read()); }
        assertTrue(request("GET","/api/list","","").header.contains("Cache-Control: no-store"));
    }
    @Test public void disablingListThumbnailsKeepsViewerThumbnailsAvailableAndProtected() throws Exception {
        thumbnails = false;
        Files.write(new File(root,"photo.jpg").toPath(),new byte[]{1,2,3});
        assertTrue(request("GET","/api/list","","").text().contains("\"thumbnails\":false"));
        Response preview = request("GET", "/api/thumbnail?path=photo.jpg", "", "");
        // Invalid JPEG reaches the decoder instead of being rejected by the list preference.
        assertTrue("status " + preview.status(), preview.status() == 415 || preview.status() == 500);
        permissions = 0;
        assertAccessError(request("GET", "/api/thumbnail?path=photo.jpg", "", ""), 403);
        anonymous = false;
        assertAccessError(request("GET", "/api/thumbnail?path=photo.jpg", "", ""), 401);
    }
    @Test public void downloadRangesUseLongOffsetsAndIfRange() throws Exception {
        File big = new File(root,"big.bin"); long size = 3L*1024*1024*1024+5;
        try(RandomAccessFile file = new RandomAccessFile(big,"rw")) { file.setLength(size); file.seek(size-4); file.write("tail".getBytes(StandardCharsets.UTF_8)); }
        Response head = request("HEAD","/api/download?path=big.bin","","");
        assertEquals(200,head.status()); assertEquals(0,head.body.length); assertTrue(head.header.contains("Content-Length: "+size));
        Response tail = request("GET","/api/download?path=big.bin","","Range: bytes="+(size-4)+"-\r\n");
        assertEquals(206,tail.status()); assertEquals("tail",tail.text());
        assertEquals(416,request("GET","/api/download?path=big.bin","","Range: bytes="+size+"-\r\n").status());
        Files.write(new File(root,"small.bin").toPath(),"012345".getBytes(StandardCharsets.UTF_8));
        assertEquals("45",request("GET","/api/download?path=small.bin","","Range: bytes=-2\r\n").text());
        Response changed = request("GET","/api/download?path=small.bin","","Range: bytes=2-\r\nIf-Range: \"old\"\r\n");
        assertEquals(200,changed.status()); assertEquals("012345",changed.text());
    }
    @Test public void mediaStreamsRangesAndHeadWithoutUploadPermission() throws Exception {
        Files.write(new File(root, "clip.MP4").toPath(), "0123456789".getBytes(StandardCharsets.UTF_8));
        Response full = request("GET", "/api/media?path=clip.MP4", "", "");
        assertEquals(200, full.status()); assertEquals("0123456789", full.text());
        assertTrue(full.header.contains("Content-Type: video/mp4"));
        assertTrue(full.header.contains("Content-Disposition: inline"));
        Response range = request("GET", "/api/media?path=clip.MP4", "", "Range: bytes=2-5\r\n");
        assertEquals(206, range.status()); assertEquals("2345", range.text());
        assertTrue(range.header.contains("Content-Range: bytes 2-5/10"));
        assertEquals("789", request("GET", "/api/media?path=clip.MP4", "", "Range: bytes=-3\r\n").text());
        assertEquals("89", request("GET", "/api/media?path=clip.MP4", "", "Range: bytes=8-\r\n").text());
        assertEquals("89", request("GET", "/api/media?path=clip.MP4", "", "Range: bytes=8-999\r\n").text());
        Response head = request("HEAD", "/api/media?path=clip.MP4", "", "");
        assertEquals(200, head.status()); assertEquals(0, head.body.length); assertTrue(head.header.contains("Content-Length: 10"));
        for (String bad : new String[]{"bytes=20-", "bytes=5-2", "bytes=-0", "bytes=-", "bytes=0-1,3-4", "bytes=999999999999999999999999999-"}) {
            Response invalid = request("GET", "/api/media?path=clip.MP4", "", "Range: " + bad + "\r\n");
            assertEquals(416, invalid.status()); assertTrue(invalid.header.contains("Content-Range: bytes */10"));
        }
        Files.write(new File(root, "empty.mp4").toPath(), new byte[0]);
        assertEquals(200, request("GET", "/api/media?path=empty.mp4", "", "").status());
        assertEquals(416, request("GET", "/api/media?path=empty.mp4", "", "Range: bytes=0-\r\n").status());
    }
    @Test public void mediaStreamsEveryWebAudioFormatForInlinePlayback() throws Exception {
        String[][] formats = {
                {"song.mp3", "audio/mpeg"}, {"take.M4A", "audio/mp4"}, {"voice.wav", "audio/wav"},
                {"album.flac", "audio/flac"}, {"score.mid", "audio/midi"}, {"score.midi", "audio/midi"},
                {"podcast.ogg", "audio/ogg"}, {"music.oga", "audio/ogg"}, {"voice.opus", "audio/ogg"},
                {"ring.aac", "audio/aac"}, {"call.amr", "audio/amr"}, {"record.weba", "audio/webm"}
        };
        for (String[] format : formats) {
            String name = format[0], mime = format[1];
            Files.write(new File(root, name).toPath(), "012345".getBytes(StandardCharsets.UTF_8));
            String path = "/api/media?path=" + enc(name);
            Response full = request("GET", path, "", "");
            assertEquals(name, 200, full.status());
            assertEquals(name, "012345", full.text());
            assertTrue(name + " header: " + full.header, full.header.contains("Content-Type: " + mime));
            assertTrue(name + " header: " + full.header, full.header.contains("Content-Disposition: inline"));
            assertTrue(name + " header: " + full.header, full.header.contains("Accept-Ranges: bytes"));
            Response range = request("GET", path, "", "Range: bytes=1-3\r\n");
            assertEquals(name, 206, range.status());
            assertEquals(name, "123", range.text());
            assertTrue(name + " header: " + range.header, range.header.contains("Content-Range: bytes 1-3/6"));
            Response file = request("GET", "/api/file?path=" + enc(name), "", "");
            assertEquals(name, 200, file.status());
            assertTrue(name + " header: " + file.header, file.header.contains("Content-Type: " + mime));
            assertTrue(name + " header: " + file.header, file.header.contains("Content-Disposition: inline"));
        }
        Files.write(new File(root, "notes.bin").toPath(), new byte[]{1, 2, 3});
        assertEquals(415, request("GET", "/api/media?path=notes.bin", "", "").status());
    }
    @Test public void svgMediaSupportsPreviewWithAnIsolatedPolicy() throws Exception {
        String svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 80\"><rect width=\"120\" height=\"80\" fill=\"red\"/></svg>";
        Files.write(new File(root, "drawing.SVG").toPath(), svg.getBytes(StandardCharsets.UTF_8));
        Response response = request("GET", "/api/media?path=drawing.SVG", "", "");
        assertEquals(200, response.status());
        assertEquals(svg, response.text());
        assertTrue(response.header.contains("Content-Type: image/svg+xml"));
        assertTrue(response.header.contains("Content-Disposition: inline"));
        assertTrue(response.header.contains("Content-Security-Policy: sandbox; default-src 'none'; script-src 'none'"));
        Response head = request("HEAD", "/api/media?path=drawing.SVG", "", "");
        assertEquals(200, head.status());
        assertEquals(0, head.body.length);
        assertTrue(head.header.contains("Content-Security-Policy: sandbox;"));
        Response range = request("GET", "/api/media?path=drawing.SVG", "", "Range: bytes=0-3\r\n");
        assertEquals(206, range.status());
        assertEquals("<svg", range.text());
        assertTrue(range.header.contains("Content-Security-Policy: sandbox;"));
    }
    @Test public void mediaUsesAccountRootAndRejectsNonMedia() throws Exception {
        Files.write(new File(root, "photo.png").toPath(), new byte[]{1,2,3});
        Files.write(new File(root, "script.html").toPath(), "<script>alert(1)</script>".getBytes(StandardCharsets.UTF_8));
        assertTrue(request("GET", "/api/media?path=photo.png", "", "").header.contains("Content-Type: image/png"));
        assertEquals(415, request("GET", "/api/media?path=script.html", "", "").status());
        assertEquals(404, request("GET", "/api/media?path=missing.png", "", "").status());
        assertEquals(400, request("GET", "/api/media?path=../outside.png", "", "").status());
        anonymous = false;
        assertEquals(401, request("GET", "/api/media?path=photo.png", "", "").status());
        userRoot = temporary.newFolder("privateMedia");
        Response login = request("POST", "/api/login", loginForm("alice", "secret"), "X-FTPShare: 1\r\n");
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        assertEquals(404, request("GET", "/api/media?path=photo.png", "", "Cookie: " + cookie + "\r\n").status());
    }
    @Test public void putUploadIsRejectedWhilePostPreservesBinaryContent() throws Exception {
        upload = true;
        byte[] data = new byte[]{0, 1, (byte) 0x80, (byte) 0xff, 13, 10};
        File target = new File(root, "binary.bin");
        String path = "/api/upload?path=binary.bin";
        assertEquals(405, request("PUT", path, data, "X-FTPShare: 1\r\n").status());
        assertFalse(target.exists());
        assertEquals(200, request("POST", path, data, "X-FTPShare: 1\r\n").status());
        assertArrayEquals(data, Files.readAllBytes(target.toPath()));
        assertEquals(405, request("PUT", path + "&conflict=replace", new byte[]{2}, "X-FTPShare: 1\r\n").status());
        assertArrayEquals(data, Files.readAllBytes(target.toPath()));
        assertEquals(1, root.list().length);
    }
    @Test public void creationRequiresUploadAndDoesNotReplaceExistingItems() throws Exception {
        assertEquals(403, request("POST", "/api/mkdir?exclusive=1&path=folder", "", "X-FTPShare: 1\r\n").status());
        upload = true;
        assertEquals(200, request("POST", "/api/mkdir?exclusive=1&path=folder", "", "X-FTPShare: 1\r\n").status());
        assertEquals(409, request("POST", "/api/mkdir?exclusive=1&path=folder", "", "X-FTPShare: 1\r\n").status());
        assertEquals(200, request("POST", "/api/upload?path=empty.txt", "", "X-FTPShare: 1\r\n").status());
        assertTrue(new File(root, "empty.txt").isFile());
        assertEquals(409, request("POST", "/api/upload?path=empty.txt", "", "X-FTPShare: 1\r\n").status());
    }
    @Test public void anonymousReadIsDefaultAndNamesAreEscaped() throws Exception {
        Files.write(new File(root, "中文 & 文件.txt").toPath(), new byte[]{1,2});
        Response response = request("GET", "/api/list", "", "");
        assertEquals(200, response.status()); assertTrue(response.text().contains("中文 & 文件.txt")); assertTrue(response.text().contains("\"upload\":false"));
        assertEquals(403, request("POST", "/api/upload?path=forbidden", "abc", "X-FTPShare: 1\r\n").status());
        assertFalse(new File(root, "forbidden").exists());
    }
    @Test public void uploadPreservesFoldersAndNeverOverwrites() throws Exception {
        upload = true;
        assertEquals(200, request("POST", "/api/mkdir?path=empty/sub", "", "X-FTPShare: 1\r\n").status());
        assertTrue(new File(root, "empty/sub").isDirectory());
        assertEquals(200, request("POST", "/api/upload?path=folder/nested/file.txt", "hello", "X-FTPShare: 1\r\n").status());
        assertEquals("hello", request("GET", "/api/download?path=folder/nested/file.txt", "", "").text());
        assertEquals(409, request("POST", "/api/upload?path=folder/nested/file.txt", "bad", "X-FTPShare: 1\r\n").status());
        assertEquals("hello", request("GET", "/api/download?path=folder/nested/file.txt", "", "").text());
    }
    @Test public void duplicateUploadCanBeCheckedAndResolvedWithoutClosingUnreadBody() throws Exception {
        upload = true;
        String name = "WPS2025 专业增强版.exe";
        String encoded = URLEncoder.encode(name, "UTF-8");
        File existing = new File(root, name);
        Files.write(existing.toPath(), "original".getBytes(StandardCharsets.UTF_8));
        Response check = request("GET", "/api/upload-check?path=" + encoded, "", "");
        assertEquals(409, check.status());
        assertTrue(check.text().contains("\"code\":\"conflict\""));

        byte[] large = new byte[2 * 1024 * 1024];
        Arrays.fill(large, (byte) 7);
        Response conflict = request("POST", "/api/upload?path=" + encoded, large, "X-FTPShare: 1\r\n");
        assertEquals(409, conflict.status());
        assertTrue(conflict.text().contains("\"code\":\"conflict\""));
        assertEquals("original", new String(Files.readAllBytes(existing.toPath()), StandardCharsets.UTF_8));

        assertEquals(200, request("POST", "/api/upload?path=" + encoded + "&conflict=keep", "copy".getBytes(StandardCharsets.UTF_8), "X-FTPShare: 1\r\n").status());
        assertEquals("copy", new String(Files.readAllBytes(new File(root, "WPS2025 专业增强版 (1).exe").toPath()), StandardCharsets.UTF_8));
        assertEquals(200, request("POST", "/api/upload?path=" + encoded + "&conflict=replace", "replacement".getBytes(StandardCharsets.UTF_8), "X-FTPShare: 1\r\n").status());
        assertEquals("replacement", new String(Files.readAllBytes(existing.toPath()), StandardCharsets.UTF_8));
        assertFalse(java.util.Arrays.stream(root.listFiles()).anyMatch(file -> file.getName().startsWith(".ftpshare-upload-")));
    }
    @Test public void zipStreamsUnicodeAndEmptyDirectoriesAndHonorsSwitch() throws Exception {
        File folder = new File(root, "目录"); assertTrue(new File(folder, "空目录").mkdirs());
        Files.write(new File(folder, "你好.txt").toPath(), "content".getBytes(StandardCharsets.UTF_8));
        Response response = request("GET", "/api/download?path=" + URLEncoder.encode("目录", "UTF-8"), "", "");
        assertEquals(200, response.status());
        assertTrue(response.header.matches("(?s).*Content-Disposition: attachment; filename\\*=UTF-8''ShareFiles_\\d{8}_\\d{6}\\.zip.*"));
        java.util.Set<String> names = new java.util.HashSet<>();
        try (ZipInputStream in = new ZipInputStream(new ByteArrayInputStream(response.body))) {
            ZipEntry entry; while ((entry = in.getNextEntry()) != null) names.add(entry.getName());
        }
        assertTrue(names.contains("目录/你好.txt")); assertTrue(names.contains("目录/空目录/"));
        zip = false;
        assertEquals(403, request("GET", "/api/download?path=" + URLEncoder.encode("目录", "UTF-8"), "", "").status());
    }
    @Test public void accountLoginLogoutAndAnonymousDisabled() throws Exception {
        anonymous = false;
        assertEquals(200, request("GET", "/", "", "").status());
        assertEquals(401, request("GET", "/api/list", "", "").status());
        assertEquals(401, request("POST", "/api/login", loginForm("alice", "bad"), "X-FTPShare: 1\r\n").status());
        Response login = request("POST", "/api/login", loginForm("alice", "secret"), "X-FTPShare: 1\r\n");
        assertEquals(200, login.status());
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        Response listing = request("GET", "/api/list", "", "Cookie: " + cookie + "\r\n");
        assertEquals(200, listing.status()); assertTrue(listing.text().contains("\"upload\":true"));
        assertEquals(200, request("POST", "/api/logout", "", "X-FTPShare: 1\r\nCookie: " + cookie + "\r\n").status());
        assertEquals(401, request("GET", "/api/list", "", "Cookie: " + cookie + "\r\n").status());
    }
    @Test public void traversalAndSymlinkCannotEscapeSharedRoot() throws Exception {
        File outside = temporary.newFile("private.txt"); Files.write(outside.toPath(), "private".getBytes(StandardCharsets.UTF_8));
        assertEquals(400, request("GET", "/api/download?path=..%2Fprivate.txt", "", "").status());
        assertEquals(400, request("GET", "/api/download?path=%2Fprivate.txt", "", "").status());
        try { HttpFileServer.resolve(root, "../private.txt"); fail("Traversal accepted"); } catch (IOException expected) { }
        try { Files.createSymbolicLink(new File(root, "link").toPath(), outside.toPath()); }
        catch (IOException | UnsupportedOperationException e) { return; }
        assertEquals(400, request("GET", "/api/download?path=link", "", "").status());
    }
    @Test public void namedAccountHasItsOwnRootAndUploadPermission() throws Exception {
        userRoot = temporary.newFolder("alice");
        Files.write(new File(userRoot, "alice-only.txt").toPath(), "private".getBytes(StandardCharsets.UTF_8));
        assertFalse(request("GET", "/api/list", "", "").text().contains("alice-only.txt"));
        Response login = request("POST", "/api/login", loginForm("alice", "secret"), "X-FTPShare: 1\r\n");
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        assertTrue(request("GET", "/api/list", "", "Cookie: " + cookie + "\r\n").text().contains("alice-only.txt"));
        assertEquals(200, request("POST", "/api/upload?path=uploaded.txt", "alice", "X-FTPShare: 1\r\nCookie: " + cookie + "\r\n").status());
        assertTrue(new File(userRoot, "uploaded.txt").isFile());
        assertFalse(new File(root, "uploaded.txt").exists());
        assertEquals(404, request("GET", "/api/download?path=uploaded.txt", "", "").status());
    }
    @Test public void networkRestrictionsAndRequestVerificationAreEnforced() throws Exception {
        networks = "192.168.0.0/16";
        try (Socket denied = new Socket("127.0.0.1", server.port())) {
            denied.setSoTimeout(5000);
            denied.getOutputStream().write("GET /api/list HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n".getBytes(StandardCharsets.US_ASCII));
            assertEquals(-1, denied.getInputStream().read());
        }
        networks = "127.0.0.0/8,192.168.0.0/16";
        assertEquals(200, request("GET", "/api/list", "", "").status());
        assertEquals(403, request("POST", "/api/login", loginForm("alice", "secret"), "").status());
        for (String invalid : new String[]{"192.168.0.0/33", "10.0.0.1/-1", "example.com/24", "1.1.1.1/"}) {
            try { HttpFileServer.validateNetworks(invalid); fail(invalid); } catch (IllegalArgumentException expected) { }
        }
        HttpFileServer.validateNetworks("192.168.0.0/16,::1/128");
    }
    @Test public void localMdnsHostIsAccepted() throws Exception {
        try (Socket connection = new Socket("127.0.0.1", server.port())) {
            connection.setSoTimeout(5000);
            connection.getOutputStream().write(("GET /api/list HTTP/1.1\r\nHost: pa.local:" + server.port() + "\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
            String statusLine = new BufferedReader(new InputStreamReader(connection.getInputStream(), StandardCharsets.US_ASCII)).readLine();
            assertTrue(statusLine.startsWith("HTTP/1.1 200 "));
        }
    }
    @Test public void selectedFilesAndFoldersShareOneZipWithoutDuplicateDescendants() throws Exception {
        assertTrue(new File(root, "folder/empty").mkdirs());
        Files.write(new File(root, "folder/a.txt").toPath(), "A".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "b.txt").toPath(), "B".getBytes(StandardCharsets.UTF_8));
        Response prepared = request("POST", "/api/bundle", "count=3&path0=folder&path1=folder%2Fa.txt&path2=b.txt", "X-FTPShare: 1\r\n");
        assertEquals(200, prepared.status());
        String ticket = prepared.text().split("\"")[3];
        Response response = request("GET", "/api/bundle?ticket=" + ticket, "", "");
        assertEquals(200, response.status());
        assertTrue(response.header.matches("(?s).*Content-Disposition: attachment; filename=ShareFiles_\\d{8}_\\d{6}\\.zip.*"));
        java.util.Set<String> names = new java.util.HashSet<>();
        try (ZipInputStream in = new ZipInputStream(new ByteArrayInputStream(response.body))) {
            ZipEntry entry; while ((entry = in.getNextEntry()) != null) assertTrue("Duplicate entry", names.add(entry.getName()));
        }
        assertTrue(names.contains("folder/a.txt")); assertTrue(names.contains("folder/empty/")); assertTrue(names.contains("b.txt"));
        assertEquals(404, request("GET", "/api/bundle?ticket=" + ticket, "", "").status());
    }
    @Test public void bundlePathsAreRelativeToCurrentDirectoryAndPreserveChildren() throws Exception {
        File base = new File(root, "A/当前目录");
        assertTrue(new File(base, "子目录/empty").mkdirs());
        Files.write(new File(base, "a.txt").toPath(), "A".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(base, "子目录/a.txt").toPath(), "B".getBytes(StandardCharsets.UTF_8));
        String prefix = java.net.URLEncoder.encode("A/当前目录", "UTF-8");
        Response prepared = request("POST", "/api/bundle", "base=" + prefix + "&count=3&path0=" + prefix + "%2Fa.txt&path1=" + prefix + "%2F子目录&path2=" + prefix + "%2F子目录%2Fa.txt", "X-FTPShare: 1\r\n");
        assertEquals(200, prepared.status());
        Response response = request("GET", "/api/bundle?ticket=" + prepared.text().split("\"")[3], "", "");
        assertEquals(200, response.status());
        java.util.Set<String> names = new java.util.HashSet<>();
        try (ZipInputStream in = new ZipInputStream(new ByteArrayInputStream(response.body))) {
            ZipEntry entry;
            while ((entry = in.getNextEntry()) != null) {
                assertTrue("Duplicate entry", names.add(entry.getName()));
                if (!entry.isDirectory()) assertEquals(entry.getName().equals("a.txt") ? 'A' : 'B', in.read());
            }
        }
        assertEquals(new java.util.HashSet<>(java.util.Arrays.asList("a.txt", "子目录/", "子目录/a.txt", "子目录/empty/")), names);
        assertEquals(400, request("POST", "/api/bundle", "base=" + prefix + "&count=1&path0=A", "X-FTPShare: 1\r\n").status());
        assertEquals(400, request("POST", "/api/bundle", "base=" + prefix + "%2Fa.txt&count=1&path0=A", "X-FTPShare: 1\r\n").status());
        assertEquals(400, request("POST", "/api/bundle", "base=..&count=1&path0=A", "X-FTPShare: 1\r\n").status());
    }
    @Test public void batchDownloadEnforcesAccountRootAndZipSwitch() throws Exception {
        Files.write(new File(root, "a.txt").toPath(), new byte[]{1});
        assertEquals(400, request("POST", "/api/bundle", "count=1&path0=..%2Fprivate", "X-FTPShare: 1\r\n").status());
        assertEquals(400, request("POST", "/api/bundle", "count=0", "X-FTPShare: 1\r\n").status());
        Response prepared = request("POST", "/api/bundle", "count=1&path0=a.txt", "X-FTPShare: 1\r\n");
        String ticket = prepared.text().split("\"")[3];
        userRoot = temporary.newFolder("other-user");
        Response login = request("POST", "/api/login", loginForm("alice", "secret"), "X-FTPShare: 1\r\n");
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        assertEquals(404, request("GET", "/api/bundle?ticket=" + ticket, "", "Cookie: " + cookie + "\r\n").status());
        zip = false;
        assertEquals(403, request("POST", "/api/bundle", "count=1&path0=a.txt", "X-FTPShare: 1\r\n").status());
        assertEquals(403, request("GET", "/api/bundle?ticket=" + ticket, "", "").status());
    }
    @Test public void listIncludesDirectChildCounts() throws Exception {
        assertTrue(new File(root, "dir/sub").mkdirs());
        Files.write(new File(root, "dir/a.txt").toPath(), "a".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "dir/.ftpshare-upload-temp.tmp").toPath(), "tmp".getBytes(StandardCharsets.UTF_8));
        assertTrue(new File(root, "empty").mkdirs());
        Response listing = request("GET", "/api/list", "", "");
        assertEquals(200, listing.status());
        String dir = entry(listing.text(), "dir");
        assertNotNull(dir);
        assertTrue(dir.contains("\"directory\":true"));
        assertTrue(dir.contains("\"children\":2"));
        assertTrue(entry(listing.text(), "empty").contains("\"children\":0"));
        Response nested = request("GET", "/api/list?path=dir", "", "");
        assertEquals(200, nested.status());
        assertTrue(entry(nested.text(), "a.txt").contains("\"directory\":false"));
        assertTrue(entry(nested.text(), "a.txt").contains("\"children\":0"));
        assertTrue(entry(nested.text(), "sub").contains("\"children\":0"));
        assertFalse(nested.text().contains("ftpshare-upload"));
    }
    @Test public void deferredListingLoadsChildCountsOnDemand() throws Exception {
        assertTrue(new File(root, "dir/sub").mkdirs());
        Files.write(new File(root, "dir/a.txt").toPath(), new byte[]{1});
        Files.write(new File(root, "dir/.ftpshare-upload-temp.tmp").toPath(), new byte[]{1});
        Files.write(new File(root, ".ftpshare-upload-root.tmp").toPath(), new byte[]{1});
        Files.write(new File(root, "note.txt").toPath(), new byte[]{1});
        assertTrue(new File(root, "empty").mkdirs());

        Response deferred = request("GET", "/api/list?counts=0", "", "");
        assertEquals(200, deferred.status());
        assertTrue(entry(deferred.text(), "dir").contains("\"children\":null"));
        assertTrue(entry(deferred.text(), "empty").contains("\"children\":null"));
        assertTrue(entry(deferred.text(), "note.txt").contains("\"children\":0"));
        assertFalse(deferred.text().contains("ftpshare-upload"));

        // The deferred cache entry must not replace the backwards-compatible default.
        Response full = request("GET", "/api/list", "", "");
        assertTrue(entry(full.text(), "dir").contains("\"children\":2"));
        assertTrue(entry(full.text(), "empty").contains("\"children\":0"));

        Response count = request("GET", "/api/count?path=dir", "", "");
        assertEquals(200, count.status());
        assertEquals("{\"count\":2}", count.text());
        assertEquals("{\"count\":0}", request("GET", "/api/count?path=empty", "", "").text());
        assertEquals(404, request("GET", "/api/count?path=note.txt", "", "").status());
        assertEquals(400, request("GET", "/api/count?path=..%2Foutside", "", "").status());
        assertEquals(400, request("GET", "/api/count?path=.ftpshare-upload-root.tmp", "", "").status());

        // Counts are read on demand and remain available without content permissions.
        permissions = 0;
        Files.write(new File(root, "dir/fresh.txt").toPath(), new byte[]{1});
        Response refreshed = request("GET", "/api/count?path=dir", "", "");
        assertEquals(200, refreshed.status());
        assertEquals("{\"count\":3}", refreshed.text());
        anonymous = false;
        assertEquals(401, request("GET", "/api/count?path=dir", "", "").status());
    }
    @Test public void listCacheRefreshesOnApiAndExternalChanges() throws Exception {
        assertTrue(new File(root, "parent").mkdirs());
        Response initial = request("GET", "/api/list", "", "");
        assertEquals(200, initial.status());
        assertTrue(entry(initial.text(), "parent").contains("\"children\":0"));
        upload = true;
        assertEquals(200, post("/api/upload?path=parent/new.txt", "x").status());
        Response afterUpload = request("GET", "/api/list", "", "");
        assertTrue(entry(afterUpload.text(), "parent").contains("\"children\":1"));
        Thread.sleep(20);
        Files.write(new File(root, "ftp.txt").toPath(), "x".getBytes(StandardCharsets.UTF_8));
        Response afterExternal = request("GET", "/api/list", "", "");
        assertTrue(afterExternal.text().contains("ftp.txt"));
        Thread.sleep(20);
        Files.write(new File(root, "parent/second.txt").toPath(), "x".getBytes(StandardCharsets.UTF_8));
        Response forced = request("GET", "/api/list?refresh=1", "", "");
        assertTrue(entry(forced.text(), "parent").contains("\"children\":2"));
    }
    @Test public void renameValidatesAndRenames() throws Exception {
        File folder = new File(root, "folder");
        assertTrue(folder.mkdirs());
        Files.write(new File(folder, "old.txt").toPath(), "data".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(folder, "taken.txt").toPath(), "other".getBytes(StandardCharsets.UTF_8));
        assertEquals(403, post("/api/rename", "path=" + enc("folder/old.txt") + "&name=new.txt").status());
        assertTrue(new File(folder, "old.txt").exists());
        upload = true;
        assertEquals(403, request("POST", "/api/rename", "path=" + enc("folder/old.txt") + "&name=new.txt", "").status());
        Response renamed = post("/api/rename", "path=" + enc("folder/old.txt") + "&name=" + enc("new.txt"));
        assertEquals(200, renamed.status());
        assertTrue(renamed.text().contains("\"name\":\"new.txt\""));
        assertFalse(new File(folder, "old.txt").exists());
        assertTrue(new File(folder, "new.txt").isFile());
        Response same = post("/api/rename", "path=" + enc("folder/new.txt") + "&name=" + enc("new.txt"));
        assertEquals(200, same.status());
        assertTrue(new File(folder, "new.txt").isFile());
        Response conflict = post("/api/rename", "path=" + enc("folder/new.txt") + "&name=" + enc("taken.txt"));
        assertEquals(409, conflict.status());
        assertTrue(conflict.text().contains("\"error\":\"同名项目已存在\""));
        assertTrue(conflict.text().contains("\"code\":\"conflict\""));
        assertTrue(new File(folder, "new.txt").exists());
        assertTrue(new File(folder, "taken.txt").exists());
        for (String invalid : new String[]{"", ".", "..", "a/b", "a\\b", "bad?name", "bad*name", "bad:name", "bad|name", "bad<name", "bad>name", "line\nbreak", "tab\tx", ".ftpshare-upload-x", repeat('x', 256)}) {
            assertEquals(invalid, 400, post("/api/rename", "path=" + enc("folder/new.txt") + "&name=" + enc(invalid)).status());
        }
        assertEquals(404, post("/api/rename", "path=" + enc("folder/missing.txt") + "&name=x.txt").status());
        assertEquals(400, post("/api/rename", "path=&name=x.txt").status());
        assertEquals(400, post("/api/rename", "path=" + enc("../outside") + "&name=x.txt").status());
        Response dirRename = post("/api/rename", "path=folder&name=renamed");
        assertEquals(200, dirRename.status());
        assertTrue(new File(root, "renamed/taken.txt").isFile());
    }
    @Test public void deleteRemovesRecursivelyAndRejectsRootAndPermission() throws Exception {
        assertTrue(new File(root, "trash/sub").mkdirs());
        Files.write(new File(root, "trash/sub/a.txt").toPath(), "a".getBytes(StandardCharsets.UTF_8));
        assertTrue(new File(root, "keep").mkdirs());
        Files.write(new File(root, "keep/b.txt").toPath(), "b".getBytes(StandardCharsets.UTF_8));
        assertEquals(403, post("/api/delete", "count=1&path0=trash").status());
        assertTrue(new File(root, "trash").exists());
        upload = true;
        assertEquals(400, post("/api/delete", "count=0").status());
        assertEquals(400, post("/api/delete", "count=1001").status());
        assertEquals(400, post("/api/delete", "count=1&path0=").status());
        assertEquals(400, post("/api/delete", "count=1&path0=.").status());
        assertEquals(400, post("/api/delete", "count=1&path0=" + enc("../outside")).status());
        assertTrue(new File(root, "trash").exists());
        Response deleted = post("/api/delete", "count=1&path0=trash");
        assertEquals(200, deleted.status());
        assertTrue(deleted.text().contains("\"deleted\":1"));
        assertFalse(new File(root, "trash").exists());
        assertTrue(new File(root, "keep/b.txt").isFile());
        Response partial = post("/api/delete", "count=2&path0=keep&path1=" + enc("missing.txt"));
        assertEquals(404, partial.status());
        assertTrue(partial.text().contains("\"error\""));
        assertFalse(new File(root, "keep").exists());
        Files.write(new File(root, "x.txt").toPath(), "x".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "y.txt").toPath(), "y".getBytes(StandardCharsets.UTF_8));
        Response batch = post("/api/delete", "count=2&path0=x.txt&path1=y.txt");
        assertEquals(200, batch.status());
        assertTrue(batch.text().contains("\"deleted\":2"));
        assertFalse(new File(root, "x.txt").exists());
        assertFalse(new File(root, "y.txt").exists());
    }
    @Test public void copyAndMoveHandleConflictsAndDirectories() throws Exception {
        assertTrue(new File(root, "src/folder/child").mkdirs());
        Files.write(new File(root, "src.txt").toPath(), "new".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "src/folder/inside.txt").toPath(), "inside".getBytes(StandardCharsets.UTF_8));
        assertTrue(new File(root, "sub").mkdirs());
        assertTrue(new File(root, "box").mkdirs());
        assertTrue(new File(root, "box2").mkdirs());
        assertTrue(new File(root, "other").mkdirs());
        assertEquals(403, post("/api/copy", "path=src.txt&dest=sub").status());
        assertEquals(403, post("/api/move", "path=src.txt&dest=sub").status());
        upload = true;
        Response copied = post("/api/copy", "path=src.txt&dest=sub");
        assertEquals(200, copied.status());
        assertTrue(copied.text().contains("\"path\":\"sub/src.txt\""));
        assertTrue(copied.text().contains("\"name\":\"src.txt\""));
        assertEquals("new", read(new File(root, "sub/src.txt")));
        Response conflict = post("/api/copy", "path=src.txt&dest=sub");
        assertEquals(409, conflict.status());
        assertTrue(conflict.text().contains("\"error\":\"目标位置存在同名项目\""));
        assertTrue(conflict.text().contains("\"code\":\"conflict\""));
        assertTrue(conflict.text().contains("\"name\":\"src.txt\""));
        Files.write(new File(root, "sub/src.txt").toPath(), "old".getBytes(StandardCharsets.UTF_8));
        Response skipped = post("/api/copy", "path=src.txt&dest=sub&conflict=skip");
        assertEquals(200, skipped.status());
        assertTrue(skipped.text().contains("\"skipped\":true"));
        assertEquals("old", read(new File(root, "sub/src.txt")));
        Response kept = post("/api/copy", "path=src.txt&dest=sub&conflict=keep");
        assertEquals(200, kept.status());
        assertTrue(kept.text().contains("\"name\":\"src (1).txt\""));
        assertTrue(kept.text().contains("\"path\":\"sub/src (1).txt\""));
        Files.write(new File(root, "src.txt").toPath(), "newer".getBytes(StandardCharsets.UTF_8));
        Response kept2 = post("/api/copy", "path=src.txt&dest=sub&conflict=keep");
        assertEquals(200, kept2.status());
        assertTrue(kept2.text().contains("\"name\":\"src (2).txt\""));
        Response replaced = post("/api/copy", "path=src.txt&dest=sub&conflict=replace");
        assertEquals(200, replaced.status());
        assertEquals("newer", read(new File(root, "sub/src.txt")));
        Response dirCopy = post("/api/copy", "path=" + enc("src/folder") + "&dest=other");
        assertEquals(200, dirCopy.status());
        assertTrue(new File(root, "other/folder/child").isDirectory());
        assertEquals("inside", read(new File(root, "other/folder/inside.txt")));
        Response dirKept = post("/api/copy", "path=" + enc("src/folder") + "&dest=other&conflict=keep");
        assertEquals(200, dirKept.status());
        assertTrue(dirKept.text().contains("\"name\":\"folder (1)\""));
        assertTrue(new File(root, "other/folder (1)/inside.txt").isFile());
        assertEquals(400, post("/api/copy", "path=" + enc("src/folder") + "&dest=" + enc("src/folder/child")).status());
        assertEquals(400, post("/api/copy", "path=" + enc("src/folder") + "&dest=" + enc("src/folder")).status());
        assertEquals(400, post("/api/move", "path=" + enc("src/folder") + "&dest=" + enc("src/folder/child")).status());
        assertEquals(400, post("/api/move", "path=" + enc("src/folder") + "&dest=" + enc("src/folder")).status());
        Response moved = post("/api/move", "path=src.txt&dest=box");
        assertEquals(200, moved.status());
        assertTrue(moved.text().contains("\"path\":\"box/src.txt\""));
        assertFalse(new File(root, "src.txt").exists());
        assertEquals("newer", read(new File(root, "box/src.txt")));
        Response noop = post("/api/move", "path=" + enc("box/src.txt") + "&dest=box&conflict=replace");
        assertEquals(200, noop.status());
        assertTrue(noop.text().contains("\"path\":\"box/src.txt\""));
        assertTrue(new File(root, "box/src.txt").isFile());
        Files.write(new File(root, "src.txt").toPath(), "same".getBytes(StandardCharsets.UTF_8));
        assertEquals(409, post("/api/copy", "path=src.txt&dest=").status());
        Response sameReplace = post("/api/copy", "path=src.txt&dest=&conflict=replace");
        assertEquals(200, sameReplace.status());
        assertTrue(sameReplace.text().contains("\"path\":\"src.txt\""));
        assertEquals("same", read(new File(root, "src.txt")));
        Response sameKeep = post("/api/copy", "path=src.txt&dest=&conflict=keep");
        assertEquals(200, sameKeep.status());
        assertTrue(sameKeep.text().contains("\"name\":\"src (1).txt\""));
        assertTrue(new File(root, "src (1).txt").isFile());
        Response sameDirReplace = post("/api/copy", "path=" + enc("src/folder") + "&dest=src&conflict=replace");
        assertEquals(200, sameDirReplace.status());
        assertTrue(new File(root, "src/folder/inside.txt").isFile());
        Files.write(new File(root, "box2/src.txt").toPath(), "target".getBytes(StandardCharsets.UTF_8));
        assertEquals(409, post("/api/move", "path=" + enc("box/src.txt") + "&dest=box2").status());
        Response moveSkip = post("/api/move", "path=" + enc("box/src.txt") + "&dest=box2&conflict=skip");
        assertEquals(200, moveSkip.status());
        assertTrue(moveSkip.text().contains("\"skipped\":true"));
        assertTrue(new File(root, "box/src.txt").isFile());
        Response moveReplace = post("/api/move", "path=" + enc("box/src.txt") + "&dest=box2&conflict=replace");
        assertEquals(200, moveReplace.status());
        assertFalse(new File(root, "box/src.txt").exists());
        assertEquals("newer", read(new File(root, "box2/src.txt")));
        Response moveDir = post("/api/move", "path=" + enc("src/folder") + "&dest=box");
        assertEquals(200, moveDir.status());
        assertTrue(moveDir.text().contains("\"path\":\"box/folder\""));
        assertFalse(new File(root, "src/folder").exists());
        assertTrue(new File(root, "box/folder/inside.txt").isFile());
        Response dirKeepMove = post("/api/move", "path=" + enc("box/folder") + "&dest=other&conflict=keep");
        assertEquals(200, dirKeepMove.status());
        assertTrue(dirKeepMove.text().contains("\"name\":\"folder (2)\""));
        assertTrue(new File(root, "other/folder (2)/inside.txt").isFile());
        Files.write(new File(root, "check.txt").toPath(), "check".getBytes(StandardCharsets.UTF_8));
        assertEquals(400, post("/api/copy", "path=check.txt&dest=missing").status());
        assertEquals(404, post("/api/copy", "path=missing&dest=box").status());
        assertEquals(400, post("/api/copy", "path=check.txt&dest=box&conflict=weird").status());
        assertTrue(new File(root, "check.txt").isFile());
    }
    @Test public void searchFindsCaseInsensitiveMatchesWithMetadata() throws Exception {
        Files.write(new File(root, "alpha.txt").toPath(), "a".getBytes(StandardCharsets.UTF_8));
        assertTrue(new File(root, "docs/deep").mkdirs());
        Files.write(new File(root, "docs/beta.md").toPath(), "b".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "docs/deep/ALPHA-2.txt").toPath(), "c".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, ".ftpshare-upload-alpha.tmp").toPath(), "t".getBytes(StandardCharsets.UTF_8));
        Response response = request("GET", "/api/search?q=alpha", "", "");
        assertEquals(200, response.status());
        String text = response.text();
        assertTrue(text.contains("\"query\":\"alpha\""));
        assertTrue(text.contains("\"path\":\"alpha.txt\""));
        assertTrue(text.contains("\"path\":\"docs/deep/ALPHA-2.txt\""));
        assertFalse(text.contains("ftpshare-upload"));
        String deep = entry(text, "ALPHA-2.txt");
        assertNotNull(deep);
        assertTrue(deep.contains("\"parent\":\"docs/deep\""));
        assertTrue(deep.contains("\"directory\":false"));
        assertTrue(deep.contains("\"size\":1"));
        assertTrue(deep.contains("\"children\":0"));
        assertTrue(entry(text, "alpha.txt").contains("\"parent\":\"\""));
        Response dirs = request("GET", "/api/search?q=docs", "", "");
        String dirEntry = entry(dirs.text(), "docs");
        assertNotNull(dirEntry);
        assertTrue(dirEntry.contains("\"directory\":true"));
        assertTrue(dirEntry.contains("\"children\":2"));
        assertEquals(1, countOf(request("GET", "/api/search?q=alpha&limit=1", "", "").text(), "\"directory\":"));
        assertEquals(1, countOf(request("GET", "/api/search?q=alpha&limit=0", "", "").text(), "\"directory\":"));
        assertEquals(400, request("GET", "/api/search", "", "").status());
        assertEquals(400, request("GET", "/api/search?q=", "", "").status());
        anonymous = false;
        assertEquals(401, request("GET", "/api/search?q=alpha", "", "").status());
    }
    @Test public void locationsAddRenameRemoveAndScope() throws Exception {
        assertTrue(new File(root, "docs/sub").mkdirs());
        Files.write(new File(root, "docs/note.txt").toPath(), "n".getBytes(StandardCharsets.UTF_8));
        Response empty = request("GET", "/api/locations", "", "");
        assertEquals(200, empty.status());
        assertEquals("{\"locations\":[]}", empty.text());
        assertEquals(403, post("/api/locations", "action=add&path=docs").status());
        upload = true;
        assertEquals(400, post("/api/locations", "action=add&path=").status());
        assertEquals(400, post("/api/locations", "action=add&path=" + enc("../outside")).status());
        assertEquals(400, post("/api/locations", "action=add&path=.").status());
        assertEquals(404, post("/api/locations", "action=add&path=" + enc("docs/note.txt")).status());
        Response added = post("/api/locations", "action=add&path=docs");
        assertEquals(200, added.status());
        assertTrue(added.text().contains("{\"path\":\"docs\",\"remarkName\":\"\"}"));
        Response slash = post("/api/locations", "action=add&path=" + enc("docs/"));
        assertEquals(200, slash.status());
        assertEquals(1, countOf(slash.text(), "\"path\":"));
        assertTrue(slash.text().contains("\"path\":\"docs\""));
        Response duplicate = post("/api/locations", "action=add&path=docs");
        assertEquals(200, duplicate.status());
        assertEquals(1, countOf(duplicate.text(), "\"path\":"));
        Response renamed = post("/api/locations", "action=rename&path=docs&remarkName=" + enc("  重要资料  "));
        assertEquals(200, renamed.status());
        assertTrue(renamed.text().contains("\"remarkName\":\"重要资料\""));
        assertEquals(400, post("/api/locations", "action=rename&path=docs&remarkName=" + enc(repeat('x', 81))).status());
        assertEquals(404, post("/api/locations", "action=rename&path=missing&remarkName=x").status());
        Response listed = request("GET", "/api/locations", "", "");
        assertTrue(listed.text().contains("\"path\":\"docs\""));
        assertTrue(listed.text().contains("\"remarkName\":\"重要资料\""));
        userRoot = temporary.newFolder("aliceLocations");
        assertTrue(new File(userRoot, "private").mkdirs());
        Response login = post("/api/login", loginForm("alice", "secret"));
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        assertEquals("{\"locations\":[]}", request("GET", "/api/locations", "", "Cookie: " + cookie + "\r\n").text());
        assertEquals(200, request("POST", "/api/locations", "action=add&path=private", "X-FTPShare: 1\r\nCookie: " + cookie + "\r\n").status());
        assertTrue(request("GET", "/api/locations", "", "Cookie: " + cookie + "\r\n").text().contains("\"path\":\"private\""));
        assertFalse(request("GET", "/api/locations", "", "").text().contains("private"));
        Response removed = post("/api/locations", "action=remove&path=docs");
        assertEquals(200, removed.status());
        assertEquals("{\"locations\":[]}", removed.text());
        assertEquals(200, post("/api/locations", "action=remove&path=docs").status());
        assertEquals(400, post("/api/locations", "action=unknown&path=docs").status());
    }
    @Test public void removedSpeedtestEndpointReturnsNotFound() throws Exception {
        assertEquals(404, request("GET", "/api/speedtest?bytes=65536", "", "").status());
        upload = true;
        assertEquals(404, post("/api/speedtest", "abc").status());
    }
    @Test public void fileEndpointServesInlineTypesSafely() throws Exception {
        Files.write(new File(root, "note.txt").toPath(), "hello".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "page.html").toPath(), "<script>alert(1)</script>".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "doc.pdf").toPath(), "%PDF".getBytes(StandardCharsets.UTF_8));
        Files.write(new File(root, "clip.mp4").toPath(), new byte[]{1, 2});
        Files.write(new File(root, "song.mp3").toPath(), new byte[]{3, 4});
        Files.write(new File(root, "blob.bin").toPath(), new byte[]{5});
        Files.write(new File(root, "空 格.txt").toPath(), "u".getBytes(StandardCharsets.UTF_8));
        assertTrue(new File(root, "folder").mkdirs());
        Response text = request("GET", "/api/file?path=note.txt", "", "");
        assertEquals(200, text.status());
        assertEquals("hello", text.text());
        assertTrue(text.header.contains("Content-Type: text/plain; charset=utf-8"));
        assertTrue(text.header.contains("Content-Disposition: inline; filename*=UTF-8''note.txt"));
        assertTrue(text.header.contains("Content-Length: 5"));
        assertTrue(text.header.contains("X-Content-Type-Options: nosniff"));
        assertTrue(text.header.contains("Content-Security-Policy: default-src 'self'"));
        Response html = request("GET", "/api/file?path=page.html", "", "");
        assertEquals(200, html.status());
        assertTrue(html.header.contains("Content-Type: text/plain; charset=utf-8"));
        assertFalse(html.header.contains("text/html"));
        assertEquals("<script>alert(1)</script>", html.text());
        assertTrue(request("GET", "/api/file?path=doc.pdf", "", "").header.contains("Content-Type: application/pdf"));
        assertTrue(request("GET", "/api/file?path=clip.mp4", "", "").header.contains("Content-Type: video/mp4"));
        assertTrue(request("GET", "/api/file?path=song.mp3", "", "").header.contains("Content-Type: audio/mpeg"));
        Response unknown = request("GET", "/api/file?path=blob.bin", "", "");
        assertEquals(200, unknown.status());
        assertTrue(unknown.header.contains("Content-Type: application/octet-stream"));
        assertTrue(unknown.header.contains("Content-Disposition: attachment; filename*=UTF-8''blob.bin"));
        Response unicode = request("GET", "/api/file?path=" + enc("空 格.txt"), "", "");
        assertEquals(200, unicode.status());
        assertTrue(unicode.header.contains("Content-Disposition: inline; filename*=UTF-8''%E7%A9%BA%20%E6%A0%BC.txt"));
        assertEquals(404, request("GET", "/api/file?path=folder", "", "").status());
        assertEquals(404, request("GET", "/api/file?path=missing.txt", "", "").status());
        assertEquals(400, request("GET", "/api/file?path=" + enc("../private.txt"), "", "").status());
        anonymous = false;
        assertEquals(401, request("GET", "/api/file?path=note.txt", "", "").status());
    }
    @Test public void thumbnailValidatesPathTypeAndAuth() throws Exception {
        Files.write(new File(root, "broken.png").toPath(), new byte[]{1, 2, 3});
        Files.write(new File(root, "clip.mp4").toPath(), new byte[]{1, 2, 3});
        Files.write(new File(root, "note.txt").toPath(), "x".getBytes(StandardCharsets.UTF_8));
        assertTrue(new File(root, "folder").mkdirs());
        assertEquals(404, request("GET", "/api/thumbnail?path=missing.png", "", "").status());
        assertEquals(404, request("GET", "/api/thumbnail?path=folder", "", "").status());
        assertEquals(415, request("GET", "/api/thumbnail?path=note.txt", "", "").status());
        assertEquals(400, request("GET", "/api/thumbnail?path=" + enc("../outside.png"), "", "").status());
        Response image = request("GET", "/api/thumbnail?path=broken.png&size=64", "", "");
        assertTrue("status " + image.status(), image.status() == 415 || image.status() == 500);
        assertTrue(image.header.contains("Content-Type: application/json"));
        assertTrue(image.text().contains("\"error\""));
        Response video = request("GET", "/api/thumbnail?path=clip.mp4&size=99999", "", "");
        assertTrue("status " + video.status(), video.status() == 415 || video.status() == 500);
        anonymous = false;
        assertEquals(401, request("GET", "/api/thumbnail?path=broken.png", "", "").status());
    }
    @Test public void staticAssetsServeFaviconWithoutAuth() throws Exception {
        anonymous = false;
        Response index = request("GET", "/", "", "");
        assertEquals(200, index.status());
        assertTrue(index.header.contains("Content-Type: text/html; charset=utf-8"));
        Response favicon = request("GET", "/favicon.ico", "", "");
        assertEquals(200, favicon.status());
        assertTrue(favicon.header.contains("Content-Type: image/x-icon"));
        assertEquals(4, favicon.body.length);
    }
    @Test public void webSettingsAreValidatedAndIsolatedPerUser() throws Exception {
        Response initial = request("GET", "/api/list", "", "");
        assertTrue(initial.text().contains("\"webSettings\":{\"folderSorts\":[]}"));
        assertTrue(initial.text().contains("\"documentPreviewEnabled\":true"));
        Response saved = post("/api/settings", "key=theme&value=dark");
        assertEquals(200, saved.status());
        assertTrue(saved.text().contains("\"theme\":\"dark\""));
        assertEquals(200, post("/api/settings", "key=accentColor&value=purple").status());
        assertEquals(200, post("/api/settings", "key=language&value=en").status());
        assertEquals(200, post("/api/settings", "key=previewMode&value=current").status());
        assertEquals(200, post("/api/settings", "key=view&value=grid").status());
        assertEquals(200, post("/api/settings", "key=columns&value=" + enc("{\"name\":420,\"size\":210,\"type\":180,\"modified\":230}")).status());
        assertEquals(200, post("/api/settings", "key=folderSort&path=&sort=name&direction=asc").status());
        assertEquals(200, post("/api/settings", "key=folderSort&path=" + enc("相册/2026") + "&sort=size&direction=desc").status());
        Response guest = request("GET", "/api/settings", "", "");
        assertTrue(guest.text().contains("\"accentColor\":\"purple\""));
        assertTrue(guest.text().contains("\"path\":\"相册/2026\",\"sort\":\"size\",\"direction\":\"desc\""));
        anonymous = false;
        assertEquals(401, request("GET", "/api/settings", "", "").status());
        Response login = post("/api/login", loginForm("alice", "secret"));
        String cookie = login.header.split("Set-Cookie: ")[1].split(";")[0];
        Response alice = request("GET", "/api/settings", "", "Cookie: " + cookie + "\r\n");
        assertEquals(200, alice.status());
        assertFalse(alice.text().contains("purple"));
        assertTrue(alice.text().contains("\"folderSorts\":[]"));
        assertEquals(200, request("POST", "/api/settings", "key=theme&value=light", "X-FTPShare: 1\r\nCookie: " + cookie + "\r\n").status());
        assertTrue(request("GET", "/api/settings", "", "Cookie: " + cookie + "\r\n").text().contains("\"theme\":\"light\""));
        assertEquals("dark", webSettingsStore.get("guest").contains("\"theme\":\"dark\"") ? "dark" : "missing");
        String authenticated = "X-FTPShare: 1\r\nCookie: " + cookie + "\r\n";
        assertEquals(400, request("POST", "/api/settings", "key=unknown&value=1", authenticated).status());
        assertEquals(400, request("POST", "/api/settings", "key=theme&value=sepia", authenticated).status());
        assertEquals(400, request("POST", "/api/settings", "key=folderSort&path=a&sort=random&direction=asc", authenticated).status());
        assertEquals(413, request("POST", "/api/settings", "key=columns&value=" + repeat('x', 17000), authenticated).status());
        documentPreview = false;
        Response disabled = request("GET", "/api/settings", "", "Cookie: " + cookie + "\r\n");
        assertEquals(200, disabled.status());
        Response list = request("GET", "/api/list", "", "Cookie: " + cookie + "\r\n");
        assertTrue(list.text().contains("\"documentPreview\":false"));
        assertTrue(list.text().contains("\"documentPreviewEnabled\":false"));
    }
}
