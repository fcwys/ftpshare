package com.github.ghmxr.ftpshare.http;

import java.io.*;
import java.math.BigInteger;
import java.net.Socket;
import java.security.*;
import java.security.cert.*;
import java.security.cert.Certificate;
import java.security.spec.PKCS8EncodedKeySpec;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.regex.Pattern;
import javax.net.ssl.*;
import javax.security.auth.x500.X500Principal;

/** TLS identity loading shared by Android and the local integration tests. */
public final class HttpTls {
    private static final Pattern LOCAL_HOST = Pattern.compile("[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.local");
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
    public static X509Certificate selfSigned(KeyPair keys, Date issued, Date expires, Collection<String> hosts) throws Exception {
        byte[] sha256WithRsa = der(0x30, new byte[]{6, 9, 0x2a, (byte) 0x86, 0x48, (byte) 0x86, (byte) 0xf7, 0x0d, 1, 1, 11, 5, 0});
        byte[] subject = new X500Principal("CN=FTPShare").getEncoded();
        byte[] serial = new BigInteger(159, new SecureRandom()).add(BigInteger.ONE).toByteArray();
        byte[] validity = der(0x30, certificateTime(issued), certificateTime(expires));
        ByteArrayOutputStream names = new ByteArrayOutputStream();
        for (String host : hosts) {
            String name = host.toLowerCase(Locale.ROOT);
            if (!LOCAL_HOST.matcher(name).matches()) throw new GeneralSecurityException("Invalid mDNS certificate name: " + host);
            names.write(der(0x82, ascii(name)));
        }
        // X.509 v3 extensions [3] wrap the SAN OID and its DER-encoded GeneralNames value.
        byte[] extensions = names.size() == 0 ? new byte[0] : der(0xa3, der(0x30,
                der(0x30, der(6, new byte[]{0x55, 0x1d, 0x11}), der(4, der(0x30, names.toByteArray())))));
        byte[] tbs = der(0x30, der(0xa0, der(2, new byte[]{2})), der(2, serial),
                sha256WithRsa, subject, validity, subject, keys.getPublic().getEncoded(), extensions);
        Signature signer = Signature.getInstance("SHA256withRSA");
        signer.initSign(keys.getPrivate());
        signer.update(tbs);
        byte[] signature = signer.sign();
        byte[] bits = new byte[signature.length + 1];
        System.arraycopy(signature, 0, bits, 1, signature.length);
        return (X509Certificate) CertificateFactory.getInstance("X.509").generateCertificate(
                new ByteArrayInputStream(der(0x30, tbs, sha256WithRsa, der(3, bits))));
    }

    private static byte[] ascii(String text) {
        return text.getBytes(java.nio.charset.StandardCharsets.US_ASCII);
    }

    private static byte[] certificateTime(Date time) throws IOException {
        TimeZone utc = TimeZone.getTimeZone("UTC");
        Calendar date = Calendar.getInstance(utc, Locale.ROOT);
        date.setTime(time);
        int year = date.get(Calendar.YEAR);
        boolean shortYear = year >= 1950 && year < 2050;
        SimpleDateFormat format = new SimpleDateFormat(shortYear ? "yyMMddHHmmss'Z'" : "yyyyMMddHHmmss'Z'", Locale.ROOT);
        format.setTimeZone(utc);
        return der(shortYear ? 0x17 : 0x18, ascii(format.format(time)));
    }

    private static byte[] der(int tag, byte[]... parts) throws IOException {
        int size = 0;
        for (byte[] part : parts) size += part.length;
        ByteArrayOutputStream result = new ByteArrayOutputStream(); result.write(tag);
        if (size < 128) result.write(size);
        else { byte[] length = BigInteger.valueOf(size).toByteArray(); if (length[0] == 0) length = Arrays.copyOfRange(length,1,length.length); result.write(0x80 | length.length); result.write(length); }
        for (byte[] part : parts) result.write(part);
        return result.toByteArray();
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
