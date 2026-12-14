package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.utils.FtpAddressUtils;

import org.junit.Test;

import static org.junit.Assert.assertEquals;

public class FtpAddressTest {
    @Test
    public void ipv4AddressKeepsExistingFormat() {
        assertEquals("ftp://192.168.1.101:5656",
                FtpAddressUtils.formatAddress("192.168.1.101", 5656));
    }

    @Test
    public void ipv6AddressUsesBracketsAndConfiguredPort() {
        assertEquals("ftp://[2001:db8::1]:2121",
                FtpAddressUtils.formatAddress("2001:db8::1", 2121));
    }

    @Test
    public void linkLocalAddressPreservesAndEscapesInterfaceScope() {
        assertEquals("ftp://[fe80::1%25wlan0]:5656",
                FtpAddressUtils.formatAddress("fe80::1%wlan0", 5656));
        assertEquals("ftp://[fe80::1%253]:5656",
                FtpAddressUtils.formatAddress("fe80::1%3", 5656));
    }
}
