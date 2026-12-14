package com.github.ghmxr.ftpshare.data

import android.content.Intent
import com.github.ghmxr.ftpshare.Constants
import com.github.ghmxr.ftpshare.MyApplication
import com.github.ghmxr.ftpshare.R
import com.github.ghmxr.ftpshare.fragments.ClientFragment
import com.github.ghmxr.ftpshare.utils.StorageUtil
import org.apache.commons.net.ftp.FTPClient
import com.github.ghmxr.ftpshare.ftpclient.FtpConnection
import org.json.JSONObject

data class ClientBean constructor(var _id: Int, var nickName: String, var userName: String, var password: String, var host: String, var port: Int) {
    enum class Status {
        CONNECTED, CONNECTING, DISCONNECTED, DISCONNECTING
    }

    @Transient
    val client: FTPClient = FTPClient()

    @Transient
    @Volatile
    var status: Status = Status.DISCONNECTED

    @Transient
    val connectCallbacks = ArrayList<(Boolean, Exception?) -> Unit>()

    @Transient
    val disconnectCallbacks = ArrayList<(Exception?) -> Unit>()

    /*@Transient
    var isConnecting=false

    @Transient
    var isDisconnecting=false*/
    /*get() {
        field = if (FTPReply.isPositiveCompletion(client.replyCode)) {
            Status.CONNECTED
        } else {
            Status.DISCONNECTED
        }
        return field
    }*/

    var downloadPath = StorageUtil.getMainStoragePath() + "/Download/FTPShare/$nickName"

    var downloadConfirm = true

    var encode: String = Constants.Charset.CHAR_UTF

    var passiveMode = false

    var connectTimeout = 10 //second

    constructor() : this(-1, MyApplication.getGlobalBaseContext().resources.getString(R.string.client_initial_nickname), "", "",
            MyApplication.getGlobalBaseContext().resources.getString(R.string.client_initial_host), Constants.FTPConsts.CLIENT_PORT_DEFAULT)

    constructor(jsonObject: JSONObject) : this(jsonObject.optInt("_id"), jsonObject.optString("nickName"),
            jsonObject.optString("userName"), jsonObject.optString("password"), jsonObject.optString("host"),
            jsonObject.optInt("port", Constants.FTPConsts.CLIENT_PORT_DEFAULT)) {
        downloadPath = jsonObject.optString("downloadPath")
        downloadConfirm = jsonObject.optBoolean("downloadConfirm")
        encode = jsonObject.optString("encode")
        passiveMode = jsonObject.optBoolean("passiveMode")
        connectTimeout = jsonObject.optInt("connectTimeout")
    }

    fun connect(callback: ((Boolean, Exception?) -> Unit)?) {
        callback?.let {
            synchronized(connectCallbacks) {
                connectCallbacks.add(it)
            }
        }
        if (status == Status.CONNECTING) {
            return
        }
        status = Status.CONNECTING
        Thread {
            synchronized(client) {
                try {
                    val login = FtpConnection.connect(client, host, port,
                        if (userName.isEmpty()) Constants.FTPConsts.NAME_ANONYMOUS else userName,
                        password, encode, passiveMode, connectTimeout)
                    status = if (login) Status.CONNECTED else Status.DISCONNECTED
                    invokeConnectCallbacksAndClear(login, null)
                } catch (e: Exception) {
                    status = Status.DISCONNECTED
                    /*MyApplication.handler.post {
                        callback?.invoke(false, e)
                    }*/
                    invokeConnectCallbacksAndClear(false, e)
                }
            }
        }.start()
    }

    fun disconnect(callback: ((Exception?) -> Unit)?) {
        callback?.let {
            synchronized(disconnectCallbacks) {
                disconnectCallbacks.add(it)
            }
        }
        if (status == Status.DISCONNECTING) {
            return
        }
        status = Status.DISCONNECTING
        Thread {
            synchronized(client) {
                try {
                    client.disconnect()
                    status = Status.DISCONNECTED
                    /*MyApplication.handler.post {
                        callback?.invoke(null)
                    }*/
                    invokeDisconnectCallbacksAndClear(null)
                } catch (e: Exception) {
                    status = Status.DISCONNECTED
                    /*MyApplication.handler.post {
                        callback?.invoke(e)
                    }*/
                    invokeDisconnectCallbacksAndClear(e)
                }
            }
        }.start()
    }

    private fun invokeConnectCallbacksAndClear(b: Boolean, e: Exception?) {
        val pending = synchronized(connectCallbacks) {
            connectCallbacks.toList().also { connectCallbacks.clear() }
        }
        MyApplication.handler.post {
            for (callback in pending) callback.invoke(b, e)
            val context = MyApplication.getGlobalBaseContext()
            context.sendBroadcast(Intent(ClientFragment.ACTION_REFRESH_LIST).setPackage(context.packageName))
        }
    }

    private fun invokeDisconnectCallbacksAndClear(e: Exception?) {
        val pending = synchronized(disconnectCallbacks) {
            disconnectCallbacks.toList().also { disconnectCallbacks.clear() }
        }
        MyApplication.handler.post {
            for (callback in pending) callback.invoke(e)
        }
    }

    fun toJsonObject(): JSONObject =
            JSONObject().apply {
                put("userName", userName)
                put("password", password)
                put("host", host)
                put("port", port)
                put("nickName", nickName)
                put("_id", _id)
                put("downloadPath", downloadPath)
                put("downloadConfirm", downloadConfirm)
                put("encode", encode)
                put("passiveMode", passiveMode)
                put("connectTimeout", connectTimeout)
            }


}
