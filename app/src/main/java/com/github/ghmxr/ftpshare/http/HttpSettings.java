package com.github.ghmxr.ftpshare.http;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Environment;
import android.util.Base64;
import com.github.ghmxr.ftpshare.data.AccountPermissions;
import org.json.*;
import java.io.*;
import java.security.*;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;

/** HTTP settings and accounts deliberately use a separate preference file from FTP. */
public final class HttpSettings implements HttpFileServer.Config {
    public static final long DEFAULT_UPLOAD_LIMIT_BYTES = 10_000_000_000L;
    public final SharedPreferences prefs;
    private final Context context;
    public HttpSettings(Context context) {
        this.context = context.getApplicationContext();
        prefs = context.getSharedPreferences("http_service", Context.MODE_PRIVATE);
    }
    public int port() { return prefs.getInt("port", 8080); }
    public boolean https() { return prefs.getBoolean("https", false); }
    public String scheme() { return https() ? "https" : "http"; }
    @Override public boolean thumbnailsEnabled() { return prefs.getBoolean("thumbnails", true); }
    @Override public boolean documentPreviewEnabled() { return prefs.getBoolean("document_preview", true); }
    @Override public long maxUploadBytes() {
        if (prefs.contains("upload_limit_bytes")) return prefs.getLong("upload_limit_bytes", DEFAULT_UPLOAD_LIMIT_BYTES);
        // Preserve explicitly saved limits from the previous MiB setting.
        if (prefs.contains("upload_limit_mib")) return prefs.getLong("upload_limit_mib", 0) * 1024L * 1024;
        return DEFAULT_UPLOAD_LIMIT_BYTES;
    }
    /** An empty input restores the default 10GB limit; otherwise the value is in GB with at most 3 decimals. */
    public static long parseUploadLimitBytes(String input) {
        String text = input == null ? "" : input.trim();
        if (text.isEmpty()) return DEFAULT_UPLOAD_LIMIT_BYTES;
        java.math.BigDecimal value = new java.math.BigDecimal(text);
        if (value.signum() < 0 || value.scale() > 3) throw new IllegalArgumentException();
        return value.movePointRight(9).longValueExact();
    }
    public javax.net.ssl.SSLContext tlsContext() throws Exception {
        if (!https()) return null;
        String certificate = prefs.getString("tls_certificate", ""), key = prefs.getString("tls_key", "");
        if (!certificate.isEmpty() && !key.isEmpty()) return HttpTls.fromPem(certificate, key);
        KeyStore store = KeyStore.getInstance("AndroidKeyStore"); store.load(null);
        // Each HTTPS service start gets a fresh identity instead of reusing an old certificate.
        String alias = "ftpshare-http-tls-v2";
        if (store.containsAlias(alias)) store.deleteEntry(alias);
        java.util.Calendar until = java.util.Calendar.getInstance();
        java.util.Date issued = until.getTime();
        until.add(java.util.Calendar.YEAR, 1);
        KeyPairGenerator generator = KeyPairGenerator.getInstance("RSA", "AndroidKeyStore");
        generator.initialize(new android.security.keystore.KeyGenParameterSpec.Builder(alias,
                    android.security.keystore.KeyProperties.PURPOSE_SIGN | android.security.keystore.KeyProperties.PURPOSE_VERIFY
                            | android.security.keystore.KeyProperties.PURPOSE_DECRYPT)
                    .setKeySize(2048).setDigests(android.security.keystore.KeyProperties.DIGEST_NONE,
                            android.security.keystore.KeyProperties.DIGEST_SHA256,
                            android.security.keystore.KeyProperties.DIGEST_SHA384,
                            android.security.keystore.KeyProperties.DIGEST_SHA512)
                    .setSignaturePaddings(android.security.keystore.KeyProperties.SIGNATURE_PADDING_RSA_PKCS1, android.security.keystore.KeyProperties.SIGNATURE_PADDING_RSA_PSS)
                    .setEncryptionPaddings(android.security.keystore.KeyProperties.ENCRYPTION_PADDING_NONE, android.security.keystore.KeyProperties.ENCRYPTION_PADDING_RSA_PKCS1)
                    .setCertificateSubject(new javax.security.auth.x500.X500Principal("CN=FTPShare"))
                    .setCertificateSerialNumber(new java.math.BigInteger(159, new SecureRandom()).add(java.math.BigInteger.ONE))
                    .setCertificateNotBefore(issued)
                    .setCertificateNotAfter(until.getTime()).build());
        generator.generateKeyPair();
        return HttpTls.context((PrivateKey) store.getKey(alias, null), new java.security.cert.X509Certificate[]{(java.security.cert.X509Certificate) store.getCertificate(alias)});
    }
    public String root() { return prefs.getString("root", Environment.getExternalStorageDirectory().getAbsolutePath()); }
    @Override public String networks() { return prefs.getString("networks", ""); }
    @Override public boolean zipEnabled() { return prefs.getBoolean("zip", true); }
    @Override public String defaultView() { return prefs.getString("view", "list"); }
    @Override public String locations(String scope) { return prefs.getString("locations:" + scope, "[]"); }
    @Override public void saveLocations(String scope, String json) { prefs.edit().putString("locations:" + scope, json).apply(); }
    @Override public String webSettings(String user) {
        return user == null ? "{}" : prefs.getString("web_settings:" + user, "{}");
    }
    @Override public void saveWebSettings(String user, String json) {
        if (user != null) prefs.edit().putString("web_settings:" + user, WebPreferences.parse(json).toJson()).apply();
    }
    public void removeWebSettings(String user) {
        if (user != null) prefs.edit().remove("web_settings:" + user).apply();
    }
    public void renameWebSettings(String previousName, String nextName) {
        if (previousName == null || nextName == null || previousName.equals(nextName)) return;
        String saved = prefs.getString("web_settings:" + previousName, null);
        if (saved == null) return;
        prefs.edit().remove("web_settings:" + previousName).putString("web_settings:" + nextName, saved).apply();
    }
    public static String webSettingsUser(JSONObject account) {
        return isAnonymousUser(account) ? "匿名用户" : account == null ? null : account.optString("name");
    }
    // Keep the existing preference as the mode; login-mode anonymous users live in users.
    public boolean isAnonymousMode() { return prefs.getBoolean("anonymous", true); }
    public static boolean isAnonymousUser(JSONObject user) { return user != null && user.optBoolean("anonymous", false); }
    public static AccountPermissions permissions(JSONObject user) {
        AccountPermissions permissions = new AccountPermissions();
        if (user != null) {
            permissions.writable = user.optBoolean("upload");
            permissions.advancedPermissions = user.optBoolean("advancedPermissions");
            permissions.permissionMask = user.optInt("permissionMask", -1);
        }
        return permissions;
    }
    public AccountPermissions anonymousPermissions() {
        AccountPermissions permissions = new AccountPermissions();
        permissions.writable = prefs.getBoolean("anonymous_upload", false);
        permissions.advancedPermissions = prefs.getBoolean("anonymous_advanced_permissions", false);
        permissions.permissionMask = prefs.getInt("anonymous_permission_mask", -1);
        return permissions;
    }
    public static JSONObject putPermissions(JSONObject user, AccountPermissions permissions) throws JSONException {
        return user.put("upload", permissions.writable).put("advancedPermissions", permissions.advancedPermissions)
                .put("permissionMask", permissions.permissionMask);
    }
    public static JSONObject anonymousUser(String root, boolean upload) throws JSONException {
        return new JSONObject().put("anonymous", true).put("name", "anonymous").put("root", root).put("upload", upload);
    }
    public boolean hasAnonymousUser() {
        JSONArray users = users();
        for (int i = 0; i < users.length(); i++) if (isAnonymousUser(users.optJSONObject(i))) return true;
        return false;
    }
    @Override public HttpFileServer.User anonymous() {
        if (isAnonymousMode()) return new HttpFileServer.User("匿名用户", new File(root()), anonymousPermissions().effectiveMask());
        JSONArray users = users();
        for (int i = 0; i < users.length(); i++) {
            JSONObject user = users.optJSONObject(i);
            if (isAnonymousUser(user)) return new HttpFileServer.User("匿名用户", new File(user.optString("root")), permissions(user).effectiveMask());
        }
        return null;
    }
    public JSONArray users() {
        try { return new JSONArray(prefs.getString("users", "[]")); }
        catch (JSONException e) { return new JSONArray(); }
    }
    @Override public HttpFileServer.User login(String name, String password) {
        if (isAnonymousMode()) return null;
        JSONArray users = users();
        for (int i = 0; i < users.length(); i++) {
            JSONObject user = users.optJSONObject(i);
            if (user != null && !isAnonymousUser(user) && name.equals(user.optString("name"))) {
                try {
                    byte[] actual = derive(password, Base64.decode(user.getString("salt"), Base64.NO_WRAP));
                    byte[] expected = Base64.decode(user.getString("hash"), Base64.NO_WRAP);
                    if (MessageDigest.isEqual(actual, expected)) return new HttpFileServer.User(name, new File(user.getString("root")), permissions(user).effectiveMask());
                } catch (Exception ignored) { }
                return null;
            }
        }
        return null;
    }
    public static JSONObject user(String name, String password, String root, boolean upload, boolean enabled, JSONObject previous) throws Exception {
        JSONObject user = new JSONObject();
        user.put("name", name).put("root", root).put("upload", upload).put("enabled", enabled);
        if (password.isEmpty() && previous != null) {
            user.put("salt", previous.getString("salt")).put("hash", previous.getString("hash"));
        } else {
            byte[] salt = new byte[16]; new SecureRandom().nextBytes(salt);
            user.put("salt", Base64.encodeToString(salt, Base64.NO_WRAP));
            user.put("hash", Base64.encodeToString(derive(password, salt), Base64.NO_WRAP));
        }
        return user;
    }
    private static byte[] derive(String password, byte[] salt) throws Exception {
        PBEKeySpec spec = new PBEKeySpec(password.toCharArray(), salt, 120_000, 256);
        try { return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA1").generateSecret(spec).getEncoded(); }
        finally { spec.clearPassword(); }
    }
    @Override public InputStream asset(String name) throws IOException { return context.getAssets().open("http/" + name); }
}
