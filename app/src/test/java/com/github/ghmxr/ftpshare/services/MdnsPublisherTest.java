package com.github.ghmxr.ftpshare.services;

import java.net.InetAddress;
import java.util.Arrays;
import java.util.Collection;
import java.util.Collections;
import javax.jmdns.impl.DNSRecord;
import javax.jmdns.impl.HostInfo;
import javax.jmdns.impl.constants.DNSRecordClass;
import javax.jmdns.impl.constants.DNSRecordType;
import org.junit.Test;

import static org.junit.Assert.*;

public class MdnsPublisherTest {
    @Test public void hostnameRequiresSingleAsciiLabelAndLocalSuffix() {
        assertEquals("fs00000.local", MdnsPublisher.generatedDefaultHost(0));
        assertEquals("fs12345.local", MdnsPublisher.generatedDefaultHost(12345));
        assertEquals("fs99999.local", MdnsPublisher.generatedDefaultHost(99999));
        assertThrows(IllegalArgumentException.class, () -> MdnsPublisher.generatedDefaultHost(100000));
        assertThrows(IllegalArgumentException.class, () -> MdnsPublisher.normalizeHost(" "));
        assertEquals("pa-1.local", MdnsPublisher.normalizeHost(" PA-1.LOCAL. "));
        String max = String.join("", Collections.nCopies(63, "a"));
        assertEquals(max + ".local", MdnsPublisher.normalizeHost(max + ".local"));
        for (String invalid : Arrays.asList("pa", "pa.com", "a.b.local", ".local", "*.local", "pa_.local",
                "-pa.local", "pa-.local", "\u212a.local", "\u4e2d.local", max + "a.local"))
            assertThrows(invalid, IllegalArgumentException.class, () -> MdnsPublisher.normalizeHost(invalid));
    }

    @Test public void dualStackPublishesOnlyAnIpv4Record() throws Exception {
        InetAddress v4 = InetAddress.getByName("192.0.2.7");
        InetAddress v6 = InetAddress.getByName("fd00::7");
        InetAddress selected = MdnsPublisher.preferredIpv4Address(Arrays.asList(v6, v4), null);
        assertSame(v4, selected);
        HostInfo host = HostInfo.newHostInfo(selected, null, "ftpshare-test");
        Collection<DNSRecord> records = host.answers(DNSRecordClass.CLASS_IN, true, 120);
        assertTrue(records.stream().anyMatch(record -> DNSRecordType.TYPE_A == record.getRecordType()
                && "ftpshare-test.local.".equals(record.getName())));
        assertFalse(records.stream().anyMatch(record -> DNSRecordType.TYPE_AAAA == record.getRecordType()));
    }

    @Test public void ipv6OnlyInterfaceDoesNotPublish() throws Exception {
        assertNull(MdnsPublisher.preferredIpv4Address(Arrays.asList(InetAddress.getByName("fe80::7%7"),
                InetAddress.getByName("fd00::7"), InetAddress.getByName("2001:db8::7")), null));
    }

    @Test public void retainsUsableAddressUntilItDisappears() throws Exception {
        InetAddress previous = InetAddress.getByName("192.0.2.8");
        InetAddress next = InetAddress.getByName("192.0.2.7");
        assertSame(previous, MdnsPublisher.preferredIpv4Address(Arrays.asList(next, previous), previous));
        assertSame(next, MdnsPublisher.preferredIpv4Address(Collections.singletonList(next), previous));
    }
}
