package com.github.ghmxr.ftpshare;
import com.github.ghmxr.ftpshare.http.HttpTransferIdle;
import org.junit.Test;
import java.util.concurrent.atomic.AtomicLong;
import static org.junit.Assert.*;
public class HttpTransferIdleTest {
    @Test public void expiresAtConfiguredIdleLimitAndCanReset() {
        AtomicLong time = new AtomicLong(); HttpTransferIdle idle = new HttpTransferIdle(time::get);
        time.set(9_999_999_999L); assertFalse(idle.expired(10));
        time.incrementAndGet(); assertTrue(idle.expired(10));
        idle.reset(); assertFalse(idle.expired(10));
    }
    @Test public void remainingTimeUsesCeilingAndResetsDuringTransfer() {
        AtomicLong time = new AtomicLong(); HttpTransferIdle idle = new HttpTransferIdle(time::get);
        assertEquals(10, idle.remainingSeconds(10));
        time.set(1_000_000_001L); assertEquals(9, idle.remainingSeconds(10));
        time.set(10_000_000_000L); assertEquals(0, idle.remainingSeconds(10));
        idle.begin(); time.set(100_000_000_000L); assertEquals(10, idle.remainingSeconds(10));
        idle.end(); assertEquals(10, idle.remainingSeconds(10));
    }
    @Test public void concurrentTransfersRemainActiveAndRestartIdleOnLastCompletion() {
        AtomicLong time = new AtomicLong(); HttpTransferIdle idle = new HttpTransferIdle(time::get);
        idle.begin(); idle.begin(); time.set(100_000_000_000L); assertFalse(idle.expired(10));
        idle.end(); time.set(200_000_000_000L); assertFalse(idle.expired(10));
        idle.end(); time.addAndGet(9_000_000_000L); assertFalse(idle.expired(10));
        time.addAndGet(1_000_000_000L); assertTrue(idle.expired(10));
    }
}
