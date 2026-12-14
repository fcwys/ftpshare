package com.github.ghmxr.ftpshare.ftpclient;

import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;

/** Immutable while a server is running; also usable without an Android Context. */
public final class ServerEncoding {
    private static volatile Charset charset = StandardCharsets.UTF_8;
    private ServerEncoding() { }
    public static Charset get() { return charset; }
    public static void set(String name) { charset = Charset.forName(name); }
}
