# FTP Share (Scroll down for English)

一个基于Apache FtpServer组件开发的Android平台实现FTP文件共享的应用。

+ 支持 Android 6.0 及以上版本，提供 FTP 服务端和 FTP 客户端；服务端默认端口为 2121，客户端默认端口为 21；

+ 支持匿名登录和用户登录，登录模式下可同时配置匿名用户与多个普通用户，并为每个用户单独指定共享主路径；

+ 支持简易和高级权限模式：简易模式统一设置是否允许写入，高级模式可分别设置下载文件、上传文件、删除文件、新建目录和改名权限；

+ 可以设定主路径至外置存储（由于 Android 版本和设备型号不同，实际使用可能会有差异）；

+ 支持查看 IPv4 和 IPv6 地址，IPv4 优先显示，过滤链路本地等不适合展示的地址；

+ 提供“显示隐藏文件”开关，默认不显示隐藏文件和文件夹；支持 UTF-8 和 GBK 编码，遇到乱码或传输报错时可尝试切换（Windows 建议 GBK）；

+ 内置 FTP 客户端，可添加和管理连接、浏览目录及传输文件；

+ 可以选择在 WiFi 断开、热点关闭、服务启动指定时间后或无数据传输达到指定时间后自动停止 FTP 服务；无数据传输超时默认 600 秒，有数据传输时重新计时；支持保持唤醒，默认开启；

+ 通知栏显示 FTP 服务运行状态和地址，支持锁屏通知（需系统允许通知及锁屏显示）；

+ 支持深色模式及跟随系统切换，提供中文和英文界面。

关于外部调用FTP服务:

本应用的FTP服务是对外暴露的，如果希望通过其他应用或者自动化应用例如Tasker来启动本应用的FTP服务，请参考下面的代码和参数：

~~~
Intent intent=new Intent();
intent.setComponent(new ComponentName("com.github.ghmxr.ftpshare","com.github.ghmxr.ftpshare.services.FtpService"));
context.startService(intent);//启动FTP服务
context.stopService(intent);//停止FTP服务
~~~


*********************
The English contents are translated by machine:

An application of FTP file sharing based on Android platform developed by Apache FTP server component.

+ Supports Android 6.0 and later, with both an FTP server and an FTP client. The default server port is 2121; the default client port is 21;

+ Supports anonymous and user login. In user login mode, an anonymous account can coexist with multiple named accounts, each with its own shared root directory;

+ Offers simple and advanced permission modes. Simple mode controls write access; advanced mode separately controls downloads, uploads, deletion, directory creation and renaming;

+ Shared root directories can be located on external storage (availability varies by Android version and device);

+ Displays IPv4 and IPv6 addresses, with IPv4 listed first and link-local or other unsuitable addresses filtered out;

+ Provides a hidden-file visibility switch, disabled by default. Supports UTF-8 and GBK encoding; try switching if filenames are garbled or transfers fail (GBK is recommended for Windows);

+ Includes an FTP client for managing connections, browsing directories and transferring files;

+ Can stop the FTP server automatically when Wi-Fi disconnects, the hotspot turns off, a specified time has elapsed since startup, or no data has been transferred for a specified time (600 seconds by default, reset by data transfers). Keep-awake mode is enabled by default;

+ Shows the FTP service status and address in notifications, including on the lock screen when allowed by system settings;

+ Supports dark mode, following the system theme, and Chinese and English interfaces.

About external calls to the FTP service:

The FTP service of this application is exposed to outside. If you want to start the FTP service of this application through other applications or automation applications such as Tasker, please refer to the following codes and parameters:

~~~
Intent intent=new Intent();
intent.setComponent(new ComponentName("com.github.ghmxr.ftpshare","com.github.ghmxr.ftpshare.services.FtpService"));
context.startService(intent);//Start the FTP service
context.stopService(intent);//Stop the FTP service
~~~

*********************

<div align="center">
    <img src="https://github.com/ghmxr/ftpshare/raw/master/preview/ftpshare_1.png" alt="avator" title="" width="200"/>
	<img src="https://github.com/ghmxr/ftpshare/raw/master/preview/ftpshare_2.png" alt="avator" title="" width="200"/>
	<img src="https://github.com/ghmxr/ftpshare/raw/master/preview/ftpshare_3.png" alt="avator" title="" width="200"/>
	<img src="https://github.com/ghmxr/ftpshare/raw/master/preview/ftpshare_4.png" alt="avator" title="" width="200"/>
</div>
