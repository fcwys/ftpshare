package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.http.HttpTls;
import org.junit.Test;
import javax.net.ssl.*;
import java.io.InputStream;
import java.nio.ByteBuffer;
import java.security.*;
import java.security.cert.X509Certificate;
import java.util.Base64;
import static org.junit.Assert.*;

public class HttpTlsTest {
    private KeyStore identity() throws Exception {
        KeyStore store = KeyStore.getInstance("PKCS12");
        try (InputStream input = getClass().getResourceAsStream("/http-test.p12")) {
            assertNotNull("Missing test resource /http-test.p12; include it in the Git checkout", input);
            store.load(input, "testpass".toCharArray());
        }
        return store;
    }
    private static String pem(String label, byte[] bytes) {
        return "-----BEGIN " + label + "-----\n" + Base64.getMimeEncoder().encodeToString(bytes) + "\n-----END " + label + "-----";
    }
    @Test public void importedIdentityCompletesEngineHandshakesWithoutSni() throws Exception {
        KeyStore store = identity();
        PrivateKey key = (PrivateKey) store.getKey("test", "testpass".toCharArray());
        X509Certificate certificate = (X509Certificate) store.getCertificate("test");
        SSLContext server = HttpTls.fromPem(pem("CERTIFICATE", certificate.getEncoded()), pem("PRIVATE KEY", key.getEncoded()));
        SSLContext client = SSLContext.getInstance("TLS");
        client.init(null, new TrustManager[]{new X509TrustManager() {
            public void checkClientTrusted(X509Certificate[] chain, String type) { }
            public void checkServerTrusted(X509Certificate[] chain, String type) { }
            public X509Certificate[] getAcceptedIssuers() { return new X509Certificate[0]; }
        }}, new SecureRandom());
        for (String protocol : new String[]{"TLSv1.2", "TLSv1.3"}) {
            SSLEngine peer = client.createSSLEngine(), host = server.createSSLEngine();
            peer.setUseClientMode(true); host.setUseClientMode(false);
            peer.setEnabledProtocols(new String[]{protocol}); host.setEnabledProtocols(new String[]{protocol});
            peer.beginHandshake(); host.beginHandshake();
            ByteBuffer toHost = ByteBuffer.allocate(65536), toPeer = ByteBuffer.allocate(65536);
            for (int round = 0; round < 200; round++) {
                advance(peer, toPeer, toHost); advance(host, toHost, toPeer);
                if (peer.getHandshakeStatus() == SSLEngineResult.HandshakeStatus.NOT_HANDSHAKING
                        && host.getHandshakeStatus() == SSLEngineResult.HandshakeStatus.NOT_HANDSHAKING) break;
            }
            assertEquals(protocol, SSLEngineResult.HandshakeStatus.NOT_HANDSHAKING, peer.getHandshakeStatus());
            assertEquals(protocol, SSLEngineResult.HandshakeStatus.NOT_HANDSHAKING, host.getHandshakeStatus());
            assertEquals(protocol, peer.getSession().getProtocol());
            assertEquals(certificate, peer.getSession().getPeerCertificates()[0]);
        }
    }
    private static void advance(SSLEngine engine, ByteBuffer incoming, ByteBuffer outgoing) throws Exception {
        for (Runnable task; (task = engine.getDelegatedTask()) != null;) task.run();
        switch (engine.getHandshakeStatus()) {
            case NEED_WRAP:
                assertNotEquals(SSLEngineResult.Status.BUFFER_OVERFLOW, engine.wrap(ByteBuffer.allocate(0), outgoing).getStatus()); break;
            case NEED_UNWRAP:
                incoming.flip(); engine.unwrap(incoming, ByteBuffer.allocate(65536)); incoming.compact(); break;
            default: break;
        }
    }
    @Test public void importRejectsMismatchedPrivateKeys() throws Exception {
        X509Certificate certificate = (X509Certificate) identity().getCertificate("test");
        KeyPairGenerator generator = KeyPairGenerator.getInstance("RSA"); generator.initialize(2048);
        try {
            HttpTls.fromPem(pem("CERTIFICATE", certificate.getEncoded()), pem("PRIVATE KEY", generator.generateKeyPair().getPrivate().getEncoded()));
            fail("Mismatched key accepted");
        } catch (GeneralSecurityException expected) { assertTrue(expected.getMessage().contains("不匹配")); }
    }
}
