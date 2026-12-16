package com.github.ghmxr.ftpshare.http;

import java.io.*;
import java.math.BigInteger;
import java.net.Socket;
import java.security.*;
import java.security.cert.*;
import java.security.cert.Certificate;
import java.security.spec.PKCS8EncodedKeySpec;
import java.util.*;
import javax.net.ssl.*;
import javax.security.auth.x500.X500Principal;

/** TLS identity loading shared by Android and the local integration tests. */
public final class HttpTls {
    private HttpTls() { }
    public static SSLContext fromPem(String certificate, String privateKey) throws Exception {
        Collection<? extends Certificate> parsed = CertificateFactory.getInstance("X.509")
                .generateCertificates(new ByteArrayInputStream(certificate.getBytes(java.nio.charset.StandardCharsets.US_ASCII)));
        if (parsed.isEmpty()) throw new GeneralSecurityException("证书文件为空");
        X509Certificate[] chain = parsed.toArray(new X509Certificate[0]);
        chain[0].checkValidity();
        if (privateKey.contains("ENCRYPTED")) throw new GeneralSecurityException("请导入未加密的PEM私钥");
        byte[] bytes = Base64.getMimeDecoder().decode(privateKey.replaceAll("-----[^\\r\\n]+-----", ""));
        if (privateKey.contains("BEGIN RSA PRIVATE KEY")) {
            byte[] algorithm = new byte[]{0x30,0x0d,0x06,0x09,0x2a,(byte)0x86,0x48,(byte)0x86,(byte)0xf7,0x0d,0x01,0x01,0x01,0x05,0x00};
            ByteArrayOutputStream body = new ByteArrayOutputStream(); body.write(new byte[]{2,1,0}); body.write(algorithm); body.write(der(4,bytes)); bytes = der(0x30,body.toByteArray());
        } else if (!privateKey.contains("BEGIN PRIVATE KEY")) {
            throw new GeneralSecurityException("支持PKCS#8私钥或RSA PKCS#1私钥；EC私钥请使用PKCS#8格式");
        }
        String algorithm = chain[0].getPublicKey().getAlgorithm();
        PrivateKey key = KeyFactory.getInstance(algorithm).generatePrivate(new PKCS8EncodedKeySpec(bytes));
        Signature signer = Signature.getInstance(algorithm.equals("EC") ? "SHA256withECDSA" : "SHA256withRSA");
        byte[] challenge = new byte[32]; new SecureRandom().nextBytes(challenge);
        signer.initSign(key); signer.update(challenge); byte[] signature = signer.sign();
        signer.initVerify(chain[0]); signer.update(challenge);
        if (!signer.verify(signature)) throw new GeneralSecurityException("证书与私钥不匹配");
        return context(key, chain);
    }
    private static byte[] der(int tag, byte[] body) throws IOException {
        ByteArrayOutputStream result = new ByteArrayOutputStream(); result.write(tag);
        if (body.length < 128) result.write(body.length);
        else { byte[] length = BigInteger.valueOf(body.length).toByteArray(); if (length[0] == 0) length = Arrays.copyOfRange(length,1,length.length); result.write(0x80 | length.length); result.write(length); }
        result.write(body); return result.toByteArray();
    }
    public static SSLContext context(PrivateKey key, X509Certificate[] chain) throws Exception {
        X509ExtendedKeyManager manager = new X509ExtendedKeyManager() {
            public String[] getClientAliases(String type, Principal[] issuers) { return null; }
            public String chooseClientAlias(String[] types, Principal[] issuers, Socket socket) { return null; }
            public String[] getServerAliases(String type, Principal[] issuers) { return type.equals(key.getAlgorithm()) ? new String[]{"http"} : null; }
            public String chooseServerAlias(String type, Principal[] issuers, Socket socket) { return type.equals(key.getAlgorithm()) ? "http" : null; }
            @Override public String chooseEngineServerAlias(String type, Principal[] issuers, SSLEngine engine) { return chooseServerAlias(type, issuers, null); }
            public X509Certificate[] getCertificateChain(String alias) { return "http".equals(alias) ? chain.clone() : null; }
            public PrivateKey getPrivateKey(String alias) { return "http".equals(alias) ? key : null; }
        };
        SSLContext context = SSLContext.getInstance("TLS"); context.init(new KeyManager[]{manager}, null, new SecureRandom()); return context;
    }
}
