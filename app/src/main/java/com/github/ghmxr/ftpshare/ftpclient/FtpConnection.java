package com.github.ghmxr.ftpshare.ftpclient;

import org.apache.commons.net.ftp.FTPClient;
import org.apache.commons.net.ftp.FTPReply;

import java.io.IOException;

/** Connection setup shared by the UI and protocol-level regression tests. */
public final class FtpConnection {
    private FtpConnection() { }

    public static boolean connect(FTPClient client, String host, int port,
                                  String user, String password, String encoding,
                                  boolean passive, int timeoutSeconds) throws IOException {
        int timeoutMillis = (int) (Math.max(1L, Math.min(timeoutSeconds, 300L)) * 1000L);
        boolean connected = false;
        try {
            if (client.isConnected()) client.disconnect();
            client.setControlEncoding(encoding);
            client.setConnectTimeout(timeoutMillis);
            client.setDefaultTimeout(timeoutMillis);
            client.setDataTimeout(timeoutMillis);
            client.connect(host, port);
            client.setSoTimeout(timeoutMillis);
            if (!FTPReply.isPositiveCompletion(client.getReplyCode())) return false;
            if (!client.login(user, password)) return false;
            // connect() resets data mode, so apply the preference after login.
            if (passive) client.enterLocalPassiveMode();
            else client.enterLocalActiveMode();
            connected = true;
            return true;
        } finally {
            if (!connected && client.isConnected()) {
                try { client.disconnect(); } catch (IOException ignored) { }
            }
        }
    }
}
