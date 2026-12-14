package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.ftpclient.FtpConnection;
import org.apache.commons.net.ftp.FTPClient;
import org.junit.Test;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.*;
import static org.junit.Assert.*;

public class FtpConnectionTest {
    @Test public void passiveModeSurvivesConnectionSetup() throws Exception {
        try (Peer peer = new Peer("220 Ready", true)) {
            FTPClient client = new FTPClient();
            try {
                assertTrue(connect(client, peer, true));
                assertEquals(FTPClient.PASSIVE_LOCAL_DATA_CONNECTION_MODE, client.getDataConnectionMode());
            } finally { client.disconnect(); }
        }
    }

    @Test public void activeModeRemainsSelectable() throws Exception {
        try (Peer peer = new Peer("220 Ready", true)) {
            FTPClient client = new FTPClient();
            try {
                assertTrue(connect(client, peer, false));
                assertEquals(FTPClient.ACTIVE_LOCAL_DATA_CONNECTION_MODE, client.getDataConnectionMode());
            } finally { client.disconnect(); }
        }
    }

    @Test public void rejectedWelcomeClosesConnection() throws Exception {
        try (Peer peer = new Peer("530 Unavailable", true)) {
            FTPClient client = new FTPClient();
            assertFalse(connect(client, peer, true));
            assertFalse(client.isConnected());
        }
    }

    @Test public void rejectedLoginClosesConnection() throws Exception {
        try (Peer peer = new Peer("220 Ready", false)) {
            FTPClient client = new FTPClient();
            assertFalse(connect(client, peer, true));
            assertFalse(client.isConnected());
        }
    }

    @Test public void stalledWelcomeTimesOutAndClosesConnection() throws Exception {
        try (Peer peer = new Peer(null, true)) {
            FTPClient client = new FTPClient();
            long start = System.nanoTime();
            try { connect(client, peer, true); fail("Expected timeout"); }
            catch (IOException expected) {
                assertTrue(expected instanceof SocketTimeoutException || expected.getCause() instanceof SocketTimeoutException);
            }
            assertFalse(client.isConnected());
            assertTrue(TimeUnit.NANOSECONDS.toSeconds(System.nanoTime() - start) < 5);
        }
    }

    private boolean connect(FTPClient client, Peer peer, boolean passive) throws IOException {
        return FtpConnection.connect(client, "127.0.0.1", peer.server.getLocalPort(),
                "user", "password", "UTF-8", passive, 1);
    }

    private static class Peer implements AutoCloseable {
        final ServerSocket server = new ServerSocket(0, 1, InetAddress.getLoopbackAddress());
        final ExecutorService worker = Executors.newSingleThreadExecutor();
        final Future<?> result;
        Peer(String welcome, boolean login) throws IOException {
            result = worker.submit(() -> {
                try (Socket socket = server.accept()) {
                    socket.setSoTimeout(4000);
                    BufferedReader input = new BufferedReader(new InputStreamReader(socket.getInputStream(), StandardCharsets.UTF_8));
                    PrintWriter output = new PrintWriter(new OutputStreamWriter(socket.getOutputStream(), StandardCharsets.UTF_8), true);
                    if (welcome != null) { output.print(welcome + "\r\n"); output.flush(); }
                    String line;
                    while ((line = input.readLine()) != null) {
                        output.print((line.startsWith("USER") ? "331 Password" : login ? "230 Logged in" : "530 Rejected") + "\r\n");
                        output.flush();
                    }
                } catch (IOException e) { throw new UncheckedIOException(e); }
            });
        }
        public void close() throws Exception {
            try { result.get(5, TimeUnit.SECONDS); }
            finally { server.close(); worker.shutdownNow(); }
        }
    }
}
