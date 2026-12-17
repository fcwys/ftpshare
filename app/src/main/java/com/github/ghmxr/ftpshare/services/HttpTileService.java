package com.github.ghmxr.ftpshare.services;

import android.annotation.TargetApi;
import android.app.PendingIntent;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;
import android.widget.Toast;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.activities.MainActivity;
import com.github.ghmxr.ftpshare.utils.StorageAccess;

/** Independent HTTP switch in the system quick settings panel. */
@TargetApi(24)
public final class HttpTileService extends TileService {
    private static HttpTileService listening;
    public static void refresh(Context context) {
        if (Build.VERSION.SDK_INT < 24) return;
        if (listening != null) listening.updateState();
        TileService.requestListeningState(context, new ComponentName(context, HttpTileService.class));
    }
    private void updateState() {
        Tile tile = getQsTile();
        if (tile == null) return;
        tile.setLabel(getString(R.string.http_tile_label));
        tile.setState(HttpService.starting ? Tile.STATE_UNAVAILABLE
                : HttpService.running ? Tile.STATE_ACTIVE : Tile.STATE_INACTIVE);
        tile.updateTile();
    }
    @Override public void onStartListening() { super.onStartListening(); listening = this; updateState(); }
    @Override public void onTileAdded() { super.onTileAdded(); updateState(); }
    @Override public void onStopListening() { if (listening == this) listening = null; super.onStopListening(); }
    @Override public void onDestroy() { if (listening == this) listening = null; super.onDestroy(); }
    @Override public void onClick() {
        super.onClick();
        if (isLocked()) { unlockAndRun(this::toggle); } else toggle();
    }
    // Android 7–13 only offer the Intent overload; Android 14+ uses PendingIntent below.
    @android.annotation.SuppressLint("StartActivityAndCollapseDeprecated")
    private void toggle() {
        if (HttpService.running || HttpService.starting) {
            stopService(new Intent(this, HttpService.class));
            return;
        }
        if (!StorageAccess.hasAccess(this)) {
            Toast.makeText(this, R.string.http_tile_storage, Toast.LENGTH_LONG).show();
            Intent open = new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    .putExtra(MainActivity.STATE_CURRENT_TAB, 3);
            if (Build.VERSION.SDK_INT >= 34) startActivityAndCollapse(PendingIntent.getActivity(this, 32, open,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
            else startActivityAndCollapse(open);
            return;
        }
        Tile tile = getQsTile();
        if (tile != null) { tile.setState(Tile.STATE_UNAVAILABLE); tile.updateTile(); }
        try {
            Intent start = new Intent(this, HttpService.class);
            if (Build.VERSION.SDK_INT >= 26) startForegroundService(start); else startService(start);
        } catch (RuntimeException e) {
            Toast.makeText(this, getString(R.string.http_tile_start_failed), Toast.LENGTH_LONG).show();
            updateState();
        }
    }
}
