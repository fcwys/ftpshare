package com.github.ghmxr.ftpshare.http;

import java.util.*;

/**
 * Per-user Web preferences. Kept independent of Android so limits and validation
 * can be exercised by the regular JVM tests as well as used by HttpSettings.
 */
public final class WebPreferences {
    public static final int FOLDER_SORT_LIMIT = 1000;
    public static final int MAX_SETTING_LENGTH = 2048;
    private static final Map<String, Set<String>> CHOICES = new LinkedHashMap<>();
    static {
        CHOICES.put("theme", new LinkedHashSet<>(Arrays.asList("system", "light", "dark")));
        CHOICES.put("accentColor", new LinkedHashSet<>(Arrays.asList("blue", "purple", "pink", "red", "orange", "yellow", "green")));
        CHOICES.put("language", new LinkedHashSet<>(Arrays.asList("zh-CN", "en")));
        CHOICES.put("previewMode", new LinkedHashSet<>(Arrays.asList("current", "new")));
        CHOICES.put("view", new LinkedHashSet<>(Arrays.asList("list", "grid")));
        CHOICES.put("gridSizeIndex", new LinkedHashSet<>(Arrays.asList("0", "1", "2", "3")));
        CHOICES.put("listSizeIndex", new LinkedHashSet<>(Arrays.asList("0", "1", "2", "3")));
        CHOICES.put("sidebarCollapsed", new LinkedHashSet<>(Arrays.asList("true", "false")));
        CHOICES.put("showHidden", new LinkedHashSet<>(Arrays.asList("true", "false")));
    }
    private static final Set<String> SORTS = new LinkedHashSet<>(Arrays.asList("name", "size", "type", "modified"));
    private static final Set<String> DIRECTIONS = new LinkedHashSet<>(Arrays.asList("asc", "desc"));
    private final LinkedHashMap<String, String> values = new LinkedHashMap<>();
    private final LinkedHashMap<String, String[]> folderSorts = new LinkedHashMap<>();

