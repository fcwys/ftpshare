package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.ftpclient.FtpConnection;
import com.github.ghmxr.ftpshare.ftpclient.ServerEncoding;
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
            byte[] payload = new byte[32771];
            new Random(16).nextBytes(payload);
            assertTrue(client.storeFile("传输测试.bin", new ByteArrayInputStream(payload)));
            ByteArrayOutputStream downloaded = new ByteArrayOutputStream();
            assertTrue(client.retrieveFile("传输测试.bin", downloaded));
            assertArrayEquals(payload, downloaded.toByteArray());
            assertTrue(names(client.listFiles()).contains("传输测试.bin"));
            assertFalse(names(client.listFiles("-a")).contains(".hidden"));
            VisibleFileFilter.setShowHiddenFiles(true);
            assertTrue(names(client.listFiles()).contains(".hidden"));
            assertTrue(client.rename("传输测试.bin", "重命名.bin"));
            assertTrue(client.deleteFile("重命名.bin"));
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
