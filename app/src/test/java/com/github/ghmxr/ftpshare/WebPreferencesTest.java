package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.http.WebPreferences;
import org.junit.Test;
import static org.junit.Assert.*;

public class WebPreferencesTest {
    @Test public void settingsRoundTripWithEscapingAndValidation() {
        WebPreferences preferences = new WebPreferences()
                .put("theme", "dark").put("accentColor", "purple").put("language", "en")
                .put("previewMode", "current").put("view", "grid").put("gridSizeIndex", "2")
                .put("listSizeIndex", "3").put("sidebarCollapsed", "true").put("showHidden", "true")
                .put("columns", "{\"name\":345,\"size\":200,\"type\":200,\"modified\":210}")
                .putFolderSort("", "name", "asc").putFolderSort("/相册/2026/", "size", "desc");
        String json = preferences.toJson();
        WebPreferences restored = WebPreferences.parse(json);
        assertEquals("dark", restored.get("theme"));
        assertEquals("grid", restored.get("view"));
        assertEquals("3", restored.get("listSizeIndex"));
        assertEquals("true", restored.get("showHidden"));
        assertEquals("345", restored.get("columns").split("[^0-9]+")[1]);
        assertArrayEquals(new String[]{"name", "asc"}, restored.folderSort(""));
        assertArrayEquals(new String[]{"size", "desc"}, restored.folderSort("/相册/2026/"));
    }

    @Test public void invalidSettingsAndMalformedStorageAreIgnored() {
        assertThrows(IllegalArgumentException.class, () -> new WebPreferences().put("unknown", "x"));
        assertThrows(IllegalArgumentException.class, () -> new WebPreferences().put("theme", "sepia"));
        assertThrows(IllegalArgumentException.class, () -> new WebPreferences().put("columns", "{\"name\":\"<script>\"}"));
        assertThrows(IllegalArgumentException.class, () -> new WebPreferences().putFolderSort("a", "random", "asc"));
        assertThrows(IllegalArgumentException.class, () -> new WebPreferences().putFolderSort("a\0b", "name", "asc"));
        assertEquals(0, WebPreferences.parse("not json").get("theme") == null ? 0 : 1);
        assertEquals(0, WebPreferences.parse("{\"theme\":\"invalid\",\"view\":\"grid\"}").get("theme") == null ? 0 : 1);
        assertEquals("grid", WebPreferences.parse("{\"theme\":\"invalid\",\"view\":\"grid\"}").get("view"));
        assertEquals(0, WebPreferences.parse("{\"folderSorts\":[{\"path\":\"a\",\"sort\":\"bad\",\"direction\":\"asc\"}]}").folderSortCount());
    }

    @Test public void folderSortsAreBoundedAndOldestEntriesAreEvictedFirst() {
        WebPreferences preferences = new WebPreferences();
        for (int i = 0; i < WebPreferences.FOLDER_SORT_LIMIT; i++) preferences.putFolderSort("folder-" + i, "name", "asc");
        assertEquals(1000, preferences.folderSortCount());
        assertTrue(preferences.hasFolderSort("folder-0"));
        assertFalse(preferences.hasFolderSort("folder-1000"));
        // Updating an existing folder refreshes its place without consuming another slot.
        preferences.putFolderSort("folder-0", "size", "desc").putFolderSort("/folder-1/", "modified", "asc");
        assertEquals(1000, preferences.folderSortCount());
        preferences.putFolderSort("folder-1000", "type", "asc");
        assertEquals(1000, preferences.folderSortCount());
        assertTrue(preferences.hasFolderSort("folder-0"));
        assertTrue(preferences.hasFolderSort("folder-1000"));
        assertFalse(preferences.hasFolderSort("folder-2"));
        assertArrayEquals(new String[]{"size", "desc"}, preferences.folderSort("folder-0"));
        WebPreferences restored = WebPreferences.parse(preferences.toJson());
        assertEquals(1000, restored.folderSortCount());
        assertFalse(restored.hasFolderSort("folder-2"));
        assertTrue(restored.hasFolderSort("folder-1000"));
    }
}
