package com.github.ghmxr.ftpshare.activities;

import android.Manifest;
import android.content.DialogInterface;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.method.PasswordTransformationMethod;
import android.text.method.SingleLineTransformationMethod;
import android.view.KeyEvent;
import android.view.LayoutInflater;
import android.view.MenuItem;
import android.view.View;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;

import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;
import androidx.core.content.PermissionChecker;

import com.github.ghmxr.ftpshare.Constants;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.data.AccountItem;
import com.github.ghmxr.ftpshare.services.FtpService;
import com.github.ghmxr.ftpshare.utils.MySQLiteOpenHelper;
import com.google.android.material.snackbar.Snackbar;

public abstract class AccountActivity extends BaseActivity {
    public AccountItem item;
    public TextView tv_account, tv_password, tv_path;
    public CheckBox cb_writable;
    String checkString;

    @Override
    public void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_account);
        try {
            getSupportActionBar().setDisplayHomeAsUpEnabled(true);
        } catch (Exception e) {
            e.printStackTrace();
        }
        tv_account = findViewById(R.id.account_user_value);
        tv_password = findViewById(R.id.account_password_value);
        tv_path = findViewById(R.id.account_path_value);
        cb_writable = findViewById(R.id.account_writable_cb);
        initializeAccountItem();
        try {
            if (item == null) item = new AccountItem();
            if (savedInstanceState != null) {
                AccountItem restored = (AccountItem) savedInstanceState.getSerializable("account_edit");
                if (restored != null) item = restored;
            }
            checkString = savedInstanceState == null ? item.toString()
                    : savedInstanceState.getString("account_original", item.toString());
            tv_account.setText(item.account);
            tv_password.setText(getPasswordDisplayValue(item.password));
            tv_path.setText(item.path);
            cb_writable.setChecked(item.writable);
            new com.github.ghmxr.ftpshare.ui.AccountPermissionEditor(
                    findViewById(android.R.id.content), item, () -> true, () -> { });
            refreshAccountType();

            findViewById(R.id.account_user).setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    View dialogView = LayoutInflater.from(AccountActivity.this).inflate(R.layout.layout_with_edittext, null);
                    final EditText editText = dialogView.findViewById(R.id.dialog_edittext);
                    editText.setText(item.account);
                    editText.setHint(getResources().getString(R.string.account_user_dialog_edittext_hint));
                    final AlertDialog dialog = new AlertDialog.Builder(AccountActivity.this)
                            .setTitle(getResources().getString(R.string.account_user_dialog_title))
                            .setView(dialogView)
                            .setPositiveButton(getResources().getString(R.string.dialog_button_confirm), null)
                            .setNegativeButton(getResources().getString(R.string.dialog_button_cancel), new DialogInterface.OnClickListener() {
                                @Override
                                public void onClick(DialogInterface dialog, int which) {

                                }
                            })
                            .show();
                    dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(new View.OnClickListener() {
                        @Override
                        public void onClick(View v) {
                            item.account = editText.getText().toString().trim();
                            if (item.account.equalsIgnoreCase(Constants.FTPConsts.NAME_ANONYMOUS)) {
                                item.account = Constants.FTPConsts.NAME_ANONYMOUS;
                                item.password = "";
                            }
                            dialog.cancel();
                            tv_account.setText(item.account);
                            refreshAccountType();
                        }
                    });
                }
            });

            findViewById(R.id.account_password).setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    View dialogView = LayoutInflater.from(AccountActivity.this).inflate(R.layout.layout_with_edittext, null);
                    final EditText editText = dialogView.findViewById(R.id.dialog_edittext);
                    editText.setText(item.password);
                    editText.setTransformationMethod(PasswordTransformationMethod.getInstance());
                    editText.setTag(true);
                    editText.setHint(getResources().getString(R.string.account_password_dialog_edittext_hint));
                    final AlertDialog dialog = new AlertDialog.Builder(AccountActivity.this)
                            .setTitle(getResources().getString(R.string.account_password_dialog_title))
                            .setView(dialogView)
                            .setPositiveButton(getResources().getString(R.string.dialog_button_confirm), null)
                            .setNegativeButton(getResources().getString(R.string.dialog_button_cancel), new DialogInterface.OnClickListener() {
                                @Override
                                public void onClick(DialogInterface dialog, int which) {

                                }
                            })
                            .setNeutralButton(getResources().getString(R.string.dialog_button_show_password), null)
                            .show();
                    dialog.getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener(new View.OnClickListener() {
                        @Override
                        public void onClick(View v) {
                            try {
                                Boolean b = (Boolean) editText.getTag();
                                editText.setTransformationMethod(b ? SingleLineTransformationMethod.getInstance() : PasswordTransformationMethod.getInstance());
                                editText.setTag(!b);
                            } catch (Exception e) {
                            }
                        }
                    });
                    dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(new View.OnClickListener() {
                        @Override
                        public void onClick(View v) {
                            item.password = editText.getText().toString().trim();
                            dialog.cancel();
                            tv_password.setText(getPasswordDisplayValue(item.password));
                        }
                    });
                }
            });

            findViewById(R.id.account_path).setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    if (!com.github.ghmxr.ftpshare.utils.StorageAccess.ensure(AccountActivity.this)) return;
                   /*DialogOfFolderSelector dialog=new DialogOfFolderSelector(AccountActivity.this,item.path);
                   dialog.show();
                   dialog.setOnFolderSelectorDialogConfirmedListener(new DialogOfFolderSelector.OnFolderSelectorDialogConfirmed() {
                       @Override
                       public void onFolderSelectorDialogConfirmed(String path) {
                           item.path=path;
                           ((TextView)findViewById(R.id.account_path_value)).setText(path);
                       }
                   });*/
                    Intent intent = new Intent(AccountActivity.this, FolderSelectorActivity.class);
                    intent.putExtra(FolderSelectorActivity.getEXTRA_CURRENT_PATH(), item.path);
                    startActivityForResult(intent, 0);
                }
            });

            findViewById(R.id.account_writable).setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    CheckBox cb = findViewById(R.id.account_writable_cb);
                    cb.toggle();
                    item.writable = cb.isChecked();
                }
            });
        } catch (Exception e) {
            Toast.makeText(this, e.toString(), Toast.LENGTH_SHORT).show();
        }
    }

    public abstract void initializeAccountItem();

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        outState.putSerializable("account_edit", item);
        outState.putString("account_original", checkString);
    }

    private void refreshAccountType() {
        boolean anonymous = Constants.FTPConsts.NAME_ANONYMOUS.equals(item.account);
        tv_password.setText(getPasswordDisplayValue(item.password));
        findViewById(R.id.account_password).setVisibility(anonymous ? View.GONE : View.VISIBLE);
        if (anonymous) tv_account.setText(R.string.account_anonymous_label);
    }

    private String getPasswordDisplayValue(String password) {
        if (password == null || password.trim().length() == 0)
            return getResources().getString(R.string.account_password_att);
        StringBuilder builder = new StringBuilder("");
        for (int i = 0; i < password.length(); i++) {
            builder.append("*");
            if (i > 16) break;
        }
        return builder.toString();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, @Nullable Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == 0 && resultCode == RESULT_OK && data != null) {
            final String path = data.getStringExtra(FolderSelectorActivity.getEXTRA_SELECTED_PATH());
            item.path = path;
            ((TextView) findViewById(R.id.account_path_value)).setText(path);
        }
    }

    @Override
    public void handleBackNavigation() {
        checkChangesAndExit();
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        switch (item.getItemId()) {
            case android.R.id.home: {
                checkChangesAndExit();
            }
            break;
        }
        return super.onOptionsItemSelected(item);
    }

    public long save2DB(@Nullable Long id_update) {
        if (FtpService.isFTPServiceRunning()) {
            Snackbar.make(findViewById(android.R.id.content), getResources().getString(R.string.attention_ftp_is_running), Snackbar.LENGTH_SHORT).show();
            return -1;
        }
        if (this.item.account.equals("")) {
            Snackbar.make(findViewById(android.R.id.content), getResources().getString(R.string.account_null_att), Snackbar.LENGTH_SHORT).show();
            return -1;
        }
        if (this.item.account.equalsIgnoreCase(Constants.FTPConsts.NAME_ANONYMOUS)) {
            this.item.account = Constants.FTPConsts.NAME_ANONYMOUS;
            this.item.password = "";
        }
        for (AccountItem check : FtpService.getUserAccountList(this)) {
            if (check.account.equals(this.item.account) && (id_update == null || check.id != id_update)) {
                Snackbar.make(findViewById(android.R.id.content), getResources().getString(R.string.account_duplicate), Snackbar.LENGTH_SHORT).show();
                return -1;
            }
        }
        try {
            return MySQLiteOpenHelper.saveOrUpdateAccountItem2DB(this, item, id_update);
        } catch (Exception e) {
            e.printStackTrace();
            Toast.makeText(this, e.toString(), Toast.LENGTH_SHORT).show();
        }

        return -1;
    }

    void checkChangesAndExit() {
        if (isFinishing()) return;
        if (!item.toString().equals(checkString)) {
            saveAndFinish();
            return;
        }
        finish();
    }

    protected void saveAndFinish() {
        if (isFinishing()) return;
        if (saveConfiguration()) finish();
    }

    protected boolean saveConfiguration() {
        if (isFinishing()) return false;
        long result = save2DB(item.id < 0 ? null : item.id);
        if (result <= 0) {
            if (result == 0) Toast.makeText(this, R.string.account_save_failed, Toast.LENGTH_SHORT).show();
            return false;
        }
        if (item.id < 0) item.id = result;
        checkString = item.toString();
        Toast.makeText(getApplicationContext(), R.string.account_configuration_saved, Toast.LENGTH_SHORT).show();
        setResult(RESULT_OK);
        return true;
    }
}