    public static WebPreferences parse(String json) {
        WebPreferences result = new WebPreferences();
        if (json == null || json.trim().isEmpty()) return result;
        try {
            Object parsed = new Parser(json).parseDocument();
            if (!(parsed instanceof Map)) return result;
            Map<?, ?> root = (Map<?, ?>) parsed;
            for (Map.Entry<String, String> choice : choiceEntries()) {
                Object value = root.get(choice.getKey());
                if (value instanceof String && choice.getValue().contains((String) value)) result.values.put(choice.getKey(), (String) value);
            }
            Object columns = root.get("columns");
            if (columns instanceof String && validColumns((String) columns)) result.values.put("columns", (String) columns);
            Object sorts = root.get("folderSorts");
            if (sorts instanceof List) for (Object item : (List<?>) sorts) {
                if (!(item instanceof Map)) continue;
                Map<?, ?> entry = (Map<?, ?>) item;
                Object path = entry.get("path"), sort = entry.get("sort"), direction = entry.get("direction");
                if (path instanceof String && sort instanceof String && direction instanceof String) {
                    try { result.putFolderSort((String) path, (String) sort, (String) direction); }
                    catch (IllegalArgumentException ignored) { }
                }
            }
        } catch (RuntimeException ignored) { }
        return result;
    }
    private static List<Map.Entry<String, String>> choiceEntries() {
        List<Map.Entry<String, String>> entries = new ArrayList<>();
        for (String key : CHOICES.keySet()) {
            for (String value : CHOICES.get(key)) entries.add(new AbstractMap.SimpleImmutableEntry<>(key, value));
        }
        return entries;
    }
    private static boolean validColumns(String value) {
        return value != null && value.length() <= MAX_SETTING_LENGTH
                && value.matches("\\{[a-zA-Z0-9_\\s\":,.\\-]*\\}");
    }
    public String get(String key) { return values.get(key); }
    public WebPreferences put(String key, String value) {
        if (value == null) throw new IllegalArgumentException("Invalid Web setting");
        if (CHOICES.containsKey(key)) {
            if (!CHOICES.get(key).contains(value)) throw new IllegalArgumentException("Invalid Web setting");
            values.put(key, value);
        } else if ("columns".equals(key)) {
            if (!validColumns(value)) throw new IllegalArgumentException("Invalid Web setting");
            values.put(key, value);
        } else throw new IllegalArgumentException("Unknown Web setting");
        return this;
    }
    private static String normalizeFolder(String path) {
        if (path == null) throw new IllegalArgumentException("Invalid folder");
        String normalized = path;
        while (normalized.startsWith("/")) normalized = normalized.substring(1);
        while (normalized.endsWith("/")) normalized = normalized.substring(0, normalized.length() - 1);
        if (normalized.length() > 4096) throw new IllegalArgumentException("Invalid folder");
        for (int i = 0; i < normalized.length(); i++) if (normalized.charAt(i) < 0x20) throw new IllegalArgumentException("Invalid folder");
        return normalized;
    }
    public WebPreferences putFolderSort(String path, String sort, String direction) {
        String key = normalizeFolder(path);
        if (!SORTS.contains(sort) || !DIRECTIONS.contains(direction)) throw new IllegalArgumentException("Invalid folder sort");
        folderSorts.remove(key);
        if (folderSorts.size() >= FOLDER_SORT_LIMIT) folderSorts.remove(folderSorts.keySet().iterator().next());
        folderSorts.put(key, new String[]{sort, direction});
        return this;
    }
    public int folderSortCount() { return folderSorts.size(); }
    public String[] folderSort(String path) { return folderSorts.get(normalizeFolder(path)); }
    public boolean hasFolderSort(String path) { return folderSorts.containsKey(normalizeFolder(path)); }
    public String toJson() {
        StringBuilder out = new StringBuilder("{");
        boolean first = true;
        for (String key : CHOICES.keySet()) if (values.containsKey(key)) {
            if (!first) out.append(','); first = false;
            out.append(quote(key)).append(':').append(quote(values.get(key)));
        }
        if (values.containsKey("columns")) {
            if (!first) out.append(','); first = false;
            out.append("\"columns\":").append(quote(values.get("columns")));
        }
        if (!first) out.append(',');
        out.append("\"folderSorts\":[");
        first = true;
        for (Map.Entry<String, String[]> entry : folderSorts.entrySet()) {
            if (!first) out.append(','); first = false;
            out.append("{\"path\":").append(quote(entry.getKey()))
                    .append(",\"sort\":").append(quote(entry.getValue()[0]))
                    .append(",\"direction\":").append(quote(entry.getValue()[1])).append('}');
        }
        return out.append("]}").toString();
    }
    private static String quote(String value) {
        StringBuilder out = new StringBuilder("\"");
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            switch (c) {
                case '\\': out.append("\\\\"); break;
                case '"': out.append("\\\""); break;
                case '\n': out.append("\\n"); break;
                case '\r': out.append("\\r"); break;
                case '\t': out.append("\\t"); break;
                default:
                    if (c < 0x20) out.append(String.format("\\u%04x", (int) c)); else out.append(c);
            }
        }
        return out.append('"').toString();
    }
    private static final class Parser {
        private final String text;
        private int index;
        Parser(String text) { this.text = text; }
        Object parseDocument() {
            Object value = value();
            whitespace();
            if (index != text.length()) throw new IllegalArgumentException();
            return value;
        }
        private void whitespace() { while (index < text.length() && Character.isWhitespace(text.charAt(index))) index++; }
        private char take() { if (index >= text.length()) throw new IllegalArgumentException(); return text.charAt(index++); }
        private void expect(char c) { if (take() != c) throw new IllegalArgumentException(); }
        private Object value() {
            whitespace();
            char c = take();
            if (c == '"') return string();
            if (c == '{') {
                Map<String, Object> result = new LinkedHashMap<>();
                whitespace(); if (peek('}')) { index++; return result; }
                while (true) {
                    whitespace(); expect('"');
                    String key = string();
                    whitespace(); expect(':'); result.put(key, value());
                    whitespace();
                    if (peek('}')) { index++; return result; }
                    expect(',');
                }
            }
            if (c == '[') {
                List<Object> result = new ArrayList<>();
                whitespace(); if (peek(']')) { index++; return result; }
                while (true) {
                    result.add(value()); whitespace();
                    if (peek(']')) { index++; return result; }
                    expect(',');
                }
            }
            if (c == 't' && text.startsWith("rue", index)) { index += 3; return Boolean.TRUE; }
            if (c == 'f' && text.startsWith("alse", index)) { index += 4; return Boolean.FALSE; }
            if (c == 'n' && text.startsWith("ull", index)) { index += 3; return null; }
            if (c == '-' || (c >= '0' && c <= '9')) {
                int start = index - 1;
                while (index < text.length() && "0123456789+-.eE".indexOf(text.charAt(index)) >= 0) index++;
                return text.substring(start, index);
            }
            throw new IllegalArgumentException();
        }
        private boolean peek(char c) { return index < text.length() && text.charAt(index) == c; }
        private String string() {
            StringBuilder result = new StringBuilder();
            while (true) {
                char c = take();
                if (c == '"') return result.toString();
                if (c < 0x20) throw new IllegalArgumentException();
                if (c != '\\') { result.append(c); continue; }
                char escape = take();
                switch (escape) {
                    case '"': case '\\': case '/': result.append(escape); break;
                    case 'b': result.append('\b'); break;
                    case 'f': result.append('\f'); break;
                    case 'n': result.append('\n'); break;
                    case 'r': result.append('\r'); break;
                    case 't': result.append('\t'); break;
                    case 'u':
                        if (index + 4 > text.length()) throw new IllegalArgumentException();
                        result.append((char) Integer.parseInt(text.substring(index, index + 4), 16));
                        index += 4; break;
                    default: throw new IllegalArgumentException();
                }
            }
        }
    }
}
