package com.github.ghmxr.ftpshare.utils;

import java.net.Inet4Address;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public final class FtpAddressUtils {
    private FtpAddressUtils() {
    }

    public static String formatAddress(String ip, int port) {
        // IPv6 literals need brackets; escape the zone delimiter for scoped addresses.
        String host = ip.contains(":") ? "[" + ip.replace("%", "%25") + "]" : ip;
        return "ftp://" + host + ":" + port;
    }

    public static ArrayList<String> sortedUnicastAddresses(List<InetAddress> addresses, boolean includeIpv6) {
        List<InetAddress> filtered = new ArrayList<>();
        for (InetAddress address : addresses) {
            if (address.isAnyLocalAddress() || address.isLoopbackAddress()
                    || address.isMulticastAddress() || address.isLinkLocalAddress()) continue;
            if (!(address instanceof Inet4Address)
                    && !(includeIpv6 && address instanceof Inet6Address)) continue;
            filtered.add(address);
        }
        Collections.sort(filtered, (left, right) -> Integer.compare(priority(left), priority(right)));
        ArrayList<String> result = new ArrayList<>();
        for (InetAddress address : filtered) {
            String host = address.getHostAddress();
            if (!result.contains(host)) result.add(host);
        }
        return result;
    }

    private static int priority(InetAddress address) {
        int family = address instanceof Inet4Address ? 0 : 2;
        byte[] bytes = address.getAddress();
        boolean local = address.isSiteLocalAddress();
        if (address instanceof Inet6Address) {
            // Unique-local IPv6 addresses (fc00::/7) are not globally routable.
            local |= (bytes[0] & 0xfe) == 0xfc;
        } else {
            int first = bytes[0] & 0xff;
            int second = bytes[1] & 0xff;
            local |= first == 0 || first >= 240 || (first == 100 && second >= 64 && second <= 127)
                    || (first == 198 && (second == 18 || second == 19))
                    || (first == 192 && second == 0)
                    || (first == 198 && second == 51 && (bytes[2] & 0xff) == 100)
                    || (first == 203 && second == 0 && (bytes[2] & 0xff) == 113);
        }
        return family + (local ? 1 : 0);
    }
}
