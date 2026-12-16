package com.github.ghmxr.ftpshare.ftpclient;

import org.apache.ftpserver.ftplet.DefaultFtplet;
import org.apache.ftpserver.ftplet.FtpSession;
import org.apache.ftpserver.ftplet.FtpletResult;

import java.util.concurrent.TimeUnit;
import java.util.function.LongSupplier;

/** One monotonic idle clock shared by all data connections of a server. */
public final class TransferIdleTimeout extends DefaultFtplet {
    private static final String SESSION_ATTRIBUTE = TransferIdleTimeout.class.getName();
    private final LongSupplier clock;
    private long lastTransfer;

    public TransferIdleTimeout() {
        this(System::nanoTime);
    }

    public TransferIdleTimeout(LongSupplier clock) {
        this.clock = clock;
        reset();
    }

    public synchronized void reset() {
        lastTransfer = clock.getAsLong();
    }

    public synchronized int remainingSeconds(int timeoutSeconds) {
        long remaining = TimeUnit.SECONDS.toNanos(timeoutSeconds)
                - (clock.getAsLong() - lastTransfer);
        return remaining <= 0 ? 0 : (int) (1 + (remaining - 1) / TimeUnit.SECONDS.toNanos(1));
    }

    @Override
    public FtpletResult onConnect(FtpSession session) {
        session.setAttribute(SESSION_ATTRIBUTE, this);
        return FtpletResult.DEFAULT;
    }

    /** Control commands (including keepalives) do not count as data transfers. */
    public static void recordTransfer(FtpSession session, long bytes) {
        if (bytes <= 0) return;
        Object tracker = session.getAttribute(SESSION_ATTRIBUTE);
        if (tracker instanceof TransferIdleTimeout) {
            ((TransferIdleTimeout) tracker).reset();
        }
    }
}
