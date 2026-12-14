package com.github.ghmxr.ftpshare.ui;

import android.view.View;
import android.widget.CheckBox;
import android.widget.TextView;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.widget.SwitchCompat;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.data.AccountPermissions;
import java.util.function.BooleanSupplier;

public final class AccountPermissionEditor {
    private final View root;
    private final AccountPermissions permissions;
    private final BooleanSupplier canChange;
    private final Runnable changed;
    private boolean refreshing;
    private final int[] ids = {R.id.permission_download, R.id.permission_upload,
            R.id.permission_delete, R.id.permission_rename, R.id.permission_create_directory};
    private final int[] bits = {AccountPermissions.DOWNLOAD, AccountPermissions.UPLOAD,
            AccountPermissions.DELETE, AccountPermissions.RENAME, AccountPermissions.CREATE_DIRECTORY};
    private final int[] rowIds = {R.id.permission_download_row, R.id.permission_upload_row,
            R.id.permission_delete_row, R.id.permission_rename_row, R.id.permission_create_directory_row};

    public AccountPermissionEditor(View root, AccountPermissions permissions,
                                   BooleanSupplier canChange, Runnable changed) {
        this.root = root;
        this.permissions = permissions;
        this.canChange = canChange;
        this.changed = changed;
        SwitchCompat mode = root.findViewById(R.id.permission_advanced);
        mode.setOnCheckedChangeListener(null);
        root.<CheckBox>findViewById(R.id.permission_simple_write).setOnCheckedChangeListener(null);
        for (int id : ids) root.<CheckBox>findViewById(id).setOnCheckedChangeListener(null);
        refresh();
        root.findViewById(R.id.permission_advanced_row).setOnClickListener(view -> mode.toggle());
        mode.setOnCheckedChangeListener((button, advanced) -> {
            if (refreshing) return;
            if (!canChange.getAsBoolean()) { refresh(); return; }
            int simpleMask = permissions.writable ? AccountPermissions.ALL : AccountPermissions.DOWNLOAD;
            if (!advanced && permissions.effectiveMask() != simpleMask) {
                refresh();
                new AlertDialog.Builder(root.getContext())
                        .setTitle(R.string.permission_mode_simple)
                        .setMessage(R.string.permission_switch_simple_confirm)
                        .setPositiveButton(R.string.dialog_button_confirm, (dialog, which) -> {
                            if (canChange.getAsBoolean()) setAdvanced(false);
                        })
                        .setNegativeButton(R.string.dialog_button_cancel, null).show();
            } else setAdvanced(advanced);
        });
        CheckBox writable = root.findViewById(R.id.permission_simple_write);
        root.findViewById(R.id.permission_simple_write_row).setOnClickListener(view -> writable.toggle());
        writable.setOnCheckedChangeListener((button, checked) -> {
            if (refreshing) return;
            if (canChange.getAsBoolean()) { permissions.writable = checked; changed.run(); }
            refresh();
        });
        for (int i = 0; i < ids.length; i++) {
            final int bit = bits[i];
            final CheckBox checkbox = root.findViewById(ids[i]);
            root.findViewById(rowIds[i]).setOnClickListener(view -> checkbox.toggle());
            root.<CheckBox>findViewById(ids[i]).setOnCheckedChangeListener((button, checked) -> {
                if (refreshing) return;
                if (canChange.getAsBoolean()) {
                    permissions.permissionMask = checked ? permissions.effectiveMask() | bit
                            : permissions.effectiveMask() & ~bit;
                    changed.run();
                }
                refresh();
            });
        }
    }

    private void setAdvanced(boolean advanced) {
        if (advanced && permissions.permissionMask < 0) permissions.permissionMask = permissions.effectiveMask();
        permissions.advancedPermissions = advanced;
        changed.run();
        refresh();
    }

    private void refresh() {
        refreshing = true;
        SwitchCompat mode = root.findViewById(R.id.permission_advanced);
        mode.setChecked(permissions.advancedPermissions);
        root.<TextView>findViewById(R.id.permission_mode_label).setText(
                permissions.advancedPermissions ? R.string.permission_mode_advanced : R.string.permission_mode_simple);
        CheckBox writable = root.findViewById(R.id.permission_simple_write);
        writable.setChecked(permissions.writable);
        root.findViewById(R.id.permission_simple_write_row).setVisibility(permissions.advancedPermissions ? View.GONE : View.VISIBLE);
        root.findViewById(R.id.permission_advanced_rows).setVisibility(permissions.advancedPermissions ? View.VISIBLE : View.GONE);
        for (int i = 0; i < ids.length; i++) {
            root.<CheckBox>findViewById(ids[i]).setChecked((permissions.effectiveMask() & bits[i]) != 0);
        }
        refreshing = false;
    }
}
