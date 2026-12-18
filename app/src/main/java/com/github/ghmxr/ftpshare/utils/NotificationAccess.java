package com.github.ghmxr.ftpshare.utils;

import android.Manifest;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.content.ContextCompat;
import com.github.ghmxr.ftpshare.R;

public final class NotificationAccess {
    private static final String FTP_CHANNEL = "ftp_service";
    private static final String HTTP_CHANNEL = "http_service";
    private NotificationAccess() { }

    public static String ftpServiceChannel(Context context) { return serviceChannel(context, FTP_CHANNEL, R.string.notification_channel_ftp_service); }
    public static String httpServiceChannel(Context context) { return serviceChannel(context, HTTP_CHANNEL, R.string.notification_channel_http_service); }

    private static String serviceChannel(Context context, String channelId, int nameRes) {
        if (Build.VERSION.SDK_INT < 26) return channelId;
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        if (manager.getNotificationChannel(channelId) != null) return channelId;

        NotificationChannel channel = new NotificationChannel(channelId,
                context.getString(nameRes),
                NotificationManager.IMPORTANCE_DEFAULT);
        channel.setSound(null, null);
        channel.enableVibration(false);
        channel.setShowBadge(false);
        manager.createNotificationChannel(channel);
        return channelId;
    }

    public static void requestIfNeeded(Activity activity) {
        if (Build.VERSION.SDK_INT >= 33
                && ContextCompat.checkSelfPermission(activity, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED
                && !activity.getPreferences(0).getBoolean("notification_permission_requested", false)) {
            activity.getPreferences(0).edit().putBoolean("notification_permission_requested", true).apply();
            activity.requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 101);
        }
    }
}
