package com.github.ghmxr.ftpshare.services;

import android.app.*;
import android.content.*;
import android.os.*;
import android.os.Process;
import android.widget.Toast;
import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.activities.MainActivity;
import com.github.ghmxr.ftpshare.http.*;
import com.github.ghmxr.ftpshare.utils.NotificationAccess;
import com.github.ghmxr.ftpshare.utils.NetworkEnvironmentUtil;
import java.security.KeyPair;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import javax.net.ssl.SSLContext;

public final class HttpService extends Service implements com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor.NetworkStatusCallback {
    public static volatile boolean running;
    public static volatile boolean starting;
    public static volatile String error;
    public static volatile String errorDetails;
    private volatile boolean ignoreAutoStop;
    public static void disableAutoDisconnectThisTime() { HttpService s = instance; if (s != null) { s.ignoreAutoStop = true; s.autoStopHandler.removeCallbacks(s.autoStopCheck); } }
    private static HttpService instance;
    private final Handler autoStopHandler = new Handler(Looper.getMainLooper());
    private long timerStarted;
    private final Runnable autoStopCheck = new Runnable() {
        @Override public void run() {
            if (!running || server == null || ignoreAutoStop) return;
            android.content.SharedPreferences prefs = new HttpSettings(HttpService.this).prefs;
            int mode = prefs.getInt("auto_stop", -1);
            if ((mode == 2 && android.os.SystemClock.elapsedRealtime() - timerStarted >= 1000L * Math.max(1, prefs.getInt("auto_stop_value", 600)))
                    || (mode == 3 && server.transferIdle.expired(prefs.getInt("auto_stop_transfer_idle_value", 600)))) {
                stopSelf(); return;
            }
            if (MainActivity.mainActivity != null) MainActivity.mainActivity.refreshDisconnectView();
            autoStopHandler.postDelayed(this, 1000);
        }
    };
    @Override public void onCreate() {
        super.onCreate(); instance = this;
        com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor.addNetworkStatusCallback(this);
    }
    public static void refreshAutoDisconnectSettings() {
        HttpService service = instance;
        if (service != null) { service.ignoreAutoStop = false; service.applyAutoStop(); }
    }
    public static boolean isAutoDisconnectIgnored() { return instance != null && instance.ignoreAutoStop; }
    public static int getTimeCounts() {
        HttpService service = instance;
        if (service == null || service.server == null || service.ignoreAutoStop) return 0;
        android.content.SharedPreferences prefs = new HttpSettings(service).prefs;
        int mode = prefs.getInt("auto_stop", -1);
        if (mode == 3) return service.server.transferIdle.remainingSeconds(prefs.getInt("auto_stop_transfer_idle_value", 600));
        return (int) Math.max(0, prefs.getInt("auto_stop_value", 600) - (SystemClock.elapsedRealtime() - service.timerStarted) / 1000);
    }
    private void refreshDisconnectView() {
        if (MainActivity.mainActivity != null) MainActivity.mainActivity.refreshDisconnectView();
    }
    public static void refreshWakeLockSettings() {
        HttpService service = instance;
        if (service != null) service.applyWakeLock();
    }
    private void applyWakeLock() {
        boolean enabled = running && new HttpSettings(this).prefs.getBoolean("wake_lock", true);
        if (enabled) {
            if (wakeLock == null) {
                wakeLock = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "FTPShare:http");
            }
            if (!wakeLock.isHeld()) wakeLock.acquire();
        } else if (wakeLock != null && wakeLock.isHeld()) {
            wakeLock.release();
        }
    }
    private void applyAutoStop() {
        autoStopHandler.removeCallbacks(autoStopCheck);
        timerStarted = android.os.SystemClock.elapsedRealtime();
        if (server != null) server.transferIdle.reset();
        if (running) autoStopHandler.post(autoStopCheck);
        refreshDisconnectView();
    }
    @Override public void onNetworkStatusRefreshed() { refreshRunningNotification(); }
    @Override public void onNetworkConnected(com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor.NetworkType type) { refreshRunningNotification(); }
    @Override public void onNetworkDisconnected(com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor.NetworkType type) {
        int mode = new HttpSettings(this).prefs.getInt("auto_stop", -1);
        if (!ignoreAutoStop && running && ((mode == 0 && type == com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor.NetworkType.WIFI)
                || (mode == 1 && type == com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor.NetworkType.AP))) stopSelf();
    }
    private volatile HttpFileServer server;
    public static String getDisplayAddress(Context context) {
        HttpSettings settings = new HttpSettings(context);
        ArrayList<String> ips = NetworkEnvironmentUtil.getLocalIpv4Addresses();
        return ips.isEmpty() ? context.getString(R.string.http_port_status, settings.port())
                : settings.scheme() + "://" + ips.get(0) + ":" + settings.port();
    }
    private void refreshRunningNotification() {
        if (!running || destroyed) return;
        String address = getDisplayAddress(this);
        Intent open = new Intent(this, MainActivity.class).putExtra(MainActivity.STATE_CURRENT_TAB, 3);
        PendingIntent content = PendingIntent.getActivity(this, 30, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Intent stopIntent = new Intent(this, HttpService.class).setAction("stop");
        PendingIntent stop = PendingIntent.getService(this, 31, stopIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).notify(30,
                new NotificationCompat.Builder(this, NotificationAccess.httpServiceChannel(this))
                        .setSmallIcon(R.drawable.ic_server).setContentTitle(getString(R.string.http_notification_title)).setContentText(address)
                        .setShowWhen(false).setContentIntent(content).setOngoing(true).setOnlyAlertOnce(true)
                        .addAction(R.drawable.ic_stop, getString(R.string.word_stop), stop).build());
    }
    // Null for plain HTTP or imported certificates, whose addresses are unchanged.
    private volatile List<String> tlsHosts;

    public static List<String> mdnsAddressHosts(Context context) {
        List<String> published = MdnsPublisher.get(context).publishedHostNames();
        HttpService service = instance;
        List<String> covered = service == null ? null : service.tlsHosts;
        if (covered == null) return published;
        List<String> result = new ArrayList<>(published);
        result.retainAll(covered);
        return result;
    }

    private static SSLContext automaticTls(KeyPair keys, List<String> hosts) throws Exception {
        Calendar until = Calendar.getInstance();
        Date issued = until.getTime();
        until.add(Calendar.YEAR, 1);
        return HttpTls.context(keys.getPrivate(), new java.security.cert.X509Certificate[]{
                HttpTls.selfSigned(keys, issued, until.getTime(), hosts)});
    }

    private void updateTlsHosts(HttpFileServer ready, KeyPair keys, List<String> names) {
        if (destroyed || names.equals(tlsHosts)) return;
        try {
            ready.updateTlsContext(automaticTls(keys, names));
            tlsHosts = names;
        } catch (Exception e) {
            android.util.Log.e("HttpService", "Could not update the HTTPS certificate for " + names, e);
        }
    }
    private volatile HttpFileServer startingServer;
    private final Object startLock = new Object();
    private volatile boolean destroyed;
    private PowerManager.WakeLock wakeLock;
    @Override public int onStartCommand(Intent intent, int flags, int id) {
        if (intent != null && "stop".equals(intent.getAction())) { stopSelf(); return START_NOT_STICKY; }
        if (server != null || starting) return START_NOT_STICKY;
        HttpSettings settings = new HttpSettings(this);
        final int port = settings.port();
        final String scheme = settings.scheme();
        try {
            Intent open = new Intent(this, MainActivity.class).putExtra(MainActivity.STATE_CURRENT_TAB, 3);
            PendingIntent content = PendingIntent.getActivity(this, 30, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            PendingIntent stop = PendingIntent.getService(this, 31, new Intent(this, HttpService.class).setAction("stop"), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            String address = getString(R.string.http_notification_starting, port);
            Notification notification = new NotificationCompat.Builder(this, NotificationAccess.httpServiceChannel(this))
                    .setSmallIcon(R.drawable.ic_server).setContentTitle(getString(R.string.http_notification_title)).setContentText(address)
                    .setShowWhen(false)
                    .setContentIntent(content).setOngoing(true).setOnlyAlertOnce(true)
                    .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE)
                    .addAction(R.drawable.ic_stop, getString(R.string.word_stop), stop).build();
            ServiceCompat.startForeground(this, 30, notification, Build.VERSION.SDK_INT >= 34 ? android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE : 0);
            starting = true; error = null; errorDetails = null;
            if (Build.VERSION.SDK_INT >= 24) HttpTileService.refresh(this);
            Thread startup = new Thread(() -> {
                HttpFileServer opened = null;
                String phase = "TLS context";
                try {
                    long begin = SystemClock.elapsedRealtime();
                    android.util.Log.i("HttpService", "Starting " + scheme + " listener, port=" + port + ", pid=" + Process.myPid());
                    if (destroyed) return;
                    MdnsPublisher mdns = MdnsPublisher.get(this);
                    SSLContext imported = scheme.equals("https") ? settings.importedTlsContext() : null;
                    KeyPair keys = scheme.equals("https") && imported == null ? settings.generateTlsKeyPair() : null;
                    List<String> initialHosts = keys == null ? null : mdns.publishedHostNames();
                    SSLContext tls = keys == null ? imported : automaticTls(keys, initialHosts);
                    phase = "open listener";
                    synchronized (startLock) {
                        if (destroyed) return;
                        opened = new HttpFileServer(port, settings, tls);
                        startingServer = opened;
                        if (destroyed) { opened.close(); return; }
                    }
                    android.util.Log.i("HttpService", "Listener ready, port=" + opened.port() + ", elapsed=" + (SystemClock.elapsedRealtime() - begin) + " ms");
                    phase = "publish service";
                    final HttpFileServer ready = opened;
                    autoStopHandler.post(() -> {
                        if (destroyed) {
                            ready.close();
                            synchronized (startLock) { if (startingServer == ready) startingServer = null; }
                            return;
                        }
                        tlsHosts = initialHosts;
                        server = ready; starting = false; running = true; ignoreAutoStop = false;
                        mdns.setListening(this, true, keys == null ? null : names -> updateTlsHosts(ready, keys, names));
                        synchronized (startLock) { if (startingServer == ready) startingServer = null; }
                        applyWakeLock(); applyAutoStop();
                        refreshRunningNotification();
                        if (Build.VERSION.SDK_INT >= 24) HttpTileService.refresh(this);
                    });
                } catch (Exception e) {
                    recordStartFailure(phase, port, scheme, e);
                    if (opened != null) opened.close();
                    synchronized (startLock) { if (startingServer == opened) startingServer = null; }
                    autoStopHandler.post(() -> { if (!destroyed) { starting = false; error = getString(R.string.http_service_start_error, e.getMessage()); Toast.makeText(this,error,Toast.LENGTH_LONG).show(); stopSelf(); } });
                }
            }, "http-start");
            startup.start();
        } catch (Exception e) {
            recordStartFailure("foreground service", port, scheme, e);
            starting = false;
            error = getString(R.string.http_service_start_error, e.getMessage());
            Toast.makeText(this, error, Toast.LENGTH_LONG).show();
            stopSelf();
        }
        return START_NOT_STICKY;
    }
    private void recordStartFailure(String phase, int port, String scheme, Exception failure) {
        String context = "HTTP startup: phase=" + phase + ", port=" + port + ", scheme=" + scheme
                + ", pid=" + Process.myPid() + ", device=" + Build.MANUFACTURER + " " + Build.MODEL
                + ", Android=" + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")";
        android.util.Log.e("HttpService", context, failure);
        if (!destroyed) errorDetails = context + "\n\n" + android.util.Log.getStackTraceString(failure);
    }
    @Override public void onDestroy() {
        destroyed = true; starting = false; running = false;
        MdnsPublisher.get(this).setListening(this, false);
        refreshDisconnectView();
        if (Build.VERSION.SDK_INT >= 24) HttpTileService.refresh(this);
        if (instance == this) instance = null;
        autoStopHandler.removeCallbacks(autoStopCheck);
        com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor.removeNetworkStatusCallback(this);
        synchronized (startLock) {
            HttpFileServer startingInstance = startingServer; startingServer = null;
            if (startingInstance != null) startingInstance.close();
            HttpFileServer closing = server; server = null;
            if (closing != null) closing.close();
        }
        android.util.Log.i("HttpService", "HTTP service stopped, pid=" + Process.myPid());
        if (wakeLock != null && wakeLock.isHeld()) wakeLock.release();
        stopForeground(true);
        super.onDestroy();
    }
    @Override public IBinder onBind(Intent intent) { return null; }
}
