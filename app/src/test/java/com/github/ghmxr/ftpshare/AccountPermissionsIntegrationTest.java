package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.data.AccountPermissions;
import com.github.ghmxr.ftpshare.ftpclient.AccountPermissionFtplet;
import org.apache.commons.net.ftp.FTPClient;
import org.apache.ftpserver.ConnectionConfigFactory;
import org.apache.ftpserver.FtpServer;
import org.apache.ftpserver.FtpServerFactory;
import org.apache.ftpserver.listener.ListenerFactory;
import org.apache.ftpserver.usermanager.PropertiesUserManagerFactory;
import org.apache.ftpserver.usermanager.impl.BaseUser;
import org.apache.ftpserver.usermanager.impl.WritePermission;
import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;
import java.io.*;
import java.net.*;
import java.nio.file.Files;
import java.util.*;
import static org.junit.Assert.*;

public class AccountPermissionsIntegrationTest {
    @Rule public TemporaryFolder temporary = new TemporaryFolder();

    @Test public void downloadOnly() throws Exception { checkOperations(AccountPermissions.DOWNLOAD); }
    @Test public void uploadOnly() throws Exception { checkOperations(AccountPermissions.UPLOAD); }
    @Test public void deleteOnly() throws Exception { checkOperations(AccountPermissions.DELETE); }
    @Test public void renameOnly() throws Exception { checkOperations(AccountPermissions.RENAME); }
    @Test public void createDirectoryOnly() throws Exception { checkOperations(AccountPermissions.CREATE_DIRECTORY); }
    @Test public void noPermissions() throws Exception { checkOperations(0); }
    @Test public void allPermissions() throws Exception { checkOperations(AccountPermissions.ALL); }

    private void checkOperations(int mask) throws Exception {
        File root = temporary.newFolder();
        byte[] original = {1, 2, 3};
        Files.write(new File(root, "read.txt").toPath(), original);
        Files.write(new File(root, "delete.txt").toPath(), original);
        Files.write(new File(root, "rename.txt").toPath(), original);
        assertTrue(new File(root, "remove-dir").mkdir());
        AccountPermissions policy = advanced(mask);
        try (Server server = new Server(root, Collections.singletonMap("user", policy), false)) {
            FTPClient client = server.login("user", "secret");
            try {
                assertEquals(3, client.listFiles("*.txt").length);
                ByteArrayOutputStream downloaded = new ByteArrayOutputStream();
                assertEquals((mask & 1) != 0, client.retrieveFile("read.txt", downloaded));
                assertArrayEquals((mask & 1) != 0 ? original : new byte[0], downloaded.toByteArray());
                assertEquals((mask & 2) != 0, client.storeFile("upload.txt", new ByteArrayInputStream(original)));
                assertEquals((mask & 2) != 0, new File(root, "upload.txt").exists());
                // Clients preserving timestamps send MFMT after STOR and treat a refusal as a failed upload.
                long previousModified = new File(root, "read.txt").lastModified();
                assertEquals((mask & AccountPermissions.UPLOAD) != 0 ? 213 : 550,
                        client.sendCommand("MFMT", "20260101000000 read.txt"));
                assertEquals((mask & AccountPermissions.UPLOAD) != 0
                                ? java.time.Instant.parse("2026-01-01T00:00:00Z").toEpochMilli() : previousModified,
                        new File(root, "read.txt").lastModified());
                if ((mask & AccountPermissions.UPLOAD) != 0) {
                    assertTrue(client.setModificationTime("upload.txt", "20260101000000"));
                    assertArrayEquals(original, Files.readAllBytes(new File(root, "upload.txt").toPath()));
                }
                assertEquals((mask & 2) != 0, client.appendFile("append.txt", new ByteArrayInputStream(original)));
                assertEquals((mask & 2) != 0, client.storeUniqueFile(new ByteArrayInputStream(original)));
                assertEquals((mask & 4) != 0, client.deleteFile("delete.txt"));
                assertEquals((mask & 4) == 0, new File(root, "delete.txt").exists());
                assertEquals((mask & 4) != 0, client.removeDirectory("remove-dir"));
                assertEquals((mask & 8) != 0, client.rename("rename.txt", "renamed.txt"));
                assertEquals((mask & 8) != 0, new File(root, "renamed.txt").exists());
                assertEquals((mask & 16) != 0, client.makeDirectory("new-dir"));
                assertEquals((mask & 16) != 0, new File(root, "new-dir").exists());
                assertEquals(550, client.sendCommand("SITE", "CHMOD 777 read.txt"));
                assertEquals(550, client.sendCommand("MFF", "Modify=20260101000000; read.txt"));
                if ((mask & 8) == 0) assertEquals(550, client.sendCommand("RNTO", "unexpected.txt"));
                if ((mask & 16) == 0) assertEquals(550, client.sendCommand("XMKD", "unexpected-dir"));
                if ((mask & 4) == 0) assertEquals(550, client.sendCommand("XRMD", "remove-dir"));
            } finally { client.disconnect(); }
        }
    }

