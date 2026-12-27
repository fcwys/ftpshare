package com.github.ghmxr.ftpshare.services;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.wifi.WifiManager;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;

import com.github.ghmxr.ftpshare.utils.CommonUtils;
import com.github.ghmxr.ftpshare.utils.NetworkStatusMonitor;

import java.io.IOException;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;
import java.security.SecureRandom;
import java.util.function.Consumer;
import java.util.regex.Pattern;

import javax.jmdns.JmDNS;
import javax.jmdns.impl.JmDNSImpl;

/** Publishes a shared host name while either sharing service is listening. */
public final class MdnsPublisher {
    private static final String ENABLED = "mdns_enabled";
    private static final String HOST = "mdns_host";
    private static final String DEFAULT_HOST = "mdns_default_host";
    private static final Pattern HOST_NAME = Pattern.compile(
            "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.local\\.?", Pattern.CASE_INSENSITIVE);
    private static MdnsPublisher instance;
    private static final Random HOST_RANDOM = new SecureRandom();

    public static synchronized MdnsPublisher get(Context context) {
        if (instance == null) instance = new MdnsPublisher(context.getApplicationContext());
        return instance;
    }

    private final SharedPreferences settings;
    private final WifiManager wifi;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final Set<Runnable> observers = new HashSet<>();
    private final ScheduledExecutorService worker = Executors.newSingleThreadScheduledExecutor(task -> {
        Thread thread = new Thread(task, "mdns-publisher");
        thread.setDaemon(true);
        return thread;
    });

    // Publication state and socket operations are confined to the worker.
    private final Set<Object> services = new HashSet<>();
    private final Map<Object, Consumer<List<String>>> hostListeners = new HashMap<>();
    private final Map<InterfaceKey, Binding> bindings = new HashMap<>();
    private final Set<String> lostInterfaces = new HashSet<>();
    private ScheduledFuture<?> poll;
    private WifiManager.MulticastLock multicastLock;
    private String activeHost = "";
    private volatile List<String> publishedHosts = Collections.emptyList();
    private volatile boolean watchingNetwork;
    private final Runnable reconcileNetwork = () -> worker.execute(this::refreshPublication);
    private final NetworkStatusMonitor.NetworkStatusCallback networkCallback = new NetworkStatusMonitor.NetworkStatusCallback() {
        @Override public void onNetworkInterfaceLost(String name) {
            worker.execute(() -> { if (watchingNetwork) lostInterfaces.add(name); });
        }
        @Override public void onNetworkStatusRefreshed() {
            if (!watchingNetwork) return;
            main.removeCallbacks(reconcileNetwork);
            main.postDelayed(reconcileNetwork, 75);
        }
        @Override public void onNetworkConnected(NetworkStatusMonitor.NetworkType type) { }
        @Override public void onNetworkDisconnected(NetworkStatusMonitor.NetworkType type) { }
    };

    private static final class InterfaceKey {
        final String name;
        final int index;
        InterfaceKey(NetworkInterface network) {
            this.name = network.getName();
            this.index = network.getIndex();
        }

        @Override public boolean equals(Object other) {
            if (!(other instanceof InterfaceKey)) return false;
            InterfaceKey key = (InterfaceKey) other;
            return index == key.index && name.equals(key.name);
        }

        @Override public int hashCode() { return 31 * name.hashCode() + index; }
    }

    private static final class Binding {
        final InetAddress address;
        final JmDNS dns;

        Binding(InetAddress address, JmDNS dns) {
            this.address = address;
            this.dns = dns;
        }
    }

    private MdnsPublisher(Context context) {
        settings = CommonUtils.getSettingSharedPreferences(context);
        wifi = context.getSystemService(WifiManager.class);
    }

    public static String normalizeHost(String input) {
        String host = input.trim();
        if (host.isEmpty()) throw new IllegalArgumentException("Invalid mDNS host name");
        if (!HOST_NAME.matcher(host).matches()) throw new IllegalArgumentException("Invalid mDNS host name");
        if (host.endsWith(".")) host = host.substring(0, host.length() - 1);
        return host.toLowerCase(Locale.ROOT);
    }

