package com.github.ghmxr.ftpshare.ftpclient;

import org.apache.ftpserver.ftplet.FtpSession;
import org.junit.Test;

import java.lang.reflect.Proxy;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

import static org.junit.Assert.assertEquals;

public class TransferIdleTimeoutTest {
    @Test public void expiresAtConfiguredBoundaryAndRoundsUpPartialSeconds() {
        AtomicLong now = new AtomicLong();
        TransferIdleTimeout tracker = new TransferIdleTimeout(now::get);
        assertEquals(600, tracker.remainingSeconds(600));
        now.set(TimeUnit.SECONDS.toNanos(599) + 1);
        assertEquals(1, tracker.remainingSeconds(600));
        now.set(TimeUnit.SECONDS.toNanos(600));
        assertEquals(0, tracker.remainingSeconds(600));
        now.set(TimeUnit.SECONDS.toNanos(601));
        assertEquals(0, tracker.remainingSeconds(600));
    }

    @Test public void dataFromAnyClientResetsTheServersClock() {
        AtomicLong now = new AtomicLong();
        TransferIdleTimeout tracker = new TransferIdleTimeout(now::get);
        FtpSession first = session();
        FtpSession second = session();
        tracker.onConnect(first);
        tracker.onConnect(second);
        now.set(TimeUnit.SECONDS.toNanos(590));
        TransferIdleTimeout.recordTransfer(first, 4096);
        assertEquals(600, tracker.remainingSeconds(600));
        now.addAndGet(TimeUnit.SECONDS.toNanos(590));
        TransferIdleTimeout.recordTransfer(second, 1);
        assertEquals(600, tracker.remainingSeconds(600));
    }

    @Test public void connectionsAndEmptyTransfersDoNotResetTheClock() {
        AtomicLong now = new AtomicLong();
        TransferIdleTimeout tracker = new TransferIdleTimeout(now::get);
        now.set(TimeUnit.SECONDS.toNanos(599));
        FtpSession session = session();
        tracker.onConnect(session);
        TransferIdleTimeout.recordTransfer(session, 0);
        TransferIdleTimeout.recordTransfer(session, -1);
        assertEquals(1, tracker.remainingSeconds(600));
    }

    @Test public void restartingIdleTimerUsesNewDeadlineAndLargeValuesDoNotOverflow() {
        AtomicLong now = new AtomicLong();
        TransferIdleTimeout tracker = new TransferIdleTimeout(now::get);
        now.set(TimeUnit.SECONDS.toNanos(600));
        tracker.reset();
        assertEquals(30, tracker.remainingSeconds(30));
        assertEquals(Integer.MAX_VALUE, tracker.remainingSeconds(Integer.MAX_VALUE));
    }

    @Test public void transfersOnAnotherServerDoNotResetThisServer() {
        AtomicLong now = new AtomicLong();
        TransferIdleTimeout first = new TransferIdleTimeout(now::get);
        TransferIdleTimeout second = new TransferIdleTimeout(now::get);
        FtpSession session = session();
        second.onConnect(session);
        now.set(TimeUnit.SECONDS.toNanos(600));
        TransferIdleTimeout.recordTransfer(session, 100);
        assertEquals(0, first.remainingSeconds(600));
        assertEquals(600, second.remainingSeconds(600));
    }

    private static FtpSession session() {
        Map<String, Object> attributes = new HashMap<>();
        return (FtpSession) Proxy.newProxyInstance(FtpSession.class.getClassLoader(),
                new Class<?>[]{FtpSession.class}, (proxy, method, args) -> {
                    if (method.getName().equals("setAttribute")) {
                        attributes.put((String) args[0], args[1]);
                        return null;
                    }
                    if (method.getName().equals("getAttribute")) return attributes.get(args[0]);
                    throw new UnsupportedOperationException(method.getName());
                });
    }
}
