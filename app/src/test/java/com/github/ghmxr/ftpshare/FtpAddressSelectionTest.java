package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.utils.FtpAddressUtils;
import org.junit.Test;
import java.net.InetAddress;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

public class FtpAddressSelectionTest {
    private List<InetAddress> addresses(String... values) throws Exception {
        List<InetAddress> result = new ArrayList<>();
        for (String value : values) result.add(InetAddress.getByName(value));
        return result;
    }

    private String host(String value) throws Exception {
        return InetAddress.getByName(value).getHostAddress();
    }

    @Test
    public void excludesLinkLocalLoopbackMulticastAndUnspecified() throws Exception {
        assertTrue(FtpAddressUtils.sortedUnicastAddresses(addresses(
                "fe80::1", "febf::1", "169.254.1.1", "127.0.0.1", "::1",
                "224.0.0.1", "ff02::1", "0.0.0.0", "::"), true).isEmpty());
    }

    @Test
    public void groupsIpv4FirstAndPrioritizesPublicWithinEachFamily() throws Exception {
        assertEquals(Arrays.asList("8.8.8.8", "192.168.1.2", "100.64.0.1",
                host("2606:4700:4700::1111"), host("fd00::1")),
                FtpAddressUtils.sortedUnicastAddresses(addresses("fd00::1", "192.168.1.2",
                        "2606:4700:4700::1111", "100.64.0.1", "8.8.8.8"), true));
    }

    @Test
    public void ipv4OnlyModeDeduplicatesAndOmitsIpv6() throws Exception {
        assertEquals(Arrays.asList("192.168.1.2"),
                FtpAddressUtils.sortedUnicastAddresses(addresses("fd00::1", "192.168.1.2",
                        "192.168.1.2"), false));
    }
}
