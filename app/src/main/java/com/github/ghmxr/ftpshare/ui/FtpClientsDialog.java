package com.github.ghmxr.ftpshare.ui;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.ListView;
import android.widget.TextView;
import android.widget.LinearLayout;
import androidx.core.content.ContextCompat;
import androidx.appcompat.app.AlertDialog;
import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.services.FtpService;
import java.util.ArrayList;
import java.util.List;

public final class FtpClientsDialog {
    private FtpClientsDialog() { }

    public static void show(Context context) {
        List<FtpService.ConnectedClient> clients = FtpService.getConnectedClients();
        LinearLayout content = new LinearLayout(context);
        content.setOrientation(LinearLayout.VERTICAL);
        int density = (int) (context.getResources().getDisplayMetrics().density + 0.5f);
        View titleGap = new View(context);
        content.addView(titleGap, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 16 * density));
        View titleDivider = new View(context);
        titleDivider.setBackgroundColor(ContextCompat.getColor(context, R.color.color_dividing_line));
        int dividerHeight = Math.max(1, density);
        content.addView(titleDivider, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dividerHeight));
        ListView list = new BoundedListView(context, 320 * density);
        list.setDivider(null);
        list.setDividerHeight(0);
        TextView empty = new TextView(context);
        empty.setText(R.string.ftp_clients_empty);
        empty.setGravity(android.view.Gravity.CENTER);
        empty.setPadding(16 * density, 20 * density, 16 * density, 20 * density);
        content.addView(list, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        content.addView(empty, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        list.setEmptyView(empty);

        ClientAdapter adapter = new ClientAdapter(context, clients);
        list.setAdapter(adapter);
        AlertDialog dialog = new AlertDialog.Builder(context).setTitle(R.string.item_ftp_clients)
                .setView(content).setNegativeButton(R.string.dialog_button_cancel, null).create();
        adapter.setOnDisconnect(client -> new AlertDialog.Builder(context)
                .setTitle(R.string.ftp_client_disconnect_title)
                .setMessage(context.getString(R.string.ftp_client_disconnect_confirm, client.label()))
                .setNegativeButton(R.string.dialog_button_cancel, null)
                .setPositiveButton(R.string.word_disconnect, (d, which) -> {
                    FtpService.disconnectClient(client.id);
                    new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(() -> {
                        adapter.replace(FtpService.getConnectedClients());
                    }, 350);
                }).show());
        dialog.show();
    }

    private interface DisconnectCallback { void onDisconnect(FtpService.ConnectedClient client); }

    private static final class BoundedListView extends ListView {
        private final int maxHeight;
        BoundedListView(Context context, int maxHeight) { super(context); this.maxHeight = maxHeight; }
        @Override protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
            int parentMax = MeasureSpec.getMode(heightMeasureSpec) == MeasureSpec.UNSPECIFIED
                    ? maxHeight : Math.min(maxHeight, MeasureSpec.getSize(heightMeasureSpec));
            int boundedHeight = MeasureSpec.makeMeasureSpec(parentMax, MeasureSpec.AT_MOST);
            super.onMeasure(widthMeasureSpec, boundedHeight);
        }
    }

    private static final class ClientAdapter extends BaseAdapter {
        private final Context context;
        private final List<FtpService.ConnectedClient> clients = new ArrayList<>();
        private DisconnectCallback callback;
        ClientAdapter(Context context, List<FtpService.ConnectedClient> clients) {
            this.context = context;
            this.clients.addAll(clients);
        }
        void setOnDisconnect(DisconnectCallback callback) { this.callback = callback; }
        void replace(List<FtpService.ConnectedClient> next) {
            clients.clear(); clients.addAll(next); notifyDataSetChanged();
        }
        @Override public int getCount() { return clients.size(); }
        @Override public Object getItem(int position) { return clients.get(position); }
        @Override public long getItemId(int position) { return clients.get(position).id.hashCode(); }
        @Override public View getView(int position, View convertView, ViewGroup parent) {
            View row = convertView == null ? LayoutInflater.from(context).inflate(R.layout.item_ftp_connected_client, parent, false) : convertView;
            FtpService.ConnectedClient client = clients.get(position);
            row.findViewById(R.id.client_divider).setVisibility(position < getCount() - 1 ? View.VISIBLE : View.GONE);
            ((TextView) row.findViewById(R.id.ftp_client_label)).setText(client.label());
            row.findViewById(R.id.ftp_client_disconnect).setOnClickListener(v -> {
                if (callback != null) callback.onDisconnect(client);
            });
            return row;
        }
    }
}
