package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.ftpclient.FtpConnection;
import com.github.ghmxr.ftpshare.ftpclient.ServerEncoding;
import com.github.ghmxr.ftpshare.ftpclient.TransferIdleTimeout;
import org.apache.commons.net.ftp.FTPClient;
import org.apache.commons.net.ftp.FTPFile;
import org.apache.ftpserver.FtpServer;
import org.apache.ftpserver.FtpServerFactory;
import org.apache.ftpserver.command.impl.listing.VisibleFileFilter;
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
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;
import static org.junit.Assert.*;

/** Real loopback FTP traffic through the patched server and upgraded network libraries. */
public class FtpServerIntegrationTest {
    @Rule public TemporaryFolder temporary = new TemporaryFolder();

    @Test public void utf8UploadDownloadAndHiddenFiles() throws Exception { roundTrip("UTF-8"); }
    @Test public void gbkUploadDownloadAndHiddenFiles() throws Exception { roundTrip("GBK"); }

    private void roundTrip(String encoding) throws Exception {
        ServerEncoding.set(encoding);
        VisibleFileFilter.setShowHiddenFiles(false);
        File root = temporary.newFolder();
        File hidden = new File(root, ".hidden");
        Files.write(hidden.toPath(), new byte[]{1});
        // Android/Linux treat dot files as hidden; Windows requires its hidden attribute.
        if (!hidden.isHidden()) Files.setAttribute(hidden.toPath(), "dos:hidden", true);
        int port;
        try (ServerSocket reservation = new ServerSocket(0, 1, InetAddress.getLoopbackAddress())) {
            port = reservation.getLocalPort();
        }
        FtpServerFactory factory = new FtpServerFactory();
        AtomicLong now = new AtomicLong();
        TransferIdleTimeout idleTimeout = new TransferIdleTimeout(now::get);
        factory.setFtplets(new HashMap<>(Collections.singletonMap("idleTimeout", idleTimeout)));
        ListenerFactory listener = new ListenerFactory();
        listener.setServerAddress("127.0.0.1");
        listener.setPort(port);
        factory.addListener("default", listener.createListener());
        PropertiesUserManagerFactory users = new PropertiesUserManagerFactory();
        users.setFile(temporary.newFile());
        factory.setUserManager(users.createUserManager());
        BaseUser user = new BaseUser();
        user.setName("test");
        user.setPassword("test");
        user.setHomeDirectory(root.getAbsolutePath());
        user.setAuthorities(Collections.singletonList(new WritePermission()));
        factory.getUserManager().save(user);
        FtpServer server = factory.createServer();
        FTPClient client = new FTPClient();
        try {
            server.start();
            assertTrue(FtpConnection.connect(client, "127.0.0.1", port, "test", "test", encoding, true, 5));
            assertTrue(client.setFileType(FTPClient.BINARY_FILE_TYPE));
            now.set(TimeUnit.SECONDS.toNanos(590));
            assertTrue(client.sendNoOp());
            assertEquals(10, idleTimeout.remainingSeconds(600));
            byte[] payload = new byte[32771];
            new Random(16).nextBytes(payload);
            assertTrue(client.storeFile("传输测试.bin", new ByteArrayInputStream(payload)));
            assertEquals(600, idleTimeout.remainingSeconds(600));
            now.addAndGet(TimeUnit.SECONDS.toNanos(590));
            ByteArrayOutputStream downloaded = new ByteArrayOutputStream();
            assertTrue(client.retrieveFile("传输测试.bin", downloaded));
            assertEquals(600, idleTimeout.remainingSeconds(600));
            now.addAndGet(TimeUnit.SECONDS.toNanos(590));
            assertArrayEquals(payload, downloaded.toByteArray());
            assertTrue(names(client.listFiles()).contains("传输测试.bin"));
            assertEquals(600, idleTimeout.remainingSeconds(600));
            assertFalse(names(client.listFiles("-a")).contains(".hidden"));
            VisibleFileFilter.setShowHiddenFiles(true);
            assertTrue(names(client.listFiles()).contains(".hidden"));
            assertTrue(client.rename("传输测试.bin", "重命名.bin"));
            assertTrue(client.deleteFile("重命名.bin"));
            // The timeout must reset on each chunk, before a long upload completes.
            try (OutputStream upload = client.storeFileStream("stream.bin")) {
                assertNotNull(upload);
                for (int chunk = 0; chunk < 3; chunk++) {
                    now.addAndGet(TimeUnit.SECONDS.toNanos(599));
                    upload.write(payload, 0, 8192);
                    upload.flush();
                    long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(5);
                    while (idleTimeout.remainingSeconds(600) != 600 && System.nanoTime() < deadline) {
                        Thread.sleep(10);
                    }
                    assertEquals("Data must reset the timeout while the upload is open",
                            600, idleTimeout.remainingSeconds(600));
                }
            }
            assertTrue(client.completePendingCommand());
        } finally {
            if (client.isConnected()) client.disconnect();
            server.stop();
            VisibleFileFilter.setShowHiddenFiles(false);
            ServerEncoding.set("UTF-8");
        }
    }

    private Set<String> names(FTPFile[] files) {
        Set<String> result = new HashSet<>();
        for (FTPFile file : files) result.add(file.getName());
        return result;
    }
}
