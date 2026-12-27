package com.github.ghmxr.ftpshare.services;

import android.Manifest;
import android.app.Activity;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.net.Uri;
import android.os.Build;
import android.os.CountDownTimer;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.Message;
import android.os.PowerManager;
import android.os.SystemClock;
import android.view.View;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.core.app.NotificationCompat;
import androidx.core.content.PermissionChecker;

import com.github.ghmxr.ftpshare.Constants;
import com.github.ghmxr.ftpshare.MyApplication;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.activities.MainActivity;
import com.github.ghmxr.ftpshare.data.AccountItem;
import com.github.ghmxr.ftpshare.data.AccountPermissions;
import com.github.ghmxr.ftpshare.ftpclient.AccountPermissionFtplet;
import com.github.ghmxr.ftpshare.ftpclient.TransferIdleTimeout;
import com.github.ghmxr.ftpshare.utils.AnonymousPermissions;
import com.github.ghmxr.ftpshare.fragments.MainFragment;
import com.github.ghmxr.ftpshare.utils.CommonUtils;
import com.github.ghmxr.ftpshare.utils.MySQLiteOpenHelper;
import com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor;
import com.google.android.material.snackbar.Snackbar;

import org.apache.ftpserver.ConnectionConfig;
import org.apache.ftpserver.FtpServer;
import org.apache.ftpserver.FtpServerFactory;
import org.apache.ftpserver.ftplet.Authority;
import org.apache.ftpserver.impl.DefaultConnectionConfig;
import org.apache.ftpserver.listener.ListenerFactory;
import org.apache.ftpserver.usermanager.impl.BaseUser;
import org.apache.ftpserver.usermanager.impl.WritePermission;

import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

public class FtpService extends Service implements NetworkStatusMonitor.NetworkStatusCallback {
    public static final int MESSAGE_START_FTP_COMPLETE = 1;
    public static final int MESSAGE_START_FTP_ERROR = -1;
    public static final int MESSAGE_WAKELOCK_ACQUIRE = 5;
    public static final int MESSAGE_WAKELOCK_RELEASE = 6;
    public static final String ACTION_STOP_SERVICE = MyApplication.getGlobalBaseContext().getPackageName() + ":stop_ftp_service";
    private static final LinkedList<OnFTPServiceStatusChangedListener> listeners = new LinkedList<>();
    private static volatile FtpServer server;//this static field is guarded by FtpService.class
    private static PowerManager.WakeLock wakeLock;
    private static volatile FtpService ftpService;
    private static MyHandler handler;
    private boolean isIgnoreAutoDisconnect = false;
    private int countSeconds = 0;
    //private final Handler countHandler=new Handler();
    private CountDownTimer countDownTimer;
    private final Handler notificationHandler = new Handler(Looper.getMainLooper());
    private volatile boolean destroyed;
    private volatile boolean restartAfterStop;
    private FtpServer ownedServer;
    private final TransferIdleTimeout transferIdleTimeout = new TransferIdleTimeout(SystemClock::elapsedRealtimeNanos);
    private int transferIdleSeconds;
    private final Runnable idleStopChecker = new Runnable() {
        @Override public void run() {
            if (destroyed || isIgnoreAutoDisconnect) return;
            countSeconds = transferIdleTimeout.remainingSeconds(transferIdleSeconds);
            if (countSeconds == 0) {
                stopSelf();
                return;
            }
            for (OnFTPServiceStatusChangedListener listener : listeners) {
                listener.onRemainingSeconds(countSeconds);
            }
            notificationHandler.postDelayed(this, 500L);
        }
    };

    /**
     * 如果FTP Service 没有实例将创建实例并启动
     *
     * @return true 启动成功
     */
    public static boolean startService(@NonNull Context context) {
        if (!beforeStartCheck(context)) {
            return false;
        }
        if (context instanceof Activity) {
            com.github.ghmxr.ftpshare.utils.NotificationAccess.requestIfNeeded((Activity) context);
        }
        if (ftpService == null) {
            try {
            if (Build.VERSION.SDK_INT >= 26)
                context.startForegroundService(new Intent(context, FtpService.class));
            else context.startService(new Intent(context, FtpService.class));
            } catch (RuntimeException e) {
                Toast.makeText(context, R.string.service_start_blocked, Toast.LENGTH_LONG).show();
                return false;
            }
        }
        return true;
    }

