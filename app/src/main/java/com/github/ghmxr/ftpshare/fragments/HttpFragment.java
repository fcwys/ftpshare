package com.github.ghmxr.ftpshare.fragments;

import android.content.*;
import android.os.*;
import android.text.InputType;
import android.view.*;
import android.widget.*;
import androidx.appcompat.app.AlertDialog;
import androidx.fragment.app.Fragment;
import androidx.appcompat.widget.SwitchCompat;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.http.*;
import com.github.ghmxr.ftpshare.services.HttpService;
import com.github.ghmxr.ftpshare.ui.RadioSelectionDialog;
import com.github.ghmxr.ftpshare.utils.*;

/** Independent HTTP configuration and account editor, available directly from the bottom bar. */
public final class HttpFragment extends Fragment {
    private HttpSettings settings;
    private LinearLayout content;
    private View addressRow;
    private View errorRow;
    private TextView accountSummary;
    private TextView status;
    private SwitchCompat toggle;
    private boolean serviceTransitionPending;
    private boolean serviceTransitionTarget;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable refresh = new Runnable() {
        @Override public void run() { if (isAdded() && status != null) { refreshStatus(); handler.postDelayed(this, 1000); } }
    };
    @Override public View onCreateView(LayoutInflater inflater, ViewGroup parent, Bundle state) {
        settings = new HttpSettings(requireContext());
        return createSettingsView();
    }
    private ScrollView createSettingsView() {
        ScrollView scroll = new ScrollView(requireContext());
        scroll.setOverScrollMode(View.OVER_SCROLL_NEVER);
        content = column(); scroll.addView(content);
        toggle = new SwitchCompat(requireContext());
        status = row(content, getString(R.string.http_service_enable), "", toggle, this::toggleService);
        row(content, getString(R.string.http_start_error_details), "", null, this::showStartupError);
        errorRow = content.getChildAt(content.getChildCount() - 1);
        row(content, getString(R.string.http_port), Integer.toString(settings.port()), null, () -> editSetting(getString(R.string.http_port), "port", Integer.toString(settings.port()), true));
        row(content, getString(R.string.http_allowed_networks), settings.networks().isEmpty() ? getString(R.string.http_all_networks) : settings.networks(), null,
                () -> editSetting(getString(R.string.http_allowed_networks), "networks", settings.networks(), false));
        row(content, getString(R.string.http_default_view), settings.defaultView().equals("grid") ? getString(R.string.http_view_grid) : getString(R.string.http_view_list), null,
                () -> new RadioSelectionDialog<>(requireContext(), getString(R.string.http_default_view),
                        new String[]{getString(R.string.http_view_list), getString(R.string.http_view_grid)},
                        new String[]{"list", "grid"},
                        "grid".equals(settings.defaultView()) ? "grid" : "list",
                        (selection, value) -> {
                            stopForChange(); settings.prefs.edit().putString("view", value).apply(); rebuild();
                        }).show());
        long uploadBytes = settings.maxUploadBytes();
        java.text.NumberFormat sizeFormat = java.text.NumberFormat.getNumberInstance(java.util.Locale.getDefault());
        sizeFormat.setMaximumFractionDigits(2);
        String uploadSize = uploadBytes == 0 ? getString(R.string.http_upload_unlimited)
                : sizeFormat.format(uploadBytes / (uploadBytes >= 1_000_000_000L ? 1_000_000_000d : 1_000_000d))
                + (uploadBytes >= 1_000_000_000L ? "GB" : "MB");
        row(content, getString(R.string.http_upload_limit), getString(R.string.http_upload_limit_summary, uploadSize), null, this::editUploadLimit);
        settingCheck(getString(R.string.http_document_preview), getString(R.string.http_document_preview_summary), "document_preview", true);
        settingCheck(getString(R.string.http_thumbnails), getString(R.string.http_thumbnails_summary), "thumbnails", true);
        settingCheck(getString(R.string.http_zip_download), getString(R.string.http_zip_summary), "zip", true);
        CheckBox https = new CheckBox(requireContext()); https.setChecked(settings.https());
        row(content, getString(R.string.http_https), settings.https() ? getString(R.string.http_https_on) : getString(R.string.http_https_off), https, () -> {
            if (settings.https()) { stopForChange(); settings.prefs.edit().putBoolean("https",false).apply(); rebuild(); }
            else new AlertDialog.Builder(requireContext()).setTitle(R.string.http_https)
                    .setMessage(R.string.http_https_warning)
                    .setNegativeButton(R.string.dialog_button_cancel,null).setPositiveButton(R.string.http_enable,(dialog,which)->{ stopForChange(); settings.prefs.edit().putBoolean("https",true).apply(); rebuild(); }).show();
        });
        if (settings.https()) row(content,getString(R.string.http_https_certificate),settings.prefs.contains("tls_certificate") ? getString(R.string.http_custom_certificate) : getString(R.string.http_self_signed_certificate),null,this::certificateMenu);
        CheckBox wake = new CheckBox(requireContext());
        wake.setChecked(settings.prefs.getBoolean("wake_lock", true));
        row(content, getString(R.string.item_wakelock), getString(R.string.item_http_wakelock_att), wake, () -> {
            boolean enabled = !wake.isChecked();
            settings.prefs.edit().putBoolean("wake_lock", enabled).apply();
            wake.setChecked(enabled);
            HttpService.refreshWakeLockSettings();
        });
        accountSummary = row(content, getString(R.string.item_account_settings), "", null,
                () -> startActivity(new Intent(requireContext(), com.github.ghmxr.ftpshare.activities.HttpServiceAccountActivity.class)));
        row(content, getString(R.string.item_http_addresses), getString(R.string.item_http_addresses_att), null, () -> {
            if (HttpService.running) new com.github.ghmxr.ftpshare.ui.HttpAddressesDialog(requireContext()).show();
        }, false);
        addressRow = content.getChildAt(content.getChildCount() - 1);
        refreshStatus();
        return scroll;
    }
    private void toggleService() {
        if (serviceTransitionPending) return;
        if (HttpService.running || HttpService.starting) {
            serviceTransitionPending = true;
            serviceTransitionTarget = false;
            refreshStatus();
            requireContext().stopService(new Intent(requireContext(), HttpService.class));
        } else if (StorageAccess.ensure(requireActivity())) {
            serviceTransitionPending = true;
            serviceTransitionTarget = true;
            refreshStatus();
            NotificationAccess.requestIfNeeded(requireActivity());
            Intent intent = new Intent(requireContext(), HttpService.class);
            try { if (Build.VERSION.SDK_INT >= 26) requireContext().startForegroundService(intent); else requireContext().startService(intent); }
            catch (RuntimeException e) {
                serviceTransitionPending = false;
                toast(getString(R.string.http_service_start_error, e.getMessage()));
                refreshStatus();
            }
        }
    }
    private void rebuild() {
        if (getView() instanceof ScrollView) {
            ScrollView scroll = (ScrollView) getView();
            int position = scroll.getScrollY();
            View replacement = createSettingsView();
            View inner = ((ScrollView) replacement).getChildAt(0);
            ((ScrollView) replacement).removeView(inner); scroll.removeAllViews(); scroll.addView(inner);
            scroll.post(() -> scroll.scrollTo(0, position));
        }
    }
    private void editSetting(String title, String key, String value, boolean number) {
        View box = getLayoutInflater().inflate(number ? R.layout.layout_with_edittext : R.layout.layout_allowed_networks, null);
        EditText input = box.findViewById(R.id.dialog_edittext);
        input.setSingleLine(true); input.setText(value);
        input.setInputType(number ? InputType.TYPE_CLASS_NUMBER : InputType.TYPE_CLASS_TEXT);
        AlertDialog.Builder builder = new AlertDialog.Builder(requireContext()).setTitle(title).setView(box)
                .setPositiveButton(R.string.dialog_button_confirm, null).setNegativeButton(R.string.dialog_button_cancel, null);
        AlertDialog dialog = builder.create();
        dialog.setOnShowListener(d -> dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(v -> {
            try {
                String next = input.getText().toString().trim();
                SharedPreferences.Editor editor = settings.prefs.edit();
                if (number) { int port = Integer.parseInt(next); if (port < 1 || port > 65535) throw new IllegalArgumentException(); editor.putInt(key, port); }
                else { HttpFileServer.validateNetworks(next); editor.putString(key, next); }
                stopForChange(); editor.apply(); dialog.dismiss(); rebuild();
            } catch (Exception e) { toast(number ? getString(R.string.http_port_invalid) : getString(R.string.http_network_invalid)); }
        })); dialog.show();
    }
    private void editUploadLimit() {
        View box = LayoutInflater.from(requireContext()).inflate(R.layout.layout_allowed_networks, null);
        ((TextView) ((LinearLayout) box).getChildAt(0)).setText(R.string.http_upload_limit_hint);
        EditText input = box.findViewById(R.id.dialog_edittext);
        input.setSingleLine(true); input.setInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_DECIMAL);
        input.setHint("GB");
        input.setText(java.math.BigDecimal.valueOf(settings.maxUploadBytes(), 9)
                .setScale(3, java.math.RoundingMode.CEILING).stripTrailingZeros().toPlainString());
        input.setFilters(new android.text.InputFilter[]{(source, start, end, dest, dstart, dend) -> {
            String next = dest.subSequence(0, dstart).toString() + source.subSequence(start, end)
                    + dest.subSequence(dend, dest.length());
            return next.matches("\\d*(\\.\\d{0,3})?") ? null : "";
        }});
        AlertDialog dialog = new AlertDialog.Builder(requireContext()).setTitle(R.string.http_upload_limit)
                .setView(box)
                .setPositiveButton(R.string.dialog_button_confirm, null)
                .setNegativeButton(R.string.dialog_button_cancel, null).create();
        dialog.setOnShowListener(d -> dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(v -> {
            try {
                long bytes = HttpSettings.parseUploadLimitBytes(input.getText().toString());
                stopForChange(); settings.prefs.edit().putLong("upload_limit_bytes", bytes).remove("upload_limit_mib").apply();
                dialog.dismiss(); rebuild();
            } catch (IllegalArgumentException | ArithmeticException e) { input.setError(getString(R.string.http_upload_limit_invalid)); }
        }));
        dialog.show();
    }
    private void settingCheck(String title, String subtitle, String key, boolean fallback) {
        CheckBox check = new CheckBox(requireContext()); check.setChecked(settings.prefs.getBoolean(key, fallback));
        row(content, title, subtitle, check, () -> {
            stopForChange(); check.setChecked(!check.isChecked()); settings.prefs.edit().putBoolean(key, check.isChecked()).apply();
        });
    }
    private TextView row(LinearLayout parent, String title, String subtitle, View control, Runnable action) {
        return row(parent, title, subtitle, control, action, true);
    }
    private TextView row(LinearLayout parent, String title, String subtitle, View control, Runnable action, boolean showDivider) {
        LinearLayout wrapper = column();
        LinearLayout line = new LinearLayout(requireContext()); line.setGravity(Gravity.CENTER_VERTICAL);
        // Include the divider, when present, in the shared row height.
        line.setMinimumHeight(getResources().getDimensionPixelSize(R.dimen.settings_row_min_height) - (showDivider ? 1 : 0));
        int verticalPadding = getResources().getDimensionPixelSize(R.dimen.settings_row_vertical_padding);
        line.setPadding(dp(20), verticalPadding, dp(15), verticalPadding);
        android.util.TypedValue background = new android.util.TypedValue(); requireContext().getTheme().resolveAttribute(android.R.attr.selectableItemBackground, background, true);
        line.setBackgroundResource(background.resourceId); line.setOnClickListener(v -> action.run()); line.setFocusable(true);
        LinearLayout labels = column();
        TextView heading = new TextView(requireContext()); heading.setText(title); heading.setTextSize(15); heading.setTextColor(androidx.core.content.ContextCompat.getColor(requireContext(), R.color.color_text_dark)); labels.addView(heading);
        TextView description = new TextView(requireContext()); description.setText(subtitle); description.setTextSize(12); labels.addView(description);
        line.addView(labels, new LinearLayout.LayoutParams(0, -2, 1));
        if (control == null) { ImageView arrow = new ImageView(requireContext()); arrow.setImageResource(R.drawable.arrow_right); LinearLayout.LayoutParams size = new LinearLayout.LayoutParams(dp(15), dp(15)); size.setMargins(dp(15), 0, dp(10), 0); line.addView(arrow, size); }
        else { control.setClickable(false); control.setFocusable(false); line.addView(control); }
        wrapper.addView(line);
        if (showDivider) {
            View divider = new View(requireContext()); divider.setBackgroundResource(R.color.color_dividing_line);
            wrapper.addView(divider, new LinearLayout.LayoutParams(-1, 1));
        }
        parent.addView(wrapper);
        return description;
    }
    private void stopForChange() {
        boolean restart = HttpService.running || HttpService.starting;
        if (!restart) return;
        Context app = requireContext().getApplicationContext();
        requireContext().stopService(new Intent(requireContext(), HttpService.class));
        long deadline = android.os.SystemClock.uptimeMillis() + 5000L;
        Runnable restartWhenStopped = new Runnable() {
            @Override public void run() {
                if (!isAdded() || !StorageAccess.hasAccess(app)) return;
                if (HttpService.running || HttpService.starting) {
                    if (android.os.SystemClock.uptimeMillis() < deadline) handler.postDelayed(this, 100L);
                    return;
                }
                Intent start = new Intent(app, HttpService.class);
                if (Build.VERSION.SDK_INT >= 26) app.startForegroundService(start); else app.startService(start);
            }
        };
        handler.post(restartWhenStopped);
    }
    private void refreshStatus() {
        boolean running = HttpService.running;
        boolean starting = HttpService.starting;
        if (serviceTransitionPending && (serviceTransitionTarget && running
                || serviceTransitionTarget && !starting && HttpService.error != null
                || !serviceTransitionTarget && !running && !starting)) serviceTransitionPending = false;
        status.setText(serviceTransitionPending
                ? getString(serviceTransitionTarget ? R.string.http_service_starting : R.string.http_service_stopping)
                : starting ? getString(R.string.http_service_starting)
                : running ? getString(R.string.http_service_running_head, HttpService.getDisplayAddress(requireContext()))
                : HttpService.error == null ? getString(R.string.http_service_stopped) : HttpService.error);
        toggle.setChecked(serviceTransitionPending ? serviceTransitionTarget : running || starting);
        toggle.setEnabled(!serviceTransitionPending);
        errorRow.setVisibility(HttpService.errorDetails == null ? View.GONE : View.VISIBLE);
        if (com.github.ghmxr.ftpshare.activities.MainActivity.mainActivity != null) com.github.ghmxr.ftpshare.activities.MainActivity.mainActivity.refreshDisconnectView();
        addressRow.setVisibility(running ? View.VISIBLE : View.GONE);
        accountSummary.setText(settings.isAnonymousMode()
                ? R.string.item_account_settings_anonymous_mode : R.string.item_account_settings_login_mode);
    }
    private void showStartupError() {
        String details = HttpService.errorDetails;
        if (details == null) return;
        new AlertDialog.Builder(requireContext()).setTitle(R.string.http_start_error_details).setMessage(details)
                .setPositiveButton(android.R.string.copy, (dialog, which) -> {
                    ClipboardManager clipboard = (ClipboardManager) requireContext().getSystemService(Context.CLIPBOARD_SERVICE);
                    clipboard.setPrimaryClip(ClipData.newPlainText(getString(R.string.http_start_error_details), details));
                    toast(getString(R.string.attention_clipboard));
                }).setNegativeButton(android.R.string.ok, null).show();
    }
    private String pendingCertificate;
    private boolean importing;
    private void certificateMenu() {
        if (importing) { toast(getString(R.string.http_importing_certificate)); return; }
        new AlertDialog.Builder(requireContext()).setTitle(R.string.http_https_certificate)
                .setItems(new String[]{getString(R.string.http_certificate_menu_self_signed), getString(R.string.http_certificate_menu_import)},(dialog,which)->{
                    if (which == 0) { stopForChange(); settings.prefs.edit().remove("tls_certificate").remove("tls_key").apply(); rebuild(); }
                    else pickPem(71);
                }).setNegativeButton(R.string.dialog_button_cancel,null).show();
    }
    private void pickPem(int request) {
        Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE);
        try { startActivityForResult(pick,request); } catch (RuntimeException e) { toast(getString(R.string.http_certificate_picker_error)); }
    }
    @Override public void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request,result,data);
        if ((request != 71 && request != 72) || result != android.app.Activity.RESULT_OK || data == null || data.getData() == null) { pendingCertificate = null; return; }
        android.content.Context context = requireContext().getApplicationContext();
        String certificate = pendingCertificate;
        importing = true;
        new Thread(()->{
            try {
                java.io.ByteArrayOutputStream bytes = new java.io.ByteArrayOutputStream();
                try(java.io.InputStream input = context.getContentResolver().openInputStream(data.getData())) {
                    if (input == null) throw new java.io.IOException(context.getString(R.string.http_certificate_read_error));
                    byte[] buffer = new byte[8192]; int n;
                    while ((n=input.read(buffer)) != -1) { if (bytes.size()+n > 256*1024) throw new java.io.IOException(context.getString(R.string.http_certificate_too_large)); bytes.write(buffer,0,n); }
                }
                String pem = new String(bytes.toByteArray(),java.nio.charset.StandardCharsets.US_ASCII);
                if (request == 72) { if (certificate == null) throw new java.io.IOException(context.getString(R.string.http_certificate_reimport)); HttpTls.fromPem(certificate,pem); }
                handler.post(()->{
                    importing = false; if (!isAdded()) return;
                    if (request == 71) { pendingCertificate = pem; toast(getString(R.string.http_certificate_pick_key)); pickPem(72); }
                    else { stopForChange(); settings.prefs.edit().putString("tls_certificate",certificate).putString("tls_key",pem).apply(); pendingCertificate = null; toast(getString(R.string.http_certificate_import_success)); rebuild(); }
                });
            } catch(Exception e) { handler.post(()->{ importing = false; pendingCertificate = null; if (isAdded()) toast(getString(R.string.http_certificate_import_error)); }); }
        },"http-certificate").start();
    }
    private LinearLayout column() { LinearLayout layout = new LinearLayout(requireContext()); layout.setOrientation(LinearLayout.VERTICAL); return layout; }
    private TextView text(LinearLayout parent, String value, int size) {
        TextView label = new TextView(requireContext()); label.setText(value); label.setTextSize(size); label.setPadding(0, dp(14), 0, dp(6)); parent.addView(label); return label;
    }
    private int dp(int value) { return (int) (value * getResources().getDisplayMetrics().density); }
    private void toast(String text) { Toast.makeText(requireContext(), text, Toast.LENGTH_LONG).show(); }
    @Override public void onResume() { super.onResume(); if (status != null) refreshStatus(); handler.post(refresh); }
    @Override public void onPause() { handler.removeCallbacks(refresh); super.onPause(); }
    @Override public void onDestroyView() { handler.removeCallbacks(refresh); status = null; super.onDestroyView(); }
}
