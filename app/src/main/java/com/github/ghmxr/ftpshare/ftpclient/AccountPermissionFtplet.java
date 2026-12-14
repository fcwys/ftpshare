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

/** Check each operation before the native filesystem command can run. */
public final class AccountPermissionFtplet extends DefaultFtplet {
    private final Map<String, AccountPermissions> policies = new HashMap<>();

    public AccountPermissionFtplet(Map<String, ? extends AccountPermissions> accounts) {
        for (Map.Entry<String, ? extends AccountPermissions> entry : accounts.entrySet()) {
            policies.put(entry.getKey(), entry.getValue().snapshot());
        }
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
