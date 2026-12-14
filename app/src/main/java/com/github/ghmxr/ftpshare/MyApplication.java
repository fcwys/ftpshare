package com.github.ghmxr.ftpshare;

import android.app.Application;
import android.content.Context;
import android.content.res.Configuration;
import android.content.res.Resources;
import android.os.Handler;
import android.os.Looper;

import androidx.appcompat.app.AppCompatDelegate;

import com.github.ghmxr.ftpshare.utils.CommonUtils;
import com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor;


import org.apache.ftpserver.command.impl.listing.VisibleFileFilter;

public class MyApplication extends Application {

    public static final Handler handler = new Handler(Looper.getMainLooper());
    private static MyApplication myApplication;

    public static Context getGlobalBaseContext() {
        return myApplication.getApplicationContext();
    }

    @Override
    public void onCreate() {
        myApplication = this;
        super.onCreate();
        java.util.logging.Logger.getLogger("org.apache.ftpserver").setLevel(java.util.logging.Level.WARNING);
        java.util.logging.Logger.getLogger("org.apache.mina").setLevel(java.util.logging.Level.WARNING);
        VisibleFileFilter.setShowHiddenFiles(CommonUtils.getSettingSharedPreferences(this)
                .getBoolean(Constants.PreferenceConsts.SHOW_HIDDEN_FILES,
                        Constants.PreferenceConsts.SHOW_HIDDEN_FILES_DEFAULT));
        NetworkStatusMonitor.init(this);
        applyThemePreference();
    }

    public static void applyThemePreference() {
        int preference = CommonUtils.getSettingSharedPreferences(getGlobalBaseContext())
                .getInt(Constants.PreferenceConsts.NIGHT_MODE, Constants.PreferenceConsts.NIGHT_MODE_DEFAULT);
        int mode = preference;
        if (preference == AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM) {
            int systemMode = Resources.getSystem().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
            mode = systemMode == Configuration.UI_MODE_NIGHT_YES
                    ? AppCompatDelegate.MODE_NIGHT_YES : AppCompatDelegate.MODE_NIGHT_NO;
        }
        AppCompatDelegate.setDefaultNightMode(mode);
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applyThemePreference();
    }
}
