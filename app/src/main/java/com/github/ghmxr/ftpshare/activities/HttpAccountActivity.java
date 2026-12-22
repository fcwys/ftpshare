package com.github.ghmxr.ftpshare.activities;

import android.content.Intent;
import android.os.Bundle;
import android.text.InputType;
import android.view.*;
import android.widget.*;
import androidx.appcompat.app.AlertDialog;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.data.AccountPermissions;
import com.github.ghmxr.ftpshare.ui.AccountPermissionEditor;
import com.github.ghmxr.ftpshare.http.HttpSettings;
import com.github.ghmxr.ftpshare.services.HttpService;
import com.github.ghmxr.ftpshare.utils.StorageAccess;
import com.google.android.material.snackbar.Snackbar;
import org.json.*;
import java.io.File;

/** HTTP account editor with the same form and toolbar actions as the FTP editor. */
public final class HttpAccountActivity extends BaseActivity {
    private HttpSettings settings;
    private JSONObject previous;
    private int index;
    private boolean anonymous, anonymousMode, dirty, saving;
    private String name, password = "", root;
    private AccountPermissions permissions;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        settings = new HttpSettings(this);
        anonymousMode = settings.isAnonymousMode();
        anonymous = getIntent().getBooleanExtra("anonymous", false);
        index = getIntent().getIntExtra("index", -1);
        previous = index < 0 ? null : settings.users().optJSONObject(index);
        name = previous == null ? "" : previous.optString("name");
        root = previous == null ? settings.root() : previous.optString("root");
        permissions = anonymous && anonymousMode ? settings.anonymousPermissions() : HttpSettings.permissions(previous);
        if (state != null) {
            name = state.getString("name", name); password = state.getString("password", ""); root = state.getString("root", root);
            AccountPermissions restored = (AccountPermissions) state.getSerializable("permissions");
            if (restored != null) permissions = restored;
            dirty = state.getBoolean("dirty");
        }
        setContentView(R.layout.activity_account);
        getSupportActionBar().setDisplayHomeAsUpEnabled(true);
        getSupportActionBar().setTitle(anonymous ? R.string.account_anonymous_label : previous == null ? R.string.activity_title_add : R.string.activity_title_edit);
        new AccountPermissionEditor(findViewById(android.R.id.content), permissions, () -> !blocked(), () -> dirty = true);
        findViewById(R.id.account_user).setVisibility(anonymous ? View.GONE : View.VISIBLE);
        findViewById(R.id.account_password).setVisibility(anonymous ? View.GONE : View.VISIBLE);
        findViewById(R.id.account_user).setOnClickListener(v -> editText(false));
        findViewById(R.id.account_password).setOnClickListener(v -> editText(true));
        findViewById(R.id.account_path).setOnClickListener(v -> {
            if (blocked() || !StorageAccess.ensure(this)) return;
            startActivityForResult(new Intent(this, FolderSelectorActivity.class).putExtra(FolderSelectorActivity.Companion.getEXTRA_CURRENT_PATH(), root), 1);
        });
        refresh();
    }
    private void refresh() {
        ((TextView) findViewById(R.id.account_user_value)).setText(name.isEmpty() ? getString(R.string.http_account_user_unset) : name);
        ((TextView) findViewById(R.id.account_password_value)).setText(password.isEmpty() ? previous == null ? getString(R.string.http_account_user_unset) : getString(R.string.http_account_password_kept) : "••••••••");
        ((TextView) findViewById(R.id.account_path_value)).setText(root);
    }
    private boolean blocked() {
        if (anonymousMode != settings.isAnonymousMode() || (!anonymous && anonymousMode)) {
            Snackbar.make(findViewById(android.R.id.content), R.string.http_account_login_mode_required, Snackbar.LENGTH_SHORT).show();
            return true;
        }
        if (!HttpService.running && !HttpService.starting && !saving) return false;
        Snackbar.make(findViewById(android.R.id.content), saving ? R.string.http_account_saving : R.string.http_account_stop_before_edit, Snackbar.LENGTH_SHORT).show(); return true;
    }
    private void editText(boolean secret) {
        if (blocked()) return;
        View box = getLayoutInflater().inflate(R.layout.layout_with_edittext, null);
        EditText input = box.findViewById(R.id.dialog_edittext); input.setSingleLine(true);
        input.setInputType(InputType.TYPE_CLASS_TEXT | (secret ? InputType.TYPE_TEXT_VARIATION_PASSWORD : 0)); input.setText(secret ? password : name);
        new AlertDialog.Builder(this).setTitle(secret ? R.string.account_password : R.string.account_user).setView(box)
                .setNegativeButton(R.string.dialog_button_cancel, null).setPositiveButton(R.string.dialog_button_confirm, (dialog, which) -> {
                    if (blocked()) return;
                    if (secret) password = input.getText().toString(); else name = input.getText().toString().trim(); dirty = true; refresh();
                }).show();
    }
    @Override public boolean onCreateOptionsMenu(Menu menu) {
        getMenuInflater().inflate(R.menu.menu_account, menu);
        menu.findItem(R.id.action_account_delete).setVisible(!anonymousMode && previous != null); return true;
    }
    @Override public boolean onOptionsItemSelected(MenuItem item) {
        if (item.getItemId() == android.R.id.home) { handleBackNavigation(); return true; }
        if (item.getItemId() == R.id.action_account_save) { save(); return true; }
        if (item.getItemId() == R.id.action_account_delete) {
            if (anonymousMode || previous == null) return true;
            if (!blocked()) new AlertDialog.Builder(this).setTitle(R.string.account_delete_title).setMessage(getString(R.string.account_delete_confirm, anonymous ? getString(R.string.account_anonymous_label) : name))
                    .setNegativeButton(R.string.dialog_button_cancel, null).setPositiveButton(R.string.dialog_button_confirm, (dialog, which) -> {
                        if (blocked()) return;
                        JSONArray users = settings.users(); users.remove(index); settings.prefs.edit().putString("users", users.toString()).apply();
                        settings.removeWebSettings(HttpSettings.webSettingsUser(previous));
                        finish();
                    }).show();
            return true;
        }
        return super.onOptionsItemSelected(item);
    }
    private void save() {
        if (blocked()) return;
        if (!new File(root).isDirectory()) { toast(getString(R.string.http_account_shared_folder_missing)); return; }
        if (anonymous && anonymousMode) {
            settings.prefs.edit().putString("root", root).putBoolean("anonymous_upload", permissions.writable)
                    .putBoolean("anonymous_advanced_permissions", permissions.advancedPermissions)
                    .putInt("anonymous_permission_mask", permissions.permissionMask).apply();
            finish(); return;
        }
        JSONArray users = settings.users();
        if (anonymous) {
            for (int i = 0; i < users.length(); i++) if (i != index && HttpSettings.isAnonymousUser(users.optJSONObject(i))) { toast(getString(R.string.http_account_name_exists)); return; }
            try { saveUser(users, HttpSettings.putPermissions(HttpSettings.anonymousUser(root, permissions.writable), permissions)); }
            catch (JSONException e) { toast(getString(R.string.http_account_save_failed)); }
            return;
        }
        if (name.isEmpty() || name.length() > 80 || (previous == null && password.isEmpty())) { toast(getString(R.string.http_account_credentials_required)); return; }
        if (name.equalsIgnoreCase("anonymous")) { toast(getString(R.string.http_account_anonymous_reserved)); return; }
        for (int i = 0; i < users.length(); i++) {
            JSONObject user = users.optJSONObject(i);
            if (i != index && user != null && name.equals(user.optString("name"))) { toast(getString(R.string.http_account_name_exists)); return; }
        }
        saving = true;
        String nextName = name, secret = password, path = root;
        AccountPermissions nextPermissions = permissions.snapshot();
        new Thread(() -> {
            try {
                JSONObject user = HttpSettings.putPermissions(HttpSettings.user(nextName, secret, path, nextPermissions.writable, true, previous), nextPermissions);
                runOnUiThread(() -> {
                    saving = false; if (isFinishing() || isDestroyed() || blocked()) return;
                    try { saveUser(users, user); }
                    catch (JSONException e) { toast(getString(R.string.http_account_save_failed)); }
                });
            } catch (Exception e) { runOnUiThread(() -> { saving = false; if (!isFinishing() && !isDestroyed()) toast(getString(R.string.http_account_save_retry)); }); }
        }, "http-password").start();
    }
    private void saveUser(JSONArray users, JSONObject user) throws JSONException {
        if (blocked()) return;
        if (previous != null && !anonymous) {
            String oldName = HttpSettings.webSettingsUser(previous), newName = user.optString("name");
            if (!oldName.equals(newName)) settings.renameWebSettings(oldName, newName);
        }
        if (index < 0) users.put(user); else users.put(index, user);
        settings.prefs.edit().putString("users", users.toString()).apply(); finish();
    }
    private void toast(String message) { Toast.makeText(this, message, Toast.LENGTH_LONG).show(); }
    @Override public void handleBackNavigation() {
        if (saving) return;
        if (!dirty) { finish(); return; }
        new AlertDialog.Builder(this).setMessage(R.string.http_account_save_changes).setNegativeButton(R.string.http_account_discard_changes, (dialog, which) -> finish()).setNeutralButton(R.string.dialog_button_cancel, null).setPositiveButton(R.string.action_account_save, (dialog, which) -> save()).show();
    }
    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == 1 && resultCode == RESULT_OK && data != null && !blocked()) {
            String selected = data.getStringExtra(FolderSelectorActivity.Companion.getEXTRA_SELECTED_PATH());
            if (selected != null) { root = selected; dirty = true; refresh(); }
        }
    }
    @Override protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state); state.putString("name", name); state.putString("password", password); state.putString("root", root); state.putSerializable("permissions", permissions.snapshot()); state.putBoolean("dirty", dirty);
    }
}
