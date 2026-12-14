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
    private static final String SERVICE_CHANNEL = "ftp_service";
    private static final String LEGACY_CHANNEL = "default";
    private NotificationAccess() { }

    public static String serviceChannel(Context context) {
        if (Build.VERSION.SDK_INT < 26) return SERVICE_CHANNEL;
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        if (manager.getNotificationChannel(SERVICE_CHANNEL) != null) return SERVICE_CHANNEL;

        NotificationChannel legacy = manager.getNotificationChannel(LEGACY_CHANNEL);
        // Importance cannot be raised on an existing channel. Migrate only the
        // app's untouched defaults; never bypass the user's blocked/quiet choice.
        if (legacy != null && (Build.VERSION.SDK_INT < 29
                || legacy.getImportance() == NotificationManager.IMPORTANCE_NONE
                || legacy.getLockscreenVisibility() == Notification.VISIBILITY_SECRET
                || legacy.getLockscreenVisibility() == Notification.VISIBILITY_PRIVATE
                || legacy.getGroup() != null
                || legacy.hasUserSetImportance()
                || (Build.VERSION.SDK_INT >= 30 && legacy.hasUserSetSound()))) {
            return LEGACY_CHANNEL;
        }
        NotificationChannel channel = new NotificationChannel(SERVICE_CHANNEL,
                context.getString(R.string.notification_channel_ftp_service),
                NotificationManager.IMPORTANCE_DEFAULT);
        channel.setSound(null, null);
        channel.enableVibration(false);
        channel.setShowBadge(false);
        manager.createNotificationChannel(channel);
        return SERVICE_CHANNEL;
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
