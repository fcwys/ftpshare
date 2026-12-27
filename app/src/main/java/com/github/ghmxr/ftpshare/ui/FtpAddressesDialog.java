package com.github.ghmxr.ftpshare.ui;

import android.content.Context;
import android.content.DialogInterface;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;
import androidx.core.content.ContextCompat;

import androidx.annotation.NonNull;
import androidx.appcompat.app.AlertDialog;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.github.ghmxr.ftpshare.R;
import com.github.ghmxr.ftpshare.adapers.FtpAddressesAdapter;
import com.github.ghmxr.ftpshare.services.MdnsPublisher;

public class FtpAddressesDialog extends AlertDialog {
    private final MdnsPublisher mdns;
    private final Runnable refreshAddresses;

    public FtpAddressesDialog(@NonNull Context context) {
        super(context);
        LinearLayout content = new LinearLayout(context);
        content.setOrientation(LinearLayout.VERTICAL);
        int density = (int) (context.getResources().getDisplayMetrics().density + 0.5f);
        content.addView(new View(context), new LinearLayout.LayoutParams(-1, 16 * density));
        View divider = new View(context);
        divider.setBackgroundColor(ContextCompat.getColor(context, R.color.color_dividing_line));
        content.addView(divider, new LinearLayout.LayoutParams(-1, Math.max(1, density)));
        RecyclerView recyclerView = new RecyclerView(context);
        ViewGroup.LayoutParams layoutParams = new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        recyclerView.setLayoutParams(layoutParams);
        LinearLayoutManager linearLayoutManager = new LinearLayoutManager(getContext());
        linearLayoutManager.setOrientation(LinearLayoutManager.VERTICAL);
        recyclerView.setLayoutManager(linearLayoutManager);
        FtpAddressesAdapter adapter = new FtpAddressesAdapter(context);
        recyclerView.setAdapter(adapter);
        mdns = MdnsPublisher.get(context);
        refreshAddresses = adapter::refreshAddresses;
        content.addView(recyclerView);
        setTitle(context.getResources().getString(R.string.item_ftp_addresses));
        setView(content);
        setButton(AlertDialog.BUTTON_NEGATIVE, context.getResources().getString(R.string.dialog_button_cancel), new DialogInterface.OnClickListener() {
            @Override
            public void onClick(DialogInterface dialog, int which) {
            }
        });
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
}
