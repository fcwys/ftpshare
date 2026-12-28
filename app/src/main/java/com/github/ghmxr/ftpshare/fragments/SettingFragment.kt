package com.github.ghmxr.ftpshare.fragments

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.PowerManager
import android.provider.Settings
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.CheckBox
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatDelegate
import com.github.ghmxr.ftpshare.Constants
import com.github.ghmxr.ftpshare.MyApplication
import com.github.ghmxr.ftpshare.R
import com.github.ghmxr.ftpshare.activities.MainActivity
import com.github.ghmxr.ftpshare.services.MdnsPublisher
import com.github.ghmxr.ftpshare.ui.DisconnectSelectionDialog
import com.github.ghmxr.ftpshare.ui.RadioSelectionDialog
import com.github.ghmxr.ftpshare.ui.RadioSelectionDialog.ConfirmedCallback
import com.github.ghmxr.ftpshare.utils.CommonUtils

class SettingFragment : androidx.fragment.app.Fragment() {
    private val settings = CommonUtils.getSettingSharedPreferences(MyApplication.getGlobalBaseContext())
    private val editor = settings.edit()
    private var resultCode = Activity.RESULT_CANCELED
    private val ACTIVITY_RESULT = "result_code"
    private var cb_auto_start: CheckBox? = null
    private var tv_disconnect: TextView? = null
    private var tv_night_mode: TextView? = null
    private var tv_language: TextView? = null
    private val mdnsObserver = Runnable { refreshMdnsSettings() }