    /**
     * 启动前检查读写权限以及用户模式下是否正确设置账户，如果上下文为Activity将会向Activity发送SnackBar，否则会通过
     * 上下文发送Toast
     *
     * @param context 启动服务的上下文
     * @return true - 检查正常  -false 账户错误或者没有权限
     */
    private static boolean beforeStartCheck(@NonNull Context context) {
        if (!com.github.ghmxr.ftpshare.utils.StorageAccess.hasAccess(context)) {
            if (context instanceof Activity) {
                com.github.ghmxr.ftpshare.utils.StorageAccess.ensure((Activity) context);
            } else {
                Toast.makeText(context, R.string.permission_write_external, Toast.LENGTH_SHORT).show();
            }
            return false;
        }
        if (!context.getSharedPreferences(Constants.PreferenceConsts.FILE_NAME, Context.MODE_PRIVATE)
                .getBoolean(Constants.PreferenceConsts.ANONYMOUS_MODE, Constants.PreferenceConsts.ANONYMOUS_MODE_DEFAULT)
                && FtpService.getUserAccountList(context).size() == 0) {
            if (context instanceof Activity) {
                final Activity activity = (Activity) context;
                Snackbar.make(activity.findViewById(android.R.id.content), activity.getResources().getString(R.string.attention_no_user_account), Snackbar.LENGTH_SHORT).show();
            } else {
                Toast.makeText(context, context.getResources().getString(R.string.attention_no_user_account), Toast.LENGTH_SHORT).show();
            }
            context.sendBroadcast(new Intent(MainFragment.ACTION_FLASH_ACCOUNT_ITEM).setPackage(context.getPackageName()));
            return false;
        }
        return true;
    }

