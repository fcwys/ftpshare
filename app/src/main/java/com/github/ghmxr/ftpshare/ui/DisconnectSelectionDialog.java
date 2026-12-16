package com.github.ghmxr.ftpshare.ui;

import android.content.Context;
import android.content.DialogInterface;
import android.content.SharedPreferences;
import android.text.TextUtils;
import android.view.LayoutInflater;
import android.view.View;
import android.widget.EditText;
import android.widget.RadioButton;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.appcompat.app.AlertDialog;

import com.github.ghmxr.ftpshare.Constants;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.activities.MainActivity;
import com.github.ghmxr.ftpshare.services.FtpService;
import com.github.ghmxr.ftpshare.utils.CommonUtils;

public class DisconnectSelectionDialog extends AlertDialog implements View.OnClickListener {

    private RadioButton ra_none, ra_wifi, ra_ap, ra_time, ra_idle;
    private EditText editText_time, editText_idle;
    private int selection = -1;
    private final boolean http;
    private final SharedPreferences preferences;

    public DisconnectSelectionDialog(@NonNull Context context) {
        this(context, false);
    }

    public DisconnectSelectionDialog(@NonNull Context context, boolean http) {
        super(context);
        this.http = http;
        preferences = http ? new com.github.ghmxr.ftpshare.http.HttpSettings(context).prefs : CommonUtils.getSettingSharedPreferences(context);
        View dialogView = LayoutInflater.from(context).inflate(R.layout.layout_dialog_disconnection, null);
        setView(dialogView);
        ra_none = dialogView.findViewById(R.id.dialog_disconnection_none);
        ra_wifi = dialogView.findViewById(R.id.dialog_disconnection_wifi);
        ra_ap = dialogView.findViewById(R.id.dialog_disconnection_ap);
        ra_time = dialogView.findViewById(R.id.dialog_disconnect_time);
        if (http) ra_time.setText(R.string.setting_disconnect_http_time);
        editText_time = dialogView.findViewById(R.id.dialog_disconnect_time_edit);
        ra_idle = dialogView.findViewById(R.id.dialog_disconnect_idle);
        editText_idle = dialogView.findViewById(R.id.dialog_disconnect_idle_edit);
        setTitle(http ? context.getString(R.string.setting_disconnect_http) : context.getString(R.string.setting_disconnect));
        setButton(AlertDialog.BUTTON_POSITIVE, getContext().getResources().getString(R.string.dialog_button_confirm), (DialogInterface.OnClickListener) null);
        setButton(AlertDialog.BUTTON_NEGATIVE, getContext().getResources().getString(R.string.dialog_button_cancel), new DialogInterface.OnClickListener() {
            @Override
            public void onClick(DialogInterface dialog, int which) {

            }
        });
    }

    @Override
    public void onClick(View v) {
        int viewId = v.getId();
        if (viewId == R.id.dialog_disconnection_none) {
            selection = Constants.PreferenceConsts.AUTO_STOP_NONE;
        } else if (viewId == R.id.dialog_disconnection_wifi) {
            selection = Constants.PreferenceConsts.AUTO_STOP_WIFI_DISCONNECTED;
        } else if (viewId == R.id.dialog_disconnection_ap) {
            selection = Constants.PreferenceConsts.AUTO_STOP_AP_DISCONNECTED;
        } else if (viewId == R.id.dialog_disconnect_time) {
            selection = Constants.PreferenceConsts.AUTO_STOP_TIME_COUNT;
        } else if (viewId == R.id.dialog_disconnect_idle) {
            selection = Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE;
        }
        refreshViews();
    }

    @Override
    public void show() {
        super.show();
        selection = preferences.getInt(Constants.PreferenceConsts.AUTO_STOP, Constants.PreferenceConsts.AUTO_STOP_DEFAULT);
        ra_time.setOnClickListener(this);
        ra_idle.setOnClickListener(this);
        ra_ap.setOnClickListener(this);
        ra_wifi.setOnClickListener(this);
        ra_none.setOnClickListener(this);
        SharedPreferences settings = preferences;
        editText_time.setText(String.valueOf(settings.getInt(Constants.PreferenceConsts.AUTO_STOP_VALUE,
                Constants.PreferenceConsts.AUTO_STOP_VALUE_DEFAULT)));
        editText_idle.setText(String.valueOf(settings.getInt(Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE_VALUE,
                Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE_VALUE_DEFAULT)));
        getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                SharedPreferences.Editor editor = preferences.edit();
                if (selection == Constants.PreferenceConsts.AUTO_STOP_TIME_COUNT
                        || selection == Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE) {
                    boolean idle = selection == Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE;
                    final String value = (idle ? editText_idle : editText_time).getText().toString();
                    if (TextUtils.isEmpty(value)) {
                        Toast.makeText(getContext(), getContext().getResources().getString(R.string.toast_invalid_value), Toast.LENGTH_SHORT).show();
                        return;
                    }
                    int seconds;
                    try {
                        seconds = Integer.parseInt(value);
                    } catch (Exception e) {
                        e.printStackTrace();
                        Toast.makeText(getContext(), getContext().getResources().getString(R.string.toast_invalid_value), Toast.LENGTH_SHORT).show();
                        return;
                    }
                    if (seconds <= 0) {
                        Toast.makeText(getContext(), getContext().getResources().getString(R.string.toast_invalid_value), Toast.LENGTH_SHORT).show();
                        return;
                    }
                    editor.putInt(idle ? Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE_VALUE
                            : Constants.PreferenceConsts.AUTO_STOP_VALUE, seconds);
                }
                editor.putInt(Constants.PreferenceConsts.AUTO_STOP, selection);
                editor.apply();
                if (http) com.github.ghmxr.ftpshare.services.HttpService.refreshAutoDisconnectSettings();
                else FtpService.refreshAutoDisconnectSettings();
                cancel();
                if (MainActivity.mainActivity != null)
                    MainActivity.mainActivity.refreshDisconnectView();
            }
        });
        refreshViews();
    }

    private void refreshViews() {
        ra_none.setChecked(selection == Constants.PreferenceConsts.AUTO_STOP_NONE);
        ra_wifi.setChecked(selection == Constants.PreferenceConsts.AUTO_STOP_WIFI_DISCONNECTED);
        ra_ap.setChecked(selection == Constants.PreferenceConsts.AUTO_STOP_AP_DISCONNECTED);
        final boolean isTime = selection == Constants.PreferenceConsts.AUTO_STOP_TIME_COUNT;
        ra_time.setChecked(isTime);
        editText_time.setEnabled(isTime);
        final boolean isIdle = selection == Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE;
        ra_idle.setChecked(isIdle);
        editText_idle.setEnabled(isIdle);
    }
}
