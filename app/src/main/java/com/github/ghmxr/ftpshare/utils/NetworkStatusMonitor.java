package com.github.ghmxr.ftpshare.utils;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.net.ConnectivityManager;
import android.net.LinkProperties;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkRequest;
import android.os.Handler;
import android.os.Looper;
import androidx.annotation.NonNull;
import androidx.core.content.ContextCompat;
import java.util.EnumSet;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArraySet;

public final class NetworkStatusMonitor {
    private static final Handler handler = new Handler(Looper.getMainLooper());
    private static final CopyOnWriteArraySet<NetworkStatusCallback> callbacks = new CopyOnWriteArraySet<>();
    private static final Map<Network, EnumSet<NetworkType>> networks = new HashMap<>();
    private static final Map<Network, String> networkInterfaces = new HashMap<>();
    private static boolean initialized;

    public static synchronized void init(@NonNull Context context) {
        if (initialized) return;
        initialized = true;
        Context app = context.getApplicationContext();
        ConnectivityManager manager = (ConnectivityManager) app.getSystemService(Context.CONNECTIVITY_SERVICE);
        manager.registerNetworkCallback(new NetworkRequest.Builder().build(),
                new ConnectivityManager.NetworkCallback() {
                    @Override public void onCapabilitiesChanged(Network network, NetworkCapabilities caps) {
                        EnumSet<NetworkType> types = EnumSet.noneOf(NetworkType.class);
                        if (caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)) types.add(NetworkType.WIFI);
                        if (caps.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET)) types.add(NetworkType.ETHERNET);
                        if (caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)) types.add(NetworkType.CELLULAR);
                        handler.post(() -> updateNetwork(network, types));
                    }
                    @Override public void onLost(Network network) {
                        handler.post(() -> {
                            notifyInterfaceLost(networkInterfaces.remove(network));
                            updateNetwork(network, null);
                        });
                    }
                    @Override public void onLinkPropertiesChanged(Network network, LinkProperties props) {
                        String name = props.getInterfaceName();
                        handler.post(() -> {
                            String previous = networkInterfaces.put(network, name);
                            if (previous != null && !previous.equals(name)) notifyInterfaceLost(previous);
                            notifyRefreshed();
                        });
                    }
                });
        // Android does not expose an ordinary-app callback for tethering on all supported versions.
        ContextCompat.registerReceiver(app, new BroadcastReceiver() {
            @Override public void onReceive(Context context, Intent intent) {
                int state = intent.getIntExtra("wifi_state", -1);
                if (state == 11 || state == 13) handler.post(() -> {
                    notifyRefreshed();
                    notifyConnection(state == 13, NetworkType.AP);
                });
            }
        }, new IntentFilter("android.net.wifi.WIFI_AP_STATE_CHANGED"), ContextCompat.RECEIVER_EXPORTED);
    }

    private static EnumSet<NetworkType> activeTypes() {
        EnumSet<NetworkType> result = EnumSet.noneOf(NetworkType.class);
        for (EnumSet<NetworkType> types : networks.values()) result.addAll(types);
        return result;
    }

    private static void updateNetwork(Network network, EnumSet<NetworkType> types) {
        EnumSet<NetworkType> before = activeTypes();
        if (types == null) networks.remove(network); else networks.put(network, types);
        EnumSet<NetworkType> after = activeTypes();
        notifyRefreshed();
        for (NetworkType type : NetworkType.values()) {
            if (before.contains(type) != after.contains(type)) notifyConnection(after.contains(type), type);
        }
    }

    private static void notifyRefreshed() {
        for (NetworkStatusCallback callback : callbacks) callback.onNetworkStatusRefreshed();
    }

    private static void notifyInterfaceLost(String name) {
        if (name != null) for (NetworkStatusCallback callback : callbacks) callback.onNetworkInterfaceLost(name);
    }
    private static void notifyConnection(boolean connected, NetworkType type) {
        for (NetworkStatusCallback callback : callbacks) {
            if (connected) callback.onNetworkConnected(type); else callback.onNetworkDisconnected(type);
        }
    }
    public static void addNetworkStatusCallback(@NonNull NetworkStatusCallback callback) { callbacks.add(callback); }
    public static void removeNetworkStatusCallback(@NonNull NetworkStatusCallback callback) { callbacks.remove(callback); }
    public enum NetworkType { WIFI, AP, ETHERNET, CELLULAR }
    public interface NetworkStatusCallback {
        default void onNetworkInterfaceLost(String name) { }
        void onNetworkStatusRefreshed();
        void onNetworkConnected(NetworkType networkType);
        void onNetworkDisconnected(NetworkType networkType);
    }
}
