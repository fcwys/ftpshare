package com.github.ghmxr.ftpshare.ui;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Paint;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AlertDialog;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.http.HttpSettings;
import com.github.ghmxr.ftpshare.services.HttpService;
import com.github.ghmxr.ftpshare.services.MdnsPublisher;
import com.github.ghmxr.ftpshare.utils.NetworkEnvironmentUtil;
import java.util.ArrayList;

/** Uses the same address row layout and copy interaction as the FTP address dialog. */
public final class HttpAddressesDialog extends AlertDialog {
    private final MdnsPublisher mdns;
    private final Runnable refreshAddresses;

    public HttpAddressesDialog(@NonNull Context context) {
        super(context);
        ArrayList<String> addresses = new ArrayList<>();
        HttpSettings settings = new HttpSettings(context);
        int port = settings.port();
        String scheme = settings.scheme();
        mdns = MdnsPublisher.get(context);
        LinearLayout content = new LinearLayout(context);
        content.setOrientation(LinearLayout.VERTICAL);
        int density = (int) (context.getResources().getDisplayMetrics().density + 0.5f);
        content.addView(new View(context), new LinearLayout.LayoutParams(-1, 16 * density));
        View divider = new View(context);
        divider.setBackgroundColor(ContextCompat.getColor(context, R.color.color_dividing_line));
        content.addView(divider, new LinearLayout.LayoutParams(-1, Math.max(1, density)));
        RecyclerView list = new RecyclerView(context);
        list.setLayoutParams(new ViewGroup.LayoutParams(-1, -2));
        list.setLayoutManager(new LinearLayoutManager(context));
        RecyclerView.Adapter<AddressHolder> adapter = new RecyclerView.Adapter<AddressHolder>() {
            @NonNull @Override public AddressHolder onCreateViewHolder(@NonNull ViewGroup parent, int type) {
                return new AddressHolder(LayoutInflater.from(context).inflate(R.layout.item_ftp_address, parent, false));
            }
            @Override public void onBindViewHolder(@NonNull AddressHolder holder, int position) {
                holder.itemView.findViewById(R.id.address_divider).setVisibility(position < getItemCount() - 1 ? View.VISIBLE : View.GONE);
                holder.text.setText(addresses.get(position));
                holder.text.getPaint().setFlags(Paint.UNDERLINE_TEXT_FLAG);
                holder.itemView.setOnClickListener(v -> {
                    ClipboardManager clipboard = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
                    clipboard.setPrimaryClip(ClipData.newPlainText("HTTP", holder.text.getText()));
                    Toast.makeText(context, R.string.attention_clipboard, Toast.LENGTH_SHORT).show();
                });
            }
            @Override public int getItemCount() { return addresses.size(); }
        };
        list.setAdapter(adapter);
        refreshAddresses = () -> {
            addresses.clear();
            for (String host : HttpService.mdnsAddressHosts(context))
                addresses.add(scheme + "://" + host + ":" + port + "/");
            for (String ip : NetworkEnvironmentUtil.getLocalIpAddresses())
                addresses.add(scheme + "://" + (ip.contains(":") ? "[" + ip + "]" : ip) + ":" + port + "/");
            adapter.notifyDataSetChanged();
        };
        content.addView(list);
        setTitle(settings.https() ? R.string.http_address_https : R.string.http_address_http);
        setView(content);
        setButton(BUTTON_NEGATIVE, context.getString(R.string.dialog_button_cancel), (dialog, which) -> { });
    }

    @Override protected void onStart() {
        super.onStart();
        mdns.addObserver(refreshAddresses);
        refreshAddresses.run();
    }

    @Override protected void onStop() {
        mdns.removeObserver(refreshAddresses);
        super.onStop();
    }
    private static final class AddressHolder extends RecyclerView.ViewHolder {
        final TextView text;
        AddressHolder(View view) { super(view); text = view.findViewById(R.id.tv_ftp_address); }
    }
}