    @Test public void namedAndAnonymousUsersCoexistWithSeparatePermissions() throws Exception {
        File root = temporary.newFolder();
        Files.write(new File(root, "read.txt").toPath(), new byte[]{7});
        Map<String, AccountPermissions> users = new HashMap<>();
        users.put("user", advanced(AccountPermissions.ALL));
        users.put("anonymous", advanced(AccountPermissions.DOWNLOAD));
        try (Server server = new Server(root, users, true)) {
            FTPClient named = server.login("user", "secret");
            FTPClient anonymous = server.login("anonymous", "guest@example.test");
            try {
                assertFalse(anonymous.makeDirectory("denied"));
                assertTrue(named.makeDirectory("allowed"));
                assertTrue(anonymous.retrieveFile("read.txt", new ByteArrayOutputStream()));
                assertFalse(anonymous.deleteFile("read.txt"));
                assertTrue(named.deleteFile("read.txt"));
            } finally { named.disconnect(); anonymous.disconnect(); }
        }
    }

    @Test public void anonymousIsRejectedWhenNotConfigured() throws Exception {
        try (Server server = new Server(temporary.newFolder(),
                Collections.singletonMap("user", advanced(AccountPermissions.ALL)), false)) {
            FTPClient client = new FTPClient();
            try {
                client.connect("127.0.0.1", server.port);
                try {
                    assertFalse(client.login("anonymous", "anything"));
                } catch (org.apache.commons.net.ftp.FTPConnectionClosedException expected) {
                    assertEquals(421, client.getReplyCode());
                }
                client.disconnect();
                client.connect("127.0.0.1", server.port);
                assertFalse(client.login("user", "wrong"));
            } finally { if (client.isConnected()) client.disconnect(); }
        }
    }

    @Test public void simplePermissionsRetainLegacyMeaningAndAdvancedSettings() {
        AccountPermissions policy = new AccountPermissions();
        assertEquals(AccountPermissions.DOWNLOAD, policy.effectiveMask());
        policy.writable = true;
        assertEquals(AccountPermissions.ALL, policy.effectiveMask());
        policy.permissionMask = AccountPermissions.UPLOAD;
        policy.advancedPermissions = true;
        assertEquals(AccountPermissions.UPLOAD, policy.effectiveMask());
        policy.advancedPermissions = false;
        assertEquals(AccountPermissions.ALL, policy.effectiveMask());
        policy.advancedPermissions = true;
        assertEquals(AccountPermissions.UPLOAD, policy.effectiveMask());
    }

    private static AccountPermissions advanced(int mask) {
        AccountPermissions result = new AccountPermissions();
        result.advancedPermissions = true;
        result.permissionMask = mask;
        return result;
    }

    private final class Server implements AutoCloseable {
        final int port;
        final FtpServer server;
        Server(File root, Map<String, AccountPermissions> accounts, boolean anonymous) throws Exception {
            try (ServerSocket socket = new ServerSocket(0, 1, InetAddress.getLoopbackAddress())) {
                port = socket.getLocalPort();
            }
            FtpServerFactory factory = new FtpServerFactory();
            ListenerFactory listener = new ListenerFactory();
            listener.setServerAddress("127.0.0.1");
            listener.setPort(port);
            factory.addListener("default", listener.createListener());
            PropertiesUserManagerFactory manager = new PropertiesUserManagerFactory();
            manager.setFile(temporary.newFile());
            factory.setUserManager(manager.createUserManager());
            for (Map.Entry<String, AccountPermissions> account : accounts.entrySet()) {
                BaseUser user = new BaseUser();
                user.setName(account.getKey());
                user.setPassword("anonymous".equals(account.getKey()) ? "" : "secret");
                user.setHomeDirectory(root.getAbsolutePath());
                if (account.getValue().hasWritePermission())
                    user.setAuthorities(Collections.singletonList(new WritePermission()));
                factory.getUserManager().save(user);
            }
            ConnectionConfigFactory config = new ConnectionConfigFactory();
            config.setAnonymousLoginEnabled(anonymous);
            config.setLoginFailureDelay(0);
            factory.setConnectionConfig(config.createConnectionConfig());
            Map<String, org.apache.ftpserver.ftplet.Ftplet> ftplets = new HashMap<>();
            ftplets.put("permissions", new AccountPermissionFtplet(accounts));
            factory.setFtplets(ftplets);
            server = factory.createServer();
            server.start();
        }
        FTPClient login(String name, String password) throws Exception {
            FTPClient client = new FTPClient();
            client.setDefaultTimeout(5000);
            client.setDataTimeout(java.time.Duration.ofSeconds(5));
            client.connect("127.0.0.1", port);
            assertTrue(client.login(name, password));
            client.enterLocalPassiveMode();
            assertTrue(client.setFileType(FTPClient.BINARY_FILE_TYPE));
            return client;
        }
        @Override public void close() { server.stop(); }
    }
}
