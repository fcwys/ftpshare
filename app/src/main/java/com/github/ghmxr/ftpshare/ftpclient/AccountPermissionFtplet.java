package com.github.ghmxr.ftpshare.ftpclient;

import com.github.ghmxr.ftpshare.data.AccountPermissions;
import org.apache.ftpserver.ftplet.DefaultFtplet;
import org.apache.ftpserver.ftplet.DefaultFtpReply;
import org.apache.ftpserver.ftplet.FtpException;
import org.apache.ftpserver.ftplet.FtpRequest;
import org.apache.ftpserver.ftplet.FtpSession;
import org.apache.ftpserver.ftplet.FtpletResult;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.net.InetAddress;
import java.net.InetSocketAddress;

/** Check each operation before the native filesystem command can run. */
public final class AccountPermissionFtplet extends DefaultFtplet {
    private final Map<String, AccountPermissions> policies = new HashMap<>();
    private final String networks;

    public AccountPermissionFtplet(Map<String, ? extends AccountPermissions> accounts) {
        this(accounts, "");
    }

    public AccountPermissionFtplet(Map<String, ? extends AccountPermissions> accounts, String networks) {
        this.networks = networks == null ? "" : networks.trim();
        for (Map.Entry<String, ? extends AccountPermissions> entry : accounts.entrySet()) {
            policies.put(entry.getKey(), entry.getValue().snapshot());
        }
    }

    @Override public FtpletResult onConnect(FtpSession session) throws FtpException, IOException {
        if (networks.isEmpty()) return FtpletResult.DEFAULT;
        InetSocketAddress remote = session.getClientAddress();
        if (remote != null && allowed(remote.getAddress())) return FtpletResult.DEFAULT;
        session.write(new DefaultFtpReply(421, "Network not allowed."));
        return FtpletResult.DISCONNECT;
    }

    private boolean allowed(InetAddress peer) {
        for (String entry : networks.split("[,;\\s]+")) {
            try {
                String[] parts = entry.split("/", -1);
                byte[] address = InetAddress.getByName(parts[0]).getAddress();
                byte[] remote = peer.getAddress();
                int bits = parts.length == 1 ? address.length * 8 : Integer.parseInt(parts[1]);
                if (parts.length > 2 || bits < 0 || bits > address.length * 8 || address.length != remote.length) continue;
                boolean match = true;
                for (int i = 0; i < address.length; i++) {
                    int mask = i * 8 >= bits ? 0 : (0xff << (8 - Math.min(8, bits - i * 8))) & 0xff;
                    if ((address[i] & mask) != (remote[i] & mask)) { match = false; break; }
                }
                if (match) return true;
            } catch (Exception ignored) { }
        }
        return false;
    }

    @Override public FtpletResult beforeCommand(FtpSession session, FtpRequest request)
            throws FtpException, IOException {
        if (!session.isLoggedIn()) return FtpletResult.DEFAULT;
        AccountPermissions policy = policies.get(session.getUser().getName());
        if (policy == null || !policy.allowsCommand(request.getCommand())) {
            session.write(new DefaultFtpReply(550, "Permission denied."));
            return FtpletResult.SKIP;
        }
        return FtpletResult.DEFAULT;
    }
}
