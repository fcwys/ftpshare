package com.github.ghmxr.ftpshare.activities;

import android.content.Intent;
import android.os.Bundle;
import android.view.*;
import android.widget.*;
import androidx.appcompat.app.AlertDialog;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.data.AccountPermissions;
import com.github.ghmxr.ftpshare.http.HttpSettings;
import com.github.ghmxr.ftpshare.services.HttpService;
import com.google.android.material.snackbar.Snackbar;
import org.json.*;

/** Uses the FTP account menu and account rows while retaining independent HTTP accounts. */
public final class HttpServiceAccountActivity extends BaseActivity {
    private HttpSettings settings;
    private ListView list;
    private JSONArray users;
    private boolean anonymousMode;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        settings = new HttpSettings(this);
        setContentView(R.layout.fragment_account);
        getSupportActionBar().setDisplayHomeAsUpEnabled(true);
        getSupportActionBar().setTitle(R.string.item_account_settings);
        list = findViewById(R.id.view_user_list);
        list.setVisibility(View.VISIBLE);
        list.setOnItemClickListener((parent, view, position, id) -> {
            if (blocked()) return;
            startActivity(new Intent(this, HttpAccountActivity.class)
                    .putExtra("anonymous", anonymousMode || HttpSettings.isAnonymousUser(users.optJSONObject(position)))
                    .putExtra("index", anonymousMode ? -1 : position));
        });
    }
    private boolean blocked() {
        if (!HttpService.running && !HttpService.starting) return false;
        Snackbar.make(findViewById(android.R.id.content), R.string.http_account_stop_before_edit, Snackbar.LENGTH_SHORT).show();
        return true;
    }
    @Override protected void onResume() { super.onResume(); refresh(); }
    private void refresh() {
        users = settings.users(); anonymousMode = settings.isAnonymousMode();
        list.setAdapter(new BaseAdapter() {
            public int getCount() { return anonymousMode ? 1 : users.length(); }
            public Object getItem(int position) { return anonymousMode ? null : users.optJSONObject(position); }
            public long getItemId(int position) { return position; }
            public View getView(int position, View recycled, ViewGroup parent) {
                View row = recycled == null ? getLayoutInflater().inflate(R.layout.item_account, parent, false) : recycled;
                JSONObject user = (JSONObject) getItem(position);
                ((TextView) row.findViewById(R.id.text_account)).setText(user == null || HttpSettings.isAnonymousUser(user) ? getString(R.string.account_anonymous_label) : user.optString("name"));
                ((TextView) row.findViewById(R.id.text_path)).setText(user == null ? settings.root() : user.optString("root"));
                AccountPermissions permissions = user == null ? settings.anonymousPermissions() : HttpSettings.permissions(user);
                ((TextView) row.findViewById(R.id.text_writable)).setText(permissions.advancedPermissions ? getString(R.string.account_permission_custom)
                        : permissions.writable ? getString(R.string.http_account_read_upload) : getString(R.string.http_account_readonly));
                return row;
            }
        });
        findViewById(R.id.add_user_att).setVisibility(users.length() == 0 && !anonymousMode ? View.VISIBLE : View.GONE);
        invalidateOptionsMenu();
    }
    @Override public boolean onCreateOptionsMenu(Menu menu) { getMenuInflater().inflate(R.menu.menu_service_account, menu); return true; }
    @Override public boolean onPrepareOptionsMenu(Menu menu) {
        menu.findItem(R.id.action_main_add).setVisible(!anonymousMode);
        menu.findItem(R.id.action_main_anonymous_switch).setTitle(anonymousMode ? R.string.action_main_anonymous_opened : R.string.action_main_anonymous_closed);
        return super.onPrepareOptionsMenu(menu);
    }
    @Override public boolean onOptionsItemSelected(MenuItem item) {
        if (item.getItemId() == android.R.id.home) { handleBackNavigation(); return true; }
        if (item.getItemId() == R.id.action_main_add) {
            if (blocked() || settings.isAnonymousMode()) return true;
            String[] choices = settings.hasAnonymousUser() ? new String[]{getString(R.string.account_add_regular)}
                    : new String[]{getString(R.string.account_add_regular), getString(R.string.account_add_anonymous)};
            new AlertDialog.Builder(this).setTitle(R.string.action_main_add).setItems(choices, (dialog, which) -> {
                if (!blocked() && !settings.isAnonymousMode()) startActivity(new Intent(this, HttpAccountActivity.class).putExtra("anonymous", which == 1));
            }).show();
            return true;
        }
        if (item.getItemId() == R.id.action_main_anonymous_switch) {
            if (!blocked()) { settings.prefs.edit().putBoolean("anonymous", !settings.isAnonymousMode()).apply(); refresh(); }
            return true;
        }
        return super.onOptionsItemSelected(item);
    }
}
