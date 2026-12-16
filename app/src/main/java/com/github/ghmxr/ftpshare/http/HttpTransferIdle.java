package com.github.ghmxr.ftpshare.http;

import java.util.function.LongSupplier;
import java.util.concurrent.TimeUnit;

/** Monotonic idle timer: browsing does not reset it, active transfers cannot expire. */
public final class HttpTransferIdle {
    private final LongSupplier clock;
    private long lastTransfer;
    private int active;
    public HttpTransferIdle() { this(System::nanoTime); }
    public HttpTransferIdle(LongSupplier clock) { this.clock = clock; reset(); }
    public synchronized void reset() { lastTransfer = clock.getAsLong(); }
    public synchronized void begin() { active++; reset(); }
    public synchronized void end() { if (active > 0) active--; reset(); }
    public synchronized boolean expired(int seconds) {
        return active == 0 && clock.getAsLong() - lastTransfer >= TimeUnit.SECONDS.toNanos(Math.max(1, seconds));
    }
    public synchronized int remainingSeconds(int seconds) {
        if (active > 0) return Math.max(1, seconds);
        long left = TimeUnit.SECONDS.toNanos(Math.max(1, seconds)) - (clock.getAsLong() - lastTransfer);
        return (int) Math.max(0, (left + 999_999_999L) / 1_000_000_000L);
    }
}
