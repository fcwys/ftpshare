package com.github.ghmxr.ftpshare;

import android.content.Context;
import android.content.ContextWrapper;
import android.content.SharedPreferences;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import com.github.ghmxr.ftpshare.http.HttpFileServer;
import com.github.ghmxr.ftpshare.http.HttpSettings;
import org.json.JSONArray;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import static org.junit.Assert.*;

@RunWith(AndroidJUnit4.class)
public class HttpAccountModesTest {
    private HttpSettings settings;
    private String anonymousRoot, loginRoot;

    @Before public void setUp() throws Exception {
        Context target = InstrumentationRegistry.getInstrumentation().getTargetContext();
        // Keep these tests separate from the user's HTTP preferences.
        Context isolated = new ContextWrapper(target) {
            @Override public Context getApplicationContext() { return this; }
            @Override public SharedPreferences getSharedPreferences(String name, int mode) {
                return super.getSharedPreferences("http_account_modes_test", mode);
            }
        };
        settings = new HttpSettings(isolated);
        anonymousRoot = target.getFilesDir().getAbsolutePath();
        loginRoot = target.getCacheDir().getAbsolutePath();
        settings.prefs.edit().clear().putString("root", anonymousRoot).commit();
    }

    @After public void tearDown() { settings.prefs.edit().clear().commit(); }

    @Test public void anonymousModeOnlyUsesItsOwnAnonymousAccount() throws Exception {
        JSONArray users = new JSONArray()
                .put(HttpSettings.user("alice", "secret", loginRoot, true, true, null))
                .put(HttpSettings.anonymousUser(loginRoot, true));
        settings.prefs.edit().putString("users", users.toString()).commit();
        assertTrue(settings.isAnonymousMode());
        assertEquals(anonymousRoot, settings.anonymous().root.getAbsolutePath());
        assertFalse(settings.anonymous().upload);
        assertNull(settings.login("alice", "secret"));
        assertEquals(2, settings.users().length());
    }

    @Test public void loginModeAllowsRegularAndAnonymousAccountsTogether() throws Exception {
        JSONArray users = new JSONArray()
                .put(HttpSettings.user("alice", "secret", loginRoot, false, true, null))
                .put(HttpSettings.anonymousUser(loginRoot, true));
        settings.prefs.edit().putBoolean("anonymous", false).putString("users", users.toString()).commit();
        assertFalse(settings.isAnonymousMode());
        assertTrue(settings.hasAnonymousUser());
        assertEquals(loginRoot, settings.anonymous().root.getAbsolutePath());
        assertTrue(settings.anonymous().upload);
        HttpFileServer.User alice = settings.login("alice", "secret");
        assertNotNull(alice);
        assertFalse(alice.upload);
        assertNull(settings.login("alice", "wrong"));
        assertNull(settings.login("anonymous", ""));
    }

    @Test public void deletingLoginAnonymousAccountDoesNotChangeModeOrOtherAccounts() throws Exception {
        JSONArray users = new JSONArray()
                .put(HttpSettings.user("alice", "secret", loginRoot, false, true, null))
                .put(HttpSettings.anonymousUser(loginRoot, true));
        settings.prefs.edit().putBoolean("anonymous", false).putString("users", users.toString()).commit();
        users.remove(1);
        settings.prefs.edit().putString("users", users.toString()).commit();
        assertFalse(settings.isAnonymousMode());
        assertFalse(settings.hasAnonymousUser());
        assertNull(settings.anonymous());
        assertNotNull(settings.login("alice", "secret"));
    }

    @Test public void switchingModesPreservesBothSetsOfAccountsAndPermissions() throws Exception {
        JSONArray users = new JSONArray()
                .put(HttpSettings.user("alice", "secret", loginRoot, false, true, null))
                .put(HttpSettings.anonymousUser(loginRoot, true));
        settings.prefs.edit().putBoolean("anonymous", false).putString("users", users.toString()).commit();
        settings.prefs.edit().putBoolean("anonymous", true).commit();
        assertTrue(settings.isAnonymousMode());
        assertEquals(anonymousRoot, settings.anonymous().root.getAbsolutePath());
        assertNull(settings.login("alice", "secret"));
        settings.prefs.edit().putBoolean("anonymous", false).commit();
        assertFalse(settings.isAnonymousMode());
        assertEquals(2, settings.users().length());
        assertEquals(loginRoot, settings.anonymous().root.getAbsolutePath());
        assertTrue(settings.anonymous().upload);
        assertNotNull(settings.login("alice", "secret"));
    }
}