    override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?): View? {
        return LayoutInflater.from(context).inflate(R.layout.activity_settings, container, false)
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        cb_auto_start = view.findViewById<CheckBox>(R.id.setting_auto_start_cb)
        tv_disconnect = view.findViewById<TextView>(R.id.setting_disconnect_value)
        tv_night_mode = view.findViewById<TextView>(R.id.setting_night_mode_value)
        tv_language = view.findViewById<TextView>(R.id.setting_language_value)
        view.findViewById<View>(R.id.setting_auto_start).setOnClickListener(this::onClick)
        view.findViewById<View>(R.id.setting_disconnect).setOnClickListener(this::onClick)
        view.findViewById<View>(R.id.setting_ignore_battery).setOnClickListener(this::onClick)
        view.findViewById<View>(R.id.setting_night_mode).setOnClickListener(this::onClick)
        view.findViewById<View>(R.id.setting_language).setOnClickListener(this::onClick)
        val mdns = MdnsPublisher.get(requireContext())
        view.findViewById<View>(R.id.setting_mdns_enable).setOnClickListener {
            mdns.setEnabled(!mdns.enabled())
            refreshMdnsSettings()
        }
        view.findViewById<View>(R.id.setting_mdns_host).setOnClickListener { editMdnsHost(mdns) }
        mdns.addObserver(mdnsObserver)
        view.findViewById<View>(R.id.setting_disconnect_http).setOnClickListener {
            val dialog = DisconnectSelectionDialog(requireContext(), true)
            dialog.setOnCancelListener { refreshSettingValues() }
            dialog.show()
        }
        refreshSettingValues()
        refreshMdnsSettings(snapCheckbox = true)
    }

    override fun onResume() {
        super.onResume()
        refreshBatteryIgnoreStatus()
        refreshMdnsSettings(snapCheckbox = true)
    }

    override fun onDestroyView() {
        MdnsPublisher.get(requireContext()).removeObserver(mdnsObserver)
        super.onDestroyView()
    }

    private fun refreshMdnsSettings(snapCheckbox: Boolean = false) {
        val content = view ?: return
        val mdns = MdnsPublisher.get(requireContext())
        val enabled = mdns.enabled()
        content.findViewById<CheckBox>(R.id.setting_mdns_checkbox).apply {
            isChecked = enabled
            if (snapCheckbox) jumpDrawablesToCurrentState()
        }
        content.findViewById<View>(R.id.setting_mdns_host).visibility = if (enabled) View.VISIBLE else View.GONE
        content.findViewById<TextView>(R.id.setting_mdns_host_value).text = mdns.configuredHost()
        content.findViewById<TextView>(R.id.setting_mdns_status).text = if (enabled) {
            mdns.publishedHosts().ifEmpty { getString(R.string.setting_mdns_pending, mdns.configuredHost()) }
        } else {
            getString(R.string.setting_mdns_disabled)
        }
    }

    private fun editMdnsHost(mdns: MdnsPublisher) {
        val box = LayoutInflater.from(requireContext()).inflate(R.layout.layout_allowed_networks, null)
        val content = box as LinearLayout
        content.getChildAt(0).let {
            (it as TextView).text = getString(R.string.setting_mdns_host_description)
        }
        val input = box.findViewById<EditText>(R.id.dialog_edittext).apply {
            hint = getString(R.string.setting_mdns_host_hint)
            inputType = android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_VARIATION_URI
            setText(mdns.configuredHost())
            selectAll()
        }
        val dialog = AlertDialog.Builder(requireContext())
            .setTitle(R.string.setting_mdns_host)
            .setView(box)
            .setNegativeButton(R.string.dialog_button_cancel, null)
            .setPositiveButton(R.string.dialog_button_confirm, null)
            .create()
        dialog.setOnShowListener {
            dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener {
                try {
                    mdns.setHost(input.text.toString())
                    refreshMdnsSettings()
                    dialog.dismiss()
                } catch (_: IllegalArgumentException) {
                    input.error = getString(R.string.setting_mdns_host_invalid)
                }
            }
        }
        dialog.show()
    }

    fun onClick(v: View) {
        when (v.id) {
            R.id.setting_ignore_battery -> {
                val currentContext = context ?: return
                val intent = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS)
                intent.data = Uri.parse("package:${currentContext.packageName}")
                startActivity(intent)
            }
            R.id.setting_night_mode -> {
                RadioSelectionDialog(requireContext(), resources.getString(R.string.setting_night_mode), arrayOf(resources.getString(R.string.setting_night_mode_auto), resources.getString(R.string.setting_night_mode_disabled),
                        resources.getString(R.string.setting_night_mode_enabled), resources.getString(R.string.setting_night_mode_follow_system)), arrayOf(AppCompatDelegate.MODE_NIGHT_AUTO, AppCompatDelegate.MODE_NIGHT_NO, AppCompatDelegate.MODE_NIGHT_YES, AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM),
                        settings.getInt(Constants.PreferenceConsts.NIGHT_MODE, Constants.PreferenceConsts.NIGHT_MODE_DEFAULT),
                        object : ConfirmedCallback<Int> {
                            override fun onConfirmed(selection: String, value: Int) {
                                editor.putInt(Constants.PreferenceConsts.NIGHT_MODE, value)
                                editor.apply()
                                resultCode = Activity.RESULT_OK
                                MyApplication.applyThemePreference()
                                reopen()
                            }
                        }).show()
            }
            R.id.setting_language -> {
                RadioSelectionDialog(requireContext(), resources.getString(R.string.setting_language), arrayOf(resources.getString(R.string.setting_language_follow_system),
                        resources.getString(R.string.setting_language_chinese),
                        resources.getString(R.string.setting_language_english)), arrayOf(Constants.PreferenceConsts.LANGUAGE_FOLLOW_SYSTEM, Constants.PreferenceConsts.LANGUAGE_SIMPLIFIED_CHINESE,
                        Constants.PreferenceConsts.LANGUAGE_ENGLISH),
                        settings.getInt(Constants.PreferenceConsts.LANGUAGE_SETTING, Constants.PreferenceConsts.LANGUAGE_SETTING_DEFAULT),
                        object : ConfirmedCallback<Int> {
                            override fun onConfirmed(selection: String, value: Int) {
                                resultCode = Activity.RESULT_OK
                                editor.putInt(Constants.PreferenceConsts.LANGUAGE_SETTING, value)
                                editor.apply()
                                reopen()
                            }
                        }).show()
            }
            R.id.setting_disconnect -> {
                val dialog = DisconnectSelectionDialog(requireContext())
                dialog.show()
                dialog.setOnCancelListener { refreshSettingValues() }
            }
            R.id.setting_auto_start -> {
                cb_auto_start!!.toggle()
                editor.putBoolean(Constants.PreferenceConsts.START_AFTER_BOOT, cb_auto_start!!.isChecked)
                editor.apply()
            }
            else -> {
            }
        }
    }

    fun processActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        refreshSettingValues()
    }


    private fun refreshSettingValues() {
        if (context == null) return
        refreshBatteryIgnoreStatus()
        cb_auto_start?.isChecked = settings.getBoolean(Constants.PreferenceConsts.START_AFTER_BOOT, Constants.PreferenceConsts.START_AFTER_BOOT_DEFAULT)
        var value_disconnect: String? = ""
        when (settings.getInt(Constants.PreferenceConsts.AUTO_STOP, Constants.PreferenceConsts.AUTO_STOP_DEFAULT)) {
            Constants.PreferenceConsts.AUTO_STOP_NONE -> {
                value_disconnect = resources.getString(R.string.word_none)
            }
            Constants.PreferenceConsts.AUTO_STOP_AP_DISCONNECTED -> {
                value_disconnect = resources.getString(R.string.setting_disconnect_ap_disconnected)
            }
            Constants.PreferenceConsts.AUTO_STOP_WIFI_DISCONNECTED -> {
                value_disconnect = resources.getString(R.string.setting_disconnect_wifi_disconnected)
            }
            Constants.PreferenceConsts.AUTO_STOP_TIME_COUNT -> {
                value_disconnect = resources.getString(R.string.setting_disconnect_time)
            }
            Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE -> {
                value_disconnect = resources.getString(R.string.setting_disconnect_idle)
            }
            else -> {
            }
        }
        tv_disconnect?.text = value_disconnect
        val http = com.github.ghmxr.ftpshare.http.HttpSettings(requireContext()).prefs
        val httpMode = http.getInt(Constants.PreferenceConsts.AUTO_STOP, Constants.PreferenceConsts.AUTO_STOP_DEFAULT)
        val httpLabel = when (httpMode) {
            Constants.PreferenceConsts.AUTO_STOP_WIFI_DISCONNECTED -> R.string.setting_disconnect_wifi_disconnected
            Constants.PreferenceConsts.AUTO_STOP_AP_DISCONNECTED -> R.string.setting_disconnect_ap_disconnected
            Constants.PreferenceConsts.AUTO_STOP_TIME_COUNT -> R.string.setting_disconnect_http_time
            Constants.PreferenceConsts.AUTO_STOP_TRANSFER_IDLE -> R.string.setting_disconnect_idle
            else -> R.string.word_none
        }
        view?.findViewById<TextView>(R.id.setting_disconnect_http_value)?.text = getString(httpLabel)
        var night_mode: String? = ""
        when (settings.getInt(Constants.PreferenceConsts.NIGHT_MODE, Constants.PreferenceConsts.NIGHT_MODE_DEFAULT)) {
            AppCompatDelegate.MODE_NIGHT_AUTO -> {
                night_mode = resources.getString(R.string.setting_night_mode_auto)
            }
            AppCompatDelegate.MODE_NIGHT_NO -> {
                night_mode = resources.getString(R.string.setting_night_mode_disabled)
            }
            AppCompatDelegate.MODE_NIGHT_YES -> {
                night_mode = resources.getString(R.string.setting_night_mode_enabled)
            }
            AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM -> {
                night_mode = resources.getString(R.string.setting_night_mode_follow_system)
            }
            else -> {
            }
        }
        tv_night_mode?.text = night_mode
        var language_value: String? = ""
        when (settings.getInt(Constants.PreferenceConsts.LANGUAGE_SETTING, Constants.PreferenceConsts.LANGUAGE_SETTING_DEFAULT)) {
            Constants.PreferenceConsts.LANGUAGE_FOLLOW_SYSTEM -> {
                language_value = resources.getString(R.string.setting_language_follow_system)
            }
            Constants.PreferenceConsts.LANGUAGE_SIMPLIFIED_CHINESE -> {
                language_value = resources.getString(R.string.setting_language_chinese)
            }
            Constants.PreferenceConsts.LANGUAGE_ENGLISH -> {
                language_value = resources.getString(R.string.setting_language_english)
            }
            else -> {
            }
        }
        tv_language?.text = language_value
    }

    private fun refreshBatteryIgnoreStatus() {
        val batteryArea = view?.findViewById<View>(R.id.setting_ignore_battery) ?: return
        val currentContext = context ?: return
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                val powerManager = currentContext.getSystemService(Context.POWER_SERVICE) as PowerManager
                batteryArea.visibility = if (powerManager.isIgnoringBatteryOptimizations(currentContext.packageName)) View.GONE else View.VISIBLE
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    private fun reopen() {
        activity?.let {
            Intent(it, MainActivity::class.java).apply {
                putExtra(MainActivity.STATE_CURRENT_TAB, 2)
                it.finish()
                it.overridePendingTransition(0, 0)
                startActivity(this)
            }
        }

    }


}