    static String generatedDefaultHost(int suffix) {
        if (suffix < 0 || suffix > 99999) throw new IllegalArgumentException("Invalid default host suffix");
        return String.format(Locale.ROOT, "fs%05d.local", suffix);
    }

    public boolean enabled() { return settings.getBoolean(ENABLED, true); }
    public String configuredHost() {
        String configured = settings.getString(HOST, null);
        return configured == null ? defaultHost() : configured;
    }

    private synchronized String defaultHost() {
        String host = settings.getString(DEFAULT_HOST, null);
        if (host != null) return host;
        host = generatedDefaultHost(HOST_RANDOM.nextInt(100000));
        settings.edit().putString(DEFAULT_HOST, host).apply();
        return host;
    }
    public String publishedHosts() { return android.text.TextUtils.join(", ", publishedHostNames()); }
    public List<String> publishedHostNames() { return enabled() ? publishedHosts : Collections.emptyList(); }

    public void setEnabled(boolean enabled) {
        settings.edit().putBoolean(ENABLED, enabled).apply();
        worker.execute(this::refreshSchedule);
    }

    public void setHost(String input) {
        String value = input.trim().isEmpty() ? null : normalizeHost(input);
        if (value == null) settings.edit().remove(HOST).apply();
        else settings.edit().putString(HOST, value).apply();
        worker.execute(this::refreshSchedule);
    }

    public void addObserver(Runnable observer) { observers.add(observer); }
    public void removeObserver(Runnable observer) { observers.remove(observer); }

    public void setListening(Object service, boolean listening) {
        setListening(service, listening, null);
    }

    void setListening(Object service, boolean listening, Consumer<List<String>> hostListener) {
        worker.execute(() -> {
            if (listening) services.add(service);
            else services.remove(service);
            hostListeners.remove(service);
            refreshSchedule();
            if (listening && hostListener != null) {
                hostListeners.put(service, hostListener);
                hostListener.accept(publishedHosts);
                notifyObservers();
            }
        });
    }

    private void refreshSchedule() {
        if (poll != null) poll.cancel(false);
        boolean active = enabled() && !services.isEmpty();
        if (active != watchingNetwork) {
            watchingNetwork = active;
            if (active) NetworkStatusMonitor.addNetworkStatusCallback(networkCallback);
            else {
                NetworkStatusMonitor.removeNetworkStatusCallback(networkCallback);
                main.removeCallbacks(reconcileNetwork);
                lostInterfaces.clear();
            }
        }
        refreshPublication();
        poll = active
                ? worker.scheduleWithFixedDelay(this::refreshPublication, 2, 2, TimeUnit.SECONDS)
                : null;
    }

    private void refreshPublication() {
        String host = enabled() && !services.isEmpty() ? configuredHost() : "";
        if (!activeHost.equals(host)) {
            clearBindings();
            activeHost = host;
            updatePublishedHosts(Collections.emptyList());
        }
        if (host.isEmpty()) return;

        try {
            Map<InterfaceKey, Inet4Address> addresses = multicastAddresses();
            Iterator<Map.Entry<InterfaceKey, Binding>> existing = bindings.entrySet().iterator();
            while (existing.hasNext()) {
                Map.Entry<InterfaceKey, Binding> entry = existing.next();
                Binding binding = entry.getValue();
                if (lostInterfaces.contains(entry.getKey().name)
                        || !binding.address.equals(addresses.get(entry.getKey()))) {
                    close(binding.dns);
                    existing.remove();
                }
            }
            lostInterfaces.clear();
            if (addresses.isEmpty()) {
                releaseMulticastLock();
            } else {
                acquireMulticastLock();
                String label = host.substring(0, host.length() - 6);
                for (Map.Entry<InterfaceKey, Inet4Address> entry : addresses.entrySet()) {
                    if (bindings.containsKey(entry.getKey())) continue;
                    try {
                        JmDNS dns = JmDNS.create(entry.getValue(), label);
                        bindings.put(entry.getKey(), new Binding(entry.getValue(), dns));
                    } catch (IOException | RuntimeException e) {
                        Log.w("MdnsPublisher", "Could not publish on " + entry.getKey().name
                                + " at " + entry.getValue().getHostAddress(), e);
                    }
                }
                if (bindings.isEmpty()) releaseMulticastLock();
            }
        } catch (SocketException | RuntimeException e) {
            Log.w("MdnsPublisher", "Could not update the local mDNS interfaces", e);
        }

        Set<String> names = new TreeSet<>();
        for (Binding binding : bindings.values()) {
            if (binding.dns instanceof JmDNSImpl && !((JmDNSImpl) binding.dns).isAnnounced()) continue;
            String hostName = binding.dns.getHostName();
            names.add(hostName.endsWith(".") ? hostName.substring(0, hostName.length() - 1) : hostName);
        }
        updatePublishedHosts(new ArrayList<>(names));
    }

