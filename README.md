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

## HTTP 文件共享

在底栏进入“HTTP服务”，启动后使用浏览器访问设备地址，默认端口为 `8080`。支持文件浏览、上传下载、ZIP 打包及图片和视频预览，可选择启用 HTTPS。

HTTP 与 FTP 使用独立账户，可为用户配置共享目录和上传权限；支持匿名访问、网段限制、自动停止及系统快捷开关。网页支持中英文、深浅色主题、搜索、收藏和常用文件操作。

## Build 18 界面调整

Android 设置行统一为最小 64dp，弹出菜单和单选菜单项统一为最小 48dp，长文字可自动增高。FTP / HTTP 地址项位于列表末尾，显示时保留上方分割线，不显示下方分割线。关于页显示 Build 18，并缩小内容与确定按钮之间的空白。

## 本地构建与签名

需要 JDK 17、Android SDK 36 和 Gradle 9.9.4。本地脚本默认使用 `.buildenv/jdk-17.0.12`、`.buildenv/gradle-9.9.4`，SDK 路径配置在未跟踪的 `local.properties` 中。

运行 `./build-local.ps1` 默认执行单元测试并生成 Release APK（不生成 Debug APK）；仅生成安装包可运行 `./build-local.ps1 -GradleArguments assembleRelease`。未签名安装包输出到 `app/build/outputs/apk/release/app-release-unsigned.apk`，安装前需使用自己的证书签名。

根目录的 `sign-apk.ps1` 纳入版本管理；`.buildenv`、JDK、SDK、Gradle 缓存、所有 `*.keystore` 密钥、构建产物和 `UI参考` 素材保留在本地。

自有证书签名（PowerShell）：将 `app.keystore` 放入项目根目录，运行 `.\sign-apk.ps1 -KeyAlias 你的别名`。脚本默认编译 Release APK，交互输入密码后执行对齐、签名和验证。密钥密码相同时可加 `-SameKeyPassword`。签名现有 APK 使用 `-ApkPath 路径`，自定义证书使用 `-KeystorePath 路径`，自定义输出使用 `-OutputPath 路径`。默认输出 `app/build/outputs/apk/release/app-release-signed.apk`，已存在时请指定新的输出文件名。签名过程的对齐文件和临时签名文件统一放在 `.buildenv` 中，并在结束时清理。证书和密码无需写入 Gradle 或源码。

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

## HTTP file sharing

Open the HTTP service tab and start sharing, then visit the device address in a browser (default port: `8080`). Supports uploads, downloads, ZIP archives, image and video previews, and optional HTTPS.

HTTP uses separate accounts with shared folders and upload permissions. Anonymous access, network restrictions, automatic stop, and a Quick Settings tile are available. The web interface supports Chinese and English, themes, search, favorites, and common file operations.

Run `./build-local.ps1` to test and build the Release APK. Use `./sign-apk.ps1` to sign it with `app.keystore` in the project root. Signing temporary files stay in `.buildenv`; keys, local tools, and build outputs are excluded from Git.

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
