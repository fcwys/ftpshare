package com.github.ghmxr.ftpshare.utils;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.wifi.WifiManager;
import android.text.format.Formatter;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.util.ArrayList;
import java.util.Enumeration;

public class NetworkEnvironmentUtil {

    /**
     * 获取WiFi网络的IPv4地址
     *
     * @return 可能为null
     */
    public static @Nullable
    String getWifiIp(@NonNull Context context) {
        try {
            return Formatter.formatIpAddress(((WifiManager) context.getApplicationContext().getSystemService(Context.WIFI_SERVICE))
                    .getConnectionInfo().getIpAddress());
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * 获取本地网络环境所有可用的IPv4地址
     *
     * @return 类似"192.168.1.101"的IP地址集
     */
    public static ArrayList<String> getLocalIpv4Addresses() {
        return getLocalAddresses(false);
    }

    /** 获取单播地址，IPv4 在前，同协议公网地址优先，排除链路本地地址。 */
    public static ArrayList<String> getLocalIpAddresses() {
        return getLocalAddresses(true);
    }

    private static ArrayList<String> getLocalAddresses(boolean includeIpv6) {
        final ArrayList<InetAddress> addresses = new ArrayList<>();
        try {
            Enumeration<NetworkInterface> networkInterfaces = NetworkInterface.getNetworkInterfaces();
            while (networkInterfaces != null && networkInterfaces.hasMoreElements()) {
                NetworkInterface networkInterface = networkInterfaces.nextElement();
                try {
                    if (!networkInterface.isUp()) continue;
                    Enumeration<InetAddress> inetAddresses = networkInterface.getInetAddresses();
                    while (inetAddresses.hasMoreElements()) {
                        InetAddress inetAddress = inetAddresses.nextElement();
                        addresses.add(inetAddress);
                    }
                } catch (Exception e) {
                    //
                }
            }
        } catch (Exception e) {
            //
        }
        return FtpAddressUtils.sortedUnicastAddresses(addresses, includeIpv6);
    }

    public static boolean isWifiConnected(@NonNull Context context) {
        return isNetworkConnected(context, ConnectivityManager.TYPE_WIFI);
    }

    static boolean isCellularNetworkConnected(@NonNull Context context) {
        return isNetworkConnected(context, ConnectivityManager.TYPE_MOBILE);
    }

    private static boolean isNetworkConnected(@NonNull Context context, int type) {
        try {
            ConnectivityManager connectivityManager = (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
            NetworkInfo networkInfo = connectivityManager.getActiveNetworkInfo();
            return networkInfo != null && networkInfo.getType() == type;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return false;
    }
}
