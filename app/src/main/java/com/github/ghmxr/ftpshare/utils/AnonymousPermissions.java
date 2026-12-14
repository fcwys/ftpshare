package com.github.ghmxr.ftpshare.utils;

import android.content.SharedPreferences;
import com.github.ghmxr.ftpshare.Constants;
import com.github.ghmxr.ftpshare.data.AccountPermissions;

public final class AnonymousPermissions {
    private static final String ADVANCED = "anonymous_permission_advanced";
    private static final String MASK = "anonymous_permission_mask";
    private AnonymousPermissions() { }

    public static AccountPermissions read(SharedPreferences settings) {
        AccountPermissions result = new AccountPermissions();
        result.writable = settings.getBoolean(Constants.PreferenceConsts.ANONYMOUS_MODE_WRITABLE,
                Constants.PreferenceConsts.ANONYMOUS_MODE_WRITABLE_DEFAULT);
        result.advancedPermissions = settings.getBoolean(ADVANCED, false);
        result.permissionMask = settings.getInt(MASK, -1);
        return result;
    }

    public static void save(SharedPreferences settings, AccountPermissions permissions) {
        settings.edit().putBoolean(Constants.PreferenceConsts.ANONYMOUS_MODE_WRITABLE, permissions.writable)
                .putBoolean(ADVANCED, permissions.advancedPermissions)
                .putInt(MASK, permissions.permissionMask).apply();
    }
}
