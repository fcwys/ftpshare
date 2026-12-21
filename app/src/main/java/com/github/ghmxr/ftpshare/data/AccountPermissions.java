package com.github.ghmxr.ftpshare.data;

import java.io.Serializable;
import java.util.Locale;

/** Persisted policy shared by named accounts and anonymous access. */
public class AccountPermissions implements Serializable {
    public static final int DOWNLOAD = 1;
    public static final int UPLOAD = 2;
    public static final int DELETE = 4;
    public static final int RENAME = 8;
    public static final int CREATE_DIRECTORY = 16;
    public static final int ALL = 31;
    public boolean writable;
    public boolean advancedPermissions;
    public int permissionMask = -1;

    public int effectiveMask() {
        return advancedPermissions && permissionMask >= 0
                ? permissionMask & ALL : writable ? ALL : DOWNLOAD;
    }

    public boolean hasWritePermission() { return (effectiveMask() & (ALL ^ DOWNLOAD)) != 0; }

    public boolean allowsCommand(String command) {
        int required;
        switch (command.toUpperCase(Locale.ROOT)) {
            case "RETR": required = DOWNLOAD; break;
            case "STOR": case "STOU": case "APPE": required = UPLOAD; break;
            // Preserving the uploaded file's timestamp is part of an upload.
            case "MFMT": required = UPLOAD; break;
            case "DELE": case "RMD": case "XRMD": required = DELETE; break;
            case "RNFR": case "RNTO": required = RENAME; break;
            case "MKD": case "XMKD": required = CREATE_DIRECTORY; break;
            // No separate metadata permission is exposed; do not allow these mutations
            // to inherit a broad WritePermission granted for an unrelated operation.
            case "MFF": case "SITE": return !advancedPermissions && writable;
            default: return true;
        }
        return (effectiveMask() & required) != 0;
    }

    public AccountPermissions snapshot() {
        AccountPermissions copy = new AccountPermissions();
        copy.writable = writable;
        copy.advancedPermissions = advancedPermissions;
        copy.permissionMask = permissionMask;
        return copy;
    }
}
