package com.github.ghmxr.ftpshare.adapers;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Paint;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.services.MdnsPublisher;
import com.github.ghmxr.ftpshare.utils.CommonUtils;
import com.github.ghmxr.ftpshare.utils.NetworkEnvironmentUtil;

import java.util.ArrayList;

public class FtpAddressesAdapter extends RecyclerView.Adapter<FtpAddressesAdapter.ViewHolder> {

    private final ArrayList<String> ftpAddresses = new ArrayList<>();
    private final Context context;

    public FtpAddressesAdapter(@NonNull Context context) {
        this.context = context;
        refreshAddresses();
    }

    public void refreshAddresses() {
        ftpAddresses.clear();
        for (String host : MdnsPublisher.get(context).publishedHostNames()) {
            ftpAddresses.add(CommonUtils.getFtpServiceAddress(context, host));
        }
        for (String ip : NetworkEnvironmentUtil.getLocalIpAddresses()) {
            ftpAddresses.add(CommonUtils.getFtpServiceAddress(context, ip));
        }
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public ViewHolder onCreateViewHolder(@NonNull ViewGroup viewGroup, int i) {
        return new ViewHolder(LayoutInflater.from(context).inflate(R.layout.item_ftp_address, viewGroup, false));
    }

    @Override
    public void onBindViewHolder(@NonNull final ViewHolder viewHolder, int i) {
        viewHolder.itemView.findViewById(R.id.address_divider).setVisibility(i < getItemCount() - 1 ? View.VISIBLE : View.GONE);
        viewHolder.tv.getPaint().setFlags(Paint.UNDERLINE_TEXT_FLAG);
        viewHolder.tv.setText(ftpAddresses.get(i));
        viewHolder.itemView.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                try {
                    ClipboardManager manager = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
                    manager.setPrimaryClip(ClipData.newPlainText("message", viewHolder.tv.getText().toString()));
                    Toast.makeText(context, context.getResources().getString(R.string.attention_clipboard), Toast.LENGTH_SHORT).show();
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        });
    }

    @Override
    public int getItemCount() {
        return ftpAddresses.size();
    }

    static class ViewHolder extends RecyclerView.ViewHolder {
        private TextView tv;

        ViewHolder(@NonNull View itemView) {
            super(itemView);
            tv = itemView.findViewById(R.id.tv_ftp_address);
        }
    }
}
