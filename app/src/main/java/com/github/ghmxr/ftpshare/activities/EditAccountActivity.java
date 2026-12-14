package com.github.ghmxr.ftpshare.activities;

import android.os.Bundle;
import android.view.KeyEvent;
import android.view.Menu;
import android.view.MenuItem;
import android.widget.Toast;

import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;

import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.data.AccountItem;
import com.github.ghmxr.ftpshare.services.FtpService;
import com.github.ghmxr.ftpshare.utils.MySQLiteOpenHelper;
import com.google.android.material.snackbar.Snackbar;

public class EditAccountActivity extends AccountActivity {

    public static final String EXTRA_SERIALIZED_ACCOUNT_ITEM = "account_item";

    @Override
    public void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            getSupportActionBar().setTitle(getResources().getString(R.string.activity_title_edit));
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @Override
    public void initializeAccountItem() {
        try {
            item = (AccountItem) getIntent().getSerializableExtra(EXTRA_SERIALIZED_ACCOUNT_ITEM);
        } catch (Exception e) {
            e.printStackTrace();
            Toast.makeText(this, e.toString(), Toast.LENGTH_SHORT).show();
            finish();
        }
    }

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        getMenuInflater().inflate(R.menu.menu_account, menu);
        return super.onCreateOptionsMenu(menu);
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        int viewId = item.getItemId();
        if (viewId == R.id.action_account_save) {
            saveConfiguration();
            return true;
        } else if (viewId == R.id.action_account_delete) {
            if (FtpService.isFTPServiceRunning()) {
                Snackbar.make(findViewById(android.R.id.content), getResources().getString(R.string.attention_ftp_is_running), Snackbar.LENGTH_SHORT).show();
                return true;
            }
            new AlertDialog.Builder(this)
                    .setTitle(R.string.account_delete_title)
                    .setMessage(getString(R.string.account_delete_confirm, this.item.account))
                    .setNegativeButton(R.string.dialog_button_cancel, null)
                    .setPositiveButton(R.string.dialog_button_confirm, (dialog, which) -> {
                        if (FtpService.isFTPServiceRunning()) {
                            Snackbar.make(findViewById(android.R.id.content), R.string.attention_ftp_is_running, Snackbar.LENGTH_SHORT).show();
                            return;
                        }
                        if (deleteRow(this.item.id) <= 0) {
                            Toast.makeText(this, R.string.account_delete_failed, Toast.LENGTH_SHORT).show();
                            return;
                        }
                        setResult(RESULT_OK);
                        finish();
                    }).show();
            return true;
        }
        return super.onOptionsItemSelected(item);
    }

    @Override
    public void handleBackNavigation() {
        checkChangesAndExit();
    }

    private long deleteRow(long id) {
        try {
            return MySQLiteOpenHelper.deleteRow(this, id);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return -1;
    }

}
