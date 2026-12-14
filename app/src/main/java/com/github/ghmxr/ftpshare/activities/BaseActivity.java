package com.github.ghmxr.ftpshare.activities;

import android.os.Bundle;
import android.os.Build;
import android.content.res.Configuration;
import android.graphics.Color;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;

import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.utils.CommonUtils;
import com.github.ghmxr.ftpshare.MyApplication;

public abstract class BaseActivity extends AppCompatActivity {
    private FrameLayout pageContent;

    @Override
    protected void onCreate(Bundle bundle) {
        MyApplication.applyThemePreference();
        super.onCreate(bundle);
        setAndRefreshLanguage();
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        super.setContentView(R.layout.activity_shell);
        pageContent = findViewById(R.id.page_content);
        Toolbar toolbar = findViewById(R.id.activity_toolbar);
        setSupportActionBar(toolbar);
        configureSystemBars();
        getOnBackPressedDispatcher().addCallback(this, new androidx.activity.OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() { handleBackNavigation(); }
        });
    }

    @Override
    protected void onResume() {
        super.onResume();
        MyApplication.applyThemePreference();
    }

    public void handleBackNavigation() { finish(); }

    private void configureSystemBars() {
        boolean dark = (getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(
                getWindow(), getWindow().getDecorView());
        controller.setAppearanceLightStatusBars(false);
        controller.setAppearanceLightNavigationBars(!dark);
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) {
            getWindow().setStatusBarContrastEnforced(false);
            getWindow().setNavigationBarContrastEnforced(false);
        }
        View root = findViewById(R.id.activity_shell);
        View status = findViewById(R.id.status_bar_space);
        View navigation = findViewById(R.id.navigation_bar_space);
        // Android 6/7 cannot draw dark navigation icons on a light background.
        if (Build.VERSION.SDK_INT < 26) navigation.setBackgroundColor(Color.BLACK);
        ViewCompat.setOnApplyWindowInsetsListener(root, (view, insets) -> {
            Insets bars = insets.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout());
            Insets ime = insets.getInsets(WindowInsetsCompat.Type.ime());
            view.setPadding(bars.left, 0, bars.right, 0);
            setSpaceHeight(status, bars.top);
            setSpaceHeight(navigation, Math.max(bars.bottom, ime.bottom));
            // This owned shell handles all insets, including the toolbar height.
            return WindowInsetsCompat.CONSUMED;
        });
        ViewCompat.requestApplyInsets(root);
    }

    private static void setSpaceHeight(View view, int height) {
        ViewGroup.LayoutParams params = view.getLayoutParams();
        if (params.height != height) {
            params.height = height;
            view.setLayoutParams(params);
        }
    }

    @Override public void setContentView(int layoutResID) {
        if (pageContent == null) { super.setContentView(layoutResID); return; }
        pageContent.removeAllViews();
        getLayoutInflater().inflate(layoutResID, pageContent, true);
    }

    @Override public void setContentView(View view) {
        setContentView(view, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    @Override public void setContentView(View view, ViewGroup.LayoutParams params) {
        if (pageContent == null) { super.setContentView(view, params); return; }
        pageContent.removeAllViews();
        pageContent.addView(view, params);
    }

    public void setAndRefreshLanguage() {
        CommonUtils.updateResourcesOfContext(this);
    }
}