    private Map<InterfaceKey, Inet4Address> multicastAddresses() throws SocketException {
        Map<InterfaceKey, Inet4Address> result = new HashMap<>();
        Enumeration<NetworkInterface> interfaces = NetworkInterface.getNetworkInterfaces();
        while (interfaces != null && interfaces.hasMoreElements()) {
            NetworkInterface network = interfaces.nextElement();
            if (!network.isUp() || !network.supportsMulticast() || network.isLoopback()
                    || network.isPointToPoint()) continue;
            List<InetAddress> addresses = Collections.list(network.getInetAddresses());
            InterfaceKey key = new InterfaceKey(network);
            Binding existing = bindings.get(key);
            Inet4Address preferred = preferredIpv4Address(addresses, existing == null ? null : existing.address);
            if (preferred != null) result.put(key, preferred);
        }
        return result;
    }

    static Inet4Address preferredIpv4Address(List<InetAddress> addresses, InetAddress current) {
        Inet4Address preferred = null;
        for (InetAddress address : addresses) {
            if (!(address instanceof Inet4Address)
                    || address.isAnyLocalAddress() || address.isLoopbackAddress() || address.isMulticastAddress()) continue;
            if (preferred == null
                    || (preferred.isLinkLocalAddress() && !address.isLinkLocalAddress())
                    || (preferred.isLinkLocalAddress() == address.isLinkLocalAddress()
                        && (address.equals(current) || (!preferred.equals(current)
                            && address.getHostAddress().compareTo(preferred.getHostAddress()) < 0)))) {
                preferred = (Inet4Address) address;
            }
        }
        return preferred;
    }

    private void acquireMulticastLock() {
        if (wifi == null || multicastLock != null) return;
        WifiManager.MulticastLock lock = wifi.createMulticastLock("FTPShare:mDNS");
        lock.setReferenceCounted(false);
        lock.acquire();
        multicastLock = lock;
    }

    private void releaseMulticastLock() {
        if (multicastLock == null) return;
        try { multicastLock.release(); }
        catch (RuntimeException e) { Log.w("MdnsPublisher", "Could not release multicast lock", e); }
        finally { multicastLock = null; }
    }

    private void clearBindings() {
        for (Binding binding : bindings.values()) close(binding.dns);
        bindings.clear();
        releaseMulticastLock();
    }

    private static void close(JmDNS dns) {
        try { dns.close(); }
        catch (IOException | RuntimeException e) { Log.w("MdnsPublisher", "Could not close mDNS", e); }
    }

    private void updatePublishedHosts(List<String> names) {
        if (publishedHosts.equals(names)) return;
        List<String> snapshot = Collections.unmodifiableList(names);
        for (Consumer<List<String>> listener : hostListeners.values()) listener.accept(snapshot);
        publishedHosts = snapshot;
        notifyObservers();
    }

    private void notifyObservers() {
        main.post(() -> {
            for (Runnable observer : new HashSet<>(observers)) observer.run();
        });
    }
}
