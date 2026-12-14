package com.github.ghmxr.ftpshare.utils;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;
import androidx.appcompat.app.AlertDialog;
import androidx.core.content.ContextCompat;
import com.github.ghmxr.ftpshare.R;

/** File-server access: sharing arbitrary user-selected filesystem directories. */
public final class StorageAccess {
    private StorageAccess() { }

    public static boolean hasAccess(Context context) {
        if (Build.VERSION.SDK_INT >= 30) return Environment.isExternalStorageManager();
        return ContextCompat.checkSelfPermission(context, Manifest.permission.WRITE_EXTERNAL_STORAGE)
                == PackageManager.PERMISSION_GRANTED;
    }

    public static boolean ensure(Activity activity) {
        if (hasAccess(activity)) return true;
        if (Build.VERSION.SDK_INT < 30) {
            activity.requestPermissions(new String[]{Manifest.permission.READ_EXTERNAL_STORAGE,
                    Manifest.permission.WRITE_EXTERNAL_STORAGE}, 100);
        } else {
            new AlertDialog.Builder(activity)
                    .setTitle(R.string.storage_access_title)
                    .setMessage(R.string.storage_access_message)
                    .setNegativeButton(android.R.string.cancel, null)
                    .setPositiveButton(R.string.snackbar_action_goto, (dialog, which) -> {
                        try {
                            activity.startActivity(new Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION,
                                    Uri.parse("package:" + activity.getPackageName())));
                        } catch (ActivityNotFoundException e) {
                            activity.startActivity(new Intent(Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION));
                        }
                    }).show();
        }
        return false;
    }
}