    public static List<AccountItem> getUserAccountList(@NonNull Context context) {
        List<AccountItem> list = new ArrayList<>();
        try {
            SQLiteDatabase db = new MySQLiteOpenHelper(context).getReadableDatabase();
            Cursor cursor = db.rawQuery("select * from " + Constants.SQLConsts.TABLE_NAME, null);
            while (cursor.moveToNext()) {
                try {
                    AccountItem item = new AccountItem();
                    item.id = cursor.getInt(cursor.getColumnIndexOrThrow(Constants.SQLConsts.COLUMN_ID));
                    item.account = cursor.getString(cursor.getColumnIndexOrThrow(Constants.SQLConsts.COLUMN_ACCOUNT_NAME));
                    item.password = cursor.getString(cursor.getColumnIndexOrThrow(Constants.SQLConsts.COLUMN_PASSWORD));
                    item.path = cursor.getString(cursor.getColumnIndexOrThrow(Constants.SQLConsts.COLUMN_PATH));
                    item.writable = cursor.getInt(cursor.getColumnIndexOrThrow(Constants.SQLConsts.COLUMN_WRITABLE)) == 1;
                    item.advancedPermissions = cursor.getInt(cursor.getColumnIndexOrThrow(Constants.SQLConsts.COLUMN_PERMISSION_ADVANCED)) == 1;
                    item.permissionMask = cursor.getInt(cursor.getColumnIndexOrThrow(Constants.SQLConsts.COLUMN_PERMISSION_MASK));
                    list.add(item);
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
            cursor.close();
            db.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return list;
    }

    /**
     * check if have ftp service instance and kill it
     */
    public static void stopService() {
        try {
            if (ftpService != null) ftpService.stopSelf();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void restartService() {
        FtpService service = ftpService;
        if (service != null) { service.restartAfterStop = true; service.stopSelf(); }
    }

    public static void sendEmptyMessage(int what) {
        try {
            if (handler != null) handler.sendEmptyMessage(what);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void sendMessage(Message msg) {
        try {
            if (handler != null) handler.sendMessage(msg);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static synchronized void addOnFtpServiceStatusChangedListener(OnFTPServiceStatusChangedListener listener) {
        if (!listeners.contains(listener)) {
            listeners.add(listener);
        }
    }

    public static synchronized void removeOnFtpServiceStatusChangedListener(OnFTPServiceStatusChangedListener listener) {
        listeners.remove(listener);
    }

    public static boolean isFTPServiceRunning() {
        return ftpService != null && server != null && !server.isStopped();
    }

    public static List<ConnectedClient> getConnectedClients() {
        List<ConnectedClient> result = new ArrayList<>();
        FtpServer active = server;
        if (!(active instanceof org.apache.ftpserver.impl.DefaultFtpServer)) return result;
        org.apache.ftpserver.listener.Listener listener = ((org.apache.ftpserver.impl.DefaultFtpServer) active).getListener("default");
        if (listener == null) return result;
        for (org.apache.ftpserver.impl.FtpIoSession session : listener.getActiveSessions()) {
            if (!session.isConnected()) continue;
            String user = session.getUserArgument();
            if (user == null || user.trim().isEmpty() || "anonymous".equalsIgnoreCase(user.trim())) user = "anonymous";
            String address = String.valueOf(session.getRemoteAddress());
            if (address.startsWith("/")) address = address.substring(1);
            result.add(new ConnectedClient(session.getSessionId().toString(), user, address));
        }
        return result;
    }

    public static void disconnectClient(String sessionId) {
        FtpServer active = server;
        if (!(active instanceof org.apache.ftpserver.impl.DefaultFtpServer)) return;
        org.apache.ftpserver.listener.Listener listener = ((org.apache.ftpserver.impl.DefaultFtpServer) active).getListener("default");
        if (listener == null) return;
        for (org.apache.ftpserver.impl.FtpIoSession session : listener.getActiveSessions()) {
            if (session.getSessionId().toString().equals(sessionId)) { session.closeOnFlush(); return; }
        }
    }

    public static final class ConnectedClient {
        public final String id, user, address;
        public ConnectedClient(String id, String user, String address) { this.id=id; this.user=user; this.address=address; }
        public String label() { return user + "@" + address; }
    }

    public static String getFTPStatusDescription(Context context) {
        try {
            if (!isFTPServiceRunning())
                return context.getResources().getString(R.string.ftp_status_not_running);
            return context.getResources().getString(R.string.ftp_status_running_head) + CommonUtils.getFTPServiceDisplayAddress(context);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return "";
    }

    public static String getCharsetFromSharedPreferences() {
        return MyApplication.getGlobalBaseContext().getSharedPreferences(Constants.PreferenceConsts.FILE_NAME, Context.MODE_PRIVATE)
                .getString(Constants.PreferenceConsts.CHARSET_TYPE, Constants.PreferenceConsts.CHARSET_TYPE_DEFAULT);
    }

    /**
     * 获得当前ftp服务的倒计时秒数
     */
    public static int getTimeCounts() {
        if (ftpService == null) return -1;
        return ftpService.countSeconds;
    }

    /**
     * 执行此方法后，在指定秒数后会自动停止Ftp服务（有实例在运行的情况下）
     *
     * @param seconds 倒计时秒数
     */
    public static void setTimeCounts(int seconds) {
        if (ftpService == null) return;
        ftpService.setCountSecondsAndStart(seconds);
    }

    /**
     * 取消本此倒计时断开计时器
     */
    public static void cancelTimeCounts() {
        if (ftpService == null) return;
        ftpService.setCountSecondsAndStart(0);
    }

    /**
     * 取消本次FTP服务的自动断开触发机制
     */
    public static void disableAutoDisconnectThisTime() {
        if (ftpService == null) return;
        ftpService.isIgnoreAutoDisconnect = true;
        cancelTimeCounts();
    }

    /**
     * 打开本此FTP服务的自动断开机制(如果SP已设置)
     */
    public static void enableAutoDisconnectThisTime() {
        if (ftpService == null) return;
        ftpService.isIgnoreAutoDisconnect = false;
    }

    public static void refreshAutoDisconnectSettings() {
        if (ftpService == null) return;
        ftpService.isIgnoreAutoDisconnect = false;
        ftpService.applyAutoDisconnectSettings();
    }

    private void applyAutoDisconnectSettings() {
        setCountSecondsAndStart(0);
        if (destroyed || isIgnoreAutoDisconnect) return;
        SharedPreferences settings = CommonUtils.getSettingSharedPreferences(this);
        int mode = settings.getInt(Constants.PreferenceConsts.AUTO_STOP, Constants.PreferenceConsts.AUTO_STOP_DEFAULT);
        if (mode == Constants.PreferenceConsts.AUTO_STOP_TIME_COUNT) {
            setCountSecondsAndStart(settings.getInt(Constants.PreferenceConsts.AUTO_STOP_VALUE,
                    Constants.PreferenceConsts.AUTO_STOP_VALUE_DEFAULT));
        } else if (mode == Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE) {
            transferIdleSeconds = Math.max(1, settings.getInt(Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE_VALUE,
                    Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE_VALUE_DEFAULT));
            transferIdleTimeout.reset();
            idleStopChecker.run();
        }
    }

    public static boolean getIsIgnoreAutoCancelThisTime() {
        return ftpService != null && ftpService.isIgnoreAutoDisconnect;
    }

    public static void refreshOngoingNotification() {
        FtpService ftpService = FtpService.ftpService;
        if (ftpService == null) return;
        CommonUtils.updateResourcesOfContext(ftpService);
        ftpService.makeThisForeground(ftpService.getResources().getString(R.string.notification_title),
                CommonUtils.getFTPServiceDisplayAddress(ftpService));
    }

    @Override
    public void onCreate() {
        super.onCreate();
        ftpService = this;
        handler = new MyHandler();
        NetworkStatusMonitor.addNetworkStatusCallback(this);
        makeThisForeground(getResources().getString(R.string.app_name), getResources().getString(R.string.attention_opening_ftp));
        if (!beforeStartCheck(this)) {
            stopSelf();
            return;
        }
        final boolean isAnonymousMode = CommonUtils.getSettingSharedPreferences(this)
                .getBoolean(Constants.PreferenceConsts.ANONYMOUS_MODE, Constants.PreferenceConsts.ANONYMOUS_MODE_DEFAULT);
        final List<AccountItem> accountItems = getUserAccountList(this);
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    startFTPService(isAnonymousMode, accountItems);
                    notificationHandler.post(() -> {
                        if (!destroyed) processMessage(Message.obtain(null, MESSAGE_START_FTP_COMPLETE));
                    });
                } catch (Exception e) {
                    e.printStackTrace();
                    Message msg = new Message();
                    msg.what = MESSAGE_START_FTP_ERROR;
                    msg.obj = e;
                    notificationHandler.post(() -> { if (!destroyed) processMessage(msg); });
                }
            }
        }).start();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        return super.onStartCommand(intent, flags, startId);
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        refreshOngoingNotification();
    }

    @Override
    public void onNetworkStatusRefreshed() {
        makeThisForeground(getResources().getString(R.string.notification_title),
                CommonUtils.getFTPServiceDisplayAddress(this));
    }

    @Override
    public void onNetworkConnected(NetworkStatusMonitor.NetworkType networkType) {
    }
    /*private final Runnable stopExecutor=new Runnable() {
        @Override
        public void run() {
            if(countSeconds<=0){
                stopSelf();
            }else{
                countSeconds--;
                for(OnFTPServiceStatusChangedListener listener:listeners){
                    listener.onRemainingSeconds(countSeconds);
                }
                countHandler.postDelayed(this,1000L);
            }
        }
    };*/

    @Override
    public void onNetworkDisconnected(NetworkStatusMonitor.NetworkType networkType) {
        if (isIgnoreAutoDisconnect) return;
        int config = CommonUtils.getSettingSharedPreferences(this).getInt(Constants.PreferenceConsts.AUTO_STOP, Constants.PreferenceConsts.AUTO_STOP_DEFAULT);
        switch (config) {
            default:
            case Constants.PreferenceConsts.AUTO_STOP_NONE:
                return;
            case Constants.PreferenceConsts.AUTO_STOP_WIFI_DISCONNECTED: {
                if (networkType == NetworkStatusMonitor.NetworkType.WIFI) {
                    stopSelf();
                }
            }
            break;
            case Constants.PreferenceConsts.AUTO_STOP_AP_DISCONNECTED: {
                if (networkType == NetworkStatusMonitor.NetworkType.AP) {
                    stopSelf();
                }
            }
            break;
        }
    }

    private void startFTPService(boolean isAnonymousMode, List<AccountItem> list) throws Exception {
        com.github.ghmxr.ftpshare.ftpclient.ServerEncoding.set(getCharsetFromSharedPreferences());
        FtpServerFactory factory = new FtpServerFactory();
        SharedPreferences settings = getSharedPreferences(Constants.PreferenceConsts.FILE_NAME, Context.MODE_PRIVATE);
        List<Authority> authorities_writable = new ArrayList<>();
        authorities_writable.add(new WritePermission());
        Map<String, AccountPermissions> policies = new HashMap<>();
        if (isAnonymousMode) {
            BaseUser baseUser = new BaseUser();
            baseUser.setName(Constants.FTPConsts.NAME_ANONYMOUS);
            baseUser.setPassword("");
            baseUser.setHomeDirectory(settings.getString(Constants.PreferenceConsts.ANONYMOUS_MODE_PATH, Constants.PreferenceConsts.ANONYMOUS_MODE_PATH_DEFAULT));
            AccountPermissions permissions = AnonymousPermissions.read(settings);
            policies.put(Constants.FTPConsts.NAME_ANONYMOUS, permissions);
            if (permissions.hasWritePermission()) {
                baseUser.setAuthorities(authorities_writable);
            }
            factory.getUserManager().save(baseUser);
        } else {
            for (AccountItem item : list) {
                BaseUser baseUser = new BaseUser();
                baseUser.setName(item.account);
                baseUser.setPassword(item.password);
                baseUser.setHomeDirectory(item.path);
                if (item.hasWritePermission()) baseUser.setAuthorities(authorities_writable);
                policies.put(item.account, item);
                factory.getUserManager().save(baseUser);
            }
        }

        Map<String, org.apache.ftpserver.ftplet.Ftplet> ftplets = new HashMap<>();
        ftplets.put("accountPermissions", new AccountPermissionFtplet(policies, settings.getString("ftp_networks", "")));
        ftplets.put("transferIdleTimeout", transferIdleTimeout);
        factory.setFtplets(ftplets);

        ListenerFactory lfactory = new ListenerFactory();
        lfactory.setPort(settings.getInt(Constants.PreferenceConsts.PORT_NUMBER, Constants.PreferenceConsts.PORT_NUMBER_DEFAULT)); //设置端口号 非ROOT不可使用1024以下的端口
        factory.addListener("default", lfactory.createListener());
        MyConnectionConfig connectionConfig = new MyConnectionConfig();
        connectionConfig.setAnonymousEnabled(policies.containsKey(Constants.FTPConsts.NAME_ANONYMOUS));
        connectionConfig.setMaxAnonymousLogins(Math.min(1000, Math.max(1, settings.getInt(Constants.PreferenceConsts.MAX_ANONYMOUS_NUM, 10))));
        connectionConfig.setMaxLogins(Math.min(1000, Math.max(1, settings.getInt(Constants.PreferenceConsts.MAX_LOGIN_NUM, 10))));
        factory.setConnectionConfig(connectionConfig);

        synchronized (FtpService.class) {
            if (destroyed) return;
            try {
                if (server != null) server.stop();
            } catch (Exception e) {
            }
            FtpServer candidate = factory.createServer();
            try {
                candidate.start();
                if (destroyed) { candidate.stop(); return; }
                ownedServer = candidate;
                server = candidate;
            } catch (Exception e) {
                candidate.stop();
                throw e;
            }
        }
    }

    private void makeThisForeground(String title, String content) {
        if (destroyed) return;
        if (Looper.myLooper() != Looper.getMainLooper()) {
            notificationHandler.post(() -> makeThisForeground(title, content));
            return;
        }
        try {
            NotificationCompat.Builder builder = new NotificationCompat.Builder(this,
                    com.github.ghmxr.ftpshare.utils.NotificationAccess.ftpServiceChannel(this));
            builder.setSmallIcon(R.drawable.ic_ex_24dp);
            builder.setContentTitle(title);
            builder.setContentText(content);
            builder.setOnlyAlertOnce(true);
            builder.setOngoing(true);
            builder.setShowWhen(false);
            builder.setPriority(NotificationCompat.PRIORITY_DEFAULT);
            builder.setVisibility(NotificationCompat.VISIBILITY_PUBLIC);
            builder.setCategory(NotificationCompat.CATEGORY_SERVICE);
            builder.setSound(null);
            builder.setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE);
            Intent stopIntent = new Intent(this, StopServiceReceiver.class);
            stopIntent.setAction(ACTION_STOP_SERVICE);
            PendingIntent stopPendingIntent = PendingIntent.getBroadcast(this, 0, stopIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            builder.addAction(R.drawable.ic_stop, getResources().getString(R.string.word_stop), stopPendingIntent);
            builder.setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
            androidx.core.app.ServiceCompat.startForeground(this, 1, builder.build(),
                    Build.VERSION.SDK_INT >= 34
                            ? android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE : 0);
        } catch (Exception e) {
            e.printStackTrace();
            stopSelf();
        }
    }

    private void processMessage(Message msg) {
        try {
            switch (msg.what) {
                default:
                    break;
                case MESSAGE_START_FTP_COMPLETE: {
                    MdnsPublisher.get(this).setListening(this, true);
                    if (getSharedPreferences(Constants.PreferenceConsts.FILE_NAME, Context.MODE_PRIVATE).getBoolean(Constants.PreferenceConsts.WAKE_LOCK, Constants.PreferenceConsts.WAKE_LOCK_DEFAULT)) {
                        sendEmptyMessage(MESSAGE_WAKELOCK_ACQUIRE);
                    } else {
                        sendEmptyMessage(MESSAGE_WAKELOCK_RELEASE);
                    }

                    for (OnFTPServiceStatusChangedListener listener : listeners) {
                        listener.onFTPServiceStarted();
                    }

                    applyAutoDisconnectSettings();
                    makeThisForeground(getResources().getString(R.string.notification_title),
                            CommonUtils.getFTPServiceDisplayAddress(this));
                }
                break;
                case MESSAGE_START_FTP_ERROR: {
                    for (OnFTPServiceStatusChangedListener listener : listeners) {
                        listener.onFTPServiceStartError((Exception) msg.obj);
                    }
                    stopSelf();
                }
                break;
                case MESSAGE_WAKELOCK_ACQUIRE: {
                    try {
                        try {
                            if (wakeLock != null) wakeLock.release();
                        } catch (Exception e) {
                        }
                        PowerManager powerManager = (PowerManager) getSystemService(Context.POWER_SERVICE);
                        wakeLock = powerManager.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "FTP Share:ftp_wake_lock");
                        wakeLock.acquire();
                    } catch (Exception e) {
                        e.printStackTrace();
                    }

                }
                break;
                case MESSAGE_WAKELOCK_RELEASE: {
                    try {
                        if (wakeLock != null) wakeLock.release();
                        wakeLock = null;
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                }
                break;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @Override
    public void onDestroy() {
        destroyed = true;
        MdnsPublisher.get(this).setListening(this, false);
        notificationHandler.removeCallbacksAndMessages(null);
        super.onDestroy();
        NetworkStatusMonitor.removeNetworkStatusCallback(this);
        boolean shouldRestart = restartAfterStop;
        new Thread(new Runnable() {
            @Override
            public void run() {
                synchronized (FtpService.class) {
                    try {
                        if (ownedServer != null) {
                            ownedServer.stop();
                            if (server == ownedServer) server = null;
                            ownedServer = null;
                        }
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                }
                if (shouldRestart) notificationHandler.post(() -> FtpService.startService(getApplicationContext()));
            }
        }).start();

        try {
            if (wakeLock != null) {
                wakeLock.release();
                wakeLock = null;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        //countHandler.removeCallbacks(stopExecutor);
        if (countDownTimer != null) {
            countDownTimer.cancel();
        }
        if (ftpService == this) {
            handler = null;
            ftpService = null;
        }

        for (OnFTPServiceStatusChangedListener listener : listeners) {
            listener.onFTPServiceDestroyed();
        }

    }

    private void setCountSecondsAndStart(int seconds) {
        if (seconds < 0) return;
        notificationHandler.removeCallbacks(idleStopChecker);
        //countHandler.removeCallbacks(stopExecutor);
        if (countDownTimer != null) {
            countDownTimer.cancel();
        }
        this.countSeconds = seconds;
        if (seconds == 0 || isIgnoreAutoDisconnect) return;
        for (OnFTPServiceStatusChangedListener listener : listeners) {
            listener.onRemainingSeconds(countSeconds);
        }
        //countHandler.postDelayed(stopExecutor,1000L);
        countDownTimer = new CountDownTimer(seconds * 1000L, 500L) {
            @Override
            public void onTick(long millisUntilFinished) {
                countSeconds = (int) (millisUntilFinished / 1000);
                for (OnFTPServiceStatusChangedListener listener : listeners) {
                    listener.onRemainingSeconds(countSeconds);
                }
            }

            @Override
            public void onFinish() {
                stopSelf();
            }
        };
        countDownTimer.start();
    }

    public interface OnFTPServiceStatusChangedListener {
        void onFTPServiceStarted();

        void onFTPServiceStartError(Exception e);

        void onRemainingSeconds(int seconds);

        void onFTPServiceDestroyed();
    }

    public static class StopServiceReceiver extends BroadcastReceiver {
        @Override
        public void onReceive(Context context, Intent intent) {
            if (ACTION_STOP_SERVICE.equalsIgnoreCase(intent.getAction())) {
                stopService();
            }
        }
    }

    private static class MyConnectionConfig implements ConnectionConfig {
        private final DefaultConnectionConfig defaultConnectionConfig = new DefaultConnectionConfig();
        private int maxAnonymousLogins = defaultConnectionConfig.getMaxAnonymousLogins();
        private int maxLogins = defaultConnectionConfig.getMaxLogins();
        private boolean isAnonymousEnabled = defaultConnectionConfig.isAnonymousLoginEnabled();

        public void setAnonymousEnabled(boolean anonymousEnabled) {
            isAnonymousEnabled = anonymousEnabled;
        }

        @Override
        public int getMaxLoginFailures() {
            return defaultConnectionConfig.getMaxLoginFailures();
        }

        @Override
        public int getLoginFailureDelay() {
            return defaultConnectionConfig.getLoginFailureDelay();
        }

        @Override
        public int getMaxAnonymousLogins() {
            return maxAnonymousLogins;
        }

        public void setMaxAnonymousLogins(int maxAnonymousLogins) {
            this.maxAnonymousLogins = maxAnonymousLogins;
        }

        @Override
        public int getMaxLogins() {
            return maxLogins;
        }

        public void setMaxLogins(int maxLogins) {
            this.maxLogins = maxLogins;
        }

        @Override
        public boolean isAnonymousLoginEnabled() {
            return isAnonymousEnabled;
        }

        @Override
        public int getMaxThreads() {
            return defaultConnectionConfig.getMaxThreads();
        }
    }

    private static class MyHandler extends Handler {
        @Override
        public void handleMessage(Message msg) {
            super.handleMessage(msg);
            try {
                if (ftpService != null) ftpService.processMessage(msg);
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
}
