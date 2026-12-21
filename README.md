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

HTTP 与 FTP 使用独立账户，可为用户配置共享目录和权限，普通账号及匿名用户均支持与 FTP 相同的简易和高级权限模式。简易模式设置是否允许写入，下载始终允许；高级模式可分别控制下载、上传、删除、重命名和新建文件夹。旧账号保留原有权限，切换模式会保留高级配置。支持匿名访问、网段限制、自动停止及系统快捷开关。网页支持中英文、深浅色主题、搜索、收藏和常用文件操作。

预览和缩略图受下载权限控制；上传自动创建目录需要新建文件夹权限；复制需要下载及上传权限，复制文件夹还需要新建文件夹权限；移动使用重命名权限，复制或移动时替换已有项目还需要删除权限。与 FTP 上传覆盖行为一致，上传替换同名文件使用上传权限。网页入口和服务端接口均执行权限检查。

HTTP 服务页可设置“单文件上传限制”，单位为 GB，默认 10，设置为 0 时不限单文件大小，支持小数；1 GB = 1000 MB。菜单自动显示当前 GB/MB 数值，旧版已保存的限制按原字节数保留。上传前会检查大小和可用空间，并为并发上传预留空间；写入期间持续检查磁盘空间，保留 64 MiB 余量。设备上的其他应用仍可能同时消耗空间，因此磁盘检查属于尽力保护。

HTTP 文件传输最多同时进行 4 个，额外传输请求返回繁忙状态，目录浏览仍使用剩余请求线程。连接连续 60 秒没有实际 Socket 读写进展时自动关闭，上传临时文件随之清理。此超时不限制持续有进展的传输总时长。

HTTP 账户设置与 FTP 的模式一致：匿名模式仅启用该模式的匿名用户，不能添加普通用户；登录模式可添加多个普通用户和一个匿名用户，分别设置共享目录及权限。切换模式会保留已有账户；登录模式下添加或删除匿名用户不会切换模式。

### 在线文件预览

在 HTTP 服务页面开启“启用文档在线预览”后，网页中受支持文件的右键菜单会显示“预览”。所有预览库、字体、Worker 和 WASM 均随应用提供，无需连接外网或加载 CDN。

| 类型 | 常见格式 |
| --- | --- |
| Office / OpenDocument | Word、Excel、PowerPoint，含 `doc/docx`、`xls/xlsx`、`ppt/pptx`、`odt/ods/odp` 等 |
| WPS | `wps/wpt`、`et/ett`、`dps/dpt`，按实际 Office 文件容器兼容识别 |
| PDF / OFD | `pdf`、`ofd` |
| Markdown、代码与文本 | Markdown（含 Mermaid）、常见代码、JSON/XML、配置文件、日志及字幕文本等 |
| 邮件 | `eml`、`msg` |
| 绘图与思维导图 | Draw.io（`drawio/dio`）、Excalidraw、XMind |
| CAD | `dwg`、`dxf`，支持图层开关、缩放及适应视图 |

图片和视频继续使用网页内置预览。预览能力受文件版本与内容影响，WPS 私有格式、加密文件和部分复杂排版或 CAD 图元可能无法完整显示，可下载后使用原生软件打开。

目录地址使用 `/?path=Documents/Work`，支持复制链接直达、刷新保留目录及浏览器前进后退；目录不存在时返回共享主目录。

注：文件预览使用了开源库[File Viewer](https://github.com/flyfish-dev/file-viewer)，感谢原作者！

## 本地构建

### 构建环境准备

环境准备、构建及签名脚本统一放在项目根目录的 `scripts/` 中；前端构建工程、依赖和本地辅助工具放在 `.buildenv/`，不提交到 Git。以下命令均在项目根目录运行；Windows x64 使用 PowerShell 5.1 或更高版本，Linux x64（glibc）、macOS Intel / Apple Silicon 使用 Bash。Shell 环境准备脚本还需要 Python 3.9 或更高版本；Windows 请使用 `.ps1`，无需安装 Bash 或 Python。

| 组件 | 版本及用途 | 项目内路径 | 官方下载入口 |
| --- | --- | --- | --- |
| JDK | 17.0.12；编译及签名，自动安装使用 Eclipse Temurin 17.0.12+7 | `.buildenv/jdk-17.0.12/` | [Eclipse Temurin](https://adoptium.net/temurin/releases/?version=17) |
| Gradle | 当前为 9.9.4；准备脚本读取 Wrapper 中的版本及校验值 | `.buildenv/gradle-9.9.4/` | [Gradle distributions](https://services.gradle.org/distributions/) |
| Android Command-line Tools | 19.0；提供独立的 SDK Manager | `.buildenv/.android-sdk/cmdline-tools/19.0/` | [Android 命令行工具](https://developer.android.com/studio#command-tools)；固定版本由脚本从官方仓库索引解析 |
| Android SDK Platform | API 36；准备脚本读取 `app/build.gradle` 的 `compileSdk` | `.buildenv/.android-sdk/platforms/android-36/` | [SDK Manager](https://developer.android.com/tools/sdkmanager) 中的 `platforms;android-36` |
| Android Build Tools | 36.0.0；APK 打包、对齐及签名 | `.buildenv/.android-sdk/build-tools/36.0.0/` | SDK Manager 中的 `build-tools;36.0.0` |
| Android Platform Tools | 由 SDK Manager 安装；包含真机调试用的 `adb` | `.buildenv/.android-sdk/platform-tools/` | [Platform Tools](https://developer.android.com/tools/releases/platform-tools) |

首次运行需要联网访问 Adoptium / GitHub、Gradle 和 Google 下载服务；首次构建还会从项目配置的 Google Maven、Maven Central 等仓库下载依赖。无需预先安装 Android Studio、全局 Gradle 或 Maven。

### 脚本与目录结构

```text
ftpshare/
├── scripts/
│   ├── preEnvs.ps1                # Windows：下载并配置环境
│   ├── preEnvs.sh                 # Linux / macOS：下载并配置环境
│   ├── build-local.ps1            # Windows：测试及构建
│   ├── build-local.sh             # Linux / macOS：测试及构建
│   ├── build-file-viewer.mjs       # 重新生成离线预览资源
│   ├── sign-apk.ps1               # Windows：对齐、签名及验证
│   └── sign-apk.sh                # Linux / macOS：对齐、签名及验证
├── .buildenv/                     # 本地工具、缓存及签名临时文件
│   ├── jdk-17.0.12/
│   ├── gradle-9.9.4/
│   ├── downloads/                 # 通过校验的安装包缓存
│   ├── file-viewer-build/         # 本地前端工程、依赖配置及 node_modules
│   ├── file-viewer-tools/         # 本地预览测试及体积测量工具
│   ├── .gradle-user/              # Gradle 依赖及用户缓存
│   ├── .gradle-local/             # 项目 Gradle 缓存
│   └── .android-sdk/
│       ├── cmdline-tools/19.0/
│       ├── platforms/android-36/
│       ├── build-tools/36.0.0/
│       ├── platform-tools/
│       ├── licenses/
│       └── user/
├── gradle/wrapper/gradle-wrapper.properties
├── local.properties              # SDK 路径配置
├── app.keystore                  # 自备签名证书
└── app/build/outputs/apk/         # APK 输出目录
```

| 脚本 | 作用 | 默认行为 |
| --- | --- | --- |
| `scripts/preEnvs.ps1` / `scripts/preEnvs.sh` | 准备编译环境 | 下载缺少的工具、校验压缩包、安装 SDK 组件、配置相对 SDK 路径；交互确认 SDK 许可 |
| `scripts/build-local.ps1` / `scripts/build-local.sh` | 本地构建 | 执行 `testDebugUnitTest`、`assembleDebug`、`assembleRelease` |
| `scripts/build-file-viewer.mjs` | 前端预览资源构建 | 使用 `.buildenv/file-viewer-build/` 内的本地工程，生成离线资源 |
| `scripts/sign-apk.ps1` / `scripts/sign-apk.sh` | 自有证书签名 | 先构建 Release APK，再对齐、签名及验证；指定现有 APK 时跳过构建 |

`.buildenv/`、APK 和签名证书已在 `.gitignore` 中排除。`local.properties` 只配置 SDK 路径，不要写入证书或密码。脚本仅为自身及子进程设置环境变量，不修改系统环境变量。

### 1. 下载并配置环境

Windows PowerShell：

```powershell
.\scripts\preEnvs.ps1
```

Linux / macOS：

```bash
bash scripts/preEnvs.sh
```

按提示阅读并接受 Android SDK 许可。已经阅读并同意许可时，可分别使用 `-AcceptLicenses` 或 `--accept-licenses` 自动接受。未接受所需许可时脚本停止，不会报告环境准备成功。

准备脚本可重复运行：复用已安装工具和校验通过的下载缓存，下载失败会重试；已有工具目录不完整时会提示将其移开后重新运行。环境准备完成后，脚本在根目录 `local.properties` 中添加或替换以下配置，保留其他配置项：

```properties
sdk.dir=.buildenv/.android-sdk
```

手动准备环境时，按上面的目录结构放置对应系统的工具，确保 SDK 的 `android.jar`、`aapt2`、`apksigner` 和 `zipalign` 直接位于对应版本目录中，避免多套一层解压目录。SDK 许可仍需通过 SDK Manager 接受。macOS 手动解压的 JDK 若保留 `Contents/Home` 结构，构建及签名时需指定该 Java Home。

### 2. 执行测试并构建 Debug / Release

Windows PowerShell：

```powershell
.\scripts\build-local.ps1

# 仅构建 Release，不执行单元测试
.\scripts\build-local.ps1 -GradleArguments assembleRelease

# 仅构建 Debug；多个任务使用数组传入
.\scripts\build-local.ps1 -GradleArguments @('testDebugUnitTest', 'assembleDebug')

# 使用已有 JDK 17
.\scripts\build-local.ps1 -JavaHome 'C:\Program Files\Java\jdk-17'
```

Linux / macOS：

```bash
bash scripts/build-local.sh

# 自定义任务直接作为位置参数传入
bash scripts/build-local.sh assembleRelease
bash scripts/build-local.sh testDebugUnitTest assembleDebug

# 使用已有 JDK 17；路径含空格时保留引号
FTPSHARE_JAVA_HOME='/path/to/jdk-17' bash scripts/build-local.sh
```

不传任务时同时生成 Debug 和 Release 包；传入自定义任务时替换默认任务列表。Gradle 选项也通过同一方式传入，例如 PowerShell 使用 `-GradleArguments @('assembleDebug', '--offline')`，Bash 使用 `bash scripts/build-local.sh assembleDebug --offline`。离线构建要求依赖已缓存。

准备脚本的 Gradle 版本来自 Wrapper；构建脚本当前固定使用 `.buildenv/gradle-9.9.4`。以后升级 Gradle 时，需同步更新 Wrapper、两套构建脚本和本节说明。

### 前端预览资源构建（可选）

普通 Android 构建直接打包 `app/src/main/assets/http/` 中已提交的网页及离线预览资源，无需 Node.js 或重新构建前端。

仅修改预览库或裁剪格式时，需要 Node.js 20.19+ 或 22.12+，并在 `.buildenv/file-viewer-build/` 中准备本地前端工程（`entry.js`、`build.mjs`、`formats.mjs`、`extra-renderers.mjs`、`package.json` 和 `package-lock.json`）。该工程不随 Git 仓库分发，需自行保留。

```bash
node scripts/build-file-viewer.mjs
# 本地依赖完整且与锁文件一致时，可复用已安装依赖
node scripts/build-file-viewer.mjs --reuse-installed
```

首次安装依赖需要联网，构建后的预览完全离线。生成的 `app/src/main/assets/http/file-viewer/3.4.2/` 和 `preview-formats.js` 需要随应用代码提交；源码、依赖及缓存保留在已忽略的 `.buildenv/`。随后使用 `scripts/build-local.ps1` 或 `scripts/build-local.sh` 构建 APK。

### 3. 使用自有证书签名 Release

将自己的 `app.keystore` 放在项目根目录，使用其中的密钥别名。签名脚本不会生成证书，密码在运行时交互输入。

Windows PowerShell：

```powershell
# 构建 Release 后签名；myalias 替换为实际密钥别名
.\scripts\sign-apk.ps1 -KeyAlias myalias

# 签名现有 APK，不重新构建
.\scripts\sign-apk.ps1 -KeyAlias myalias -ApkPath .\app\build\outputs\apk\release\app-release-unsigned.apk

# 自定义证书和输出；密钥密码与证书密码一致
.\scripts\sign-apk.ps1 -KeyAlias myalias -KeystorePath 'D:\keys\release.keystore' -OutputPath .\app\build\outputs\apk\release\FTPShare.apk -SameKeyPassword
```

Linux / macOS：

```bash
bash scripts/sign-apk.sh --key-alias myalias
bash scripts/sign-apk.sh --key-alias myalias --apk-path app/build/outputs/apk/release/app-release-unsigned.apk
bash scripts/sign-apk.sh --key-alias myalias --keystore-path '/path/to/release.keystore' --output-path app/build/outputs/apk/release/FTPShare.apk --same-key-password
```

| 用途 | PowerShell 参数 | Bash 参数 |
| --- | --- | --- |
| 指定密钥别名；不传则交互询问 | `-KeyAlias` | `--key-alias` |
| 指定证书；默认根目录 `app.keystore` | `-KeystorePath` | `--keystore-path` |
| 签名现有 APK，跳过构建 | `-ApkPath` | `--apk-path` |
| 指定输出；父目录必须已存在 | `-OutputPath` | `--output-path` |
| 指定 JDK 17 | `-JavaHome` | `--java-home` |
| 指定用于签名的 SDK；不更改构建的 SDK 配置 | `-AndroidSdk` | `--android-sdk` |
| 密钥密码与证书密码相同，只输入一次 | `-SameKeyPassword` | `--same-key-password` |

省略输出路径时，在输入 APK 同目录生成 `*-signed.apk`，并移除原文件名末尾的 `-unsigned`。默认 Release 输出为 `app-release-signed.apk`。输出文件已存在时会停止，请指定新文件名。签名临时文件在 `.buildenv` 中创建并在脚本结束时清理；正式签名证书应自行备份。

### 构建产物

| 路径 | 说明 |
| --- | --- |
| `app/build/outputs/apk/debug/app-debug.apk` | Debug 包，使用调试证书签名，可用于开发安装 |
| `app/build/outputs/apk/release/app-release-unsigned.apk` | Release 未签名包，构建脚本生成，签名后安装 |
| `app/build/outputs/apk/release/app-release-signed.apk` | Release 已签名包，签名脚本默认输出 |

Debug 和自有证书签名的 Release 使用不同签名，不能直接相互覆盖安装；切换时可能需要先卸载旧应用，卸载会清除应用数据。

### 常见问题

| 现象 | 处理方式 |
| --- | --- |
| 找不到 JDK / Gradle | 先运行对应平台的 `preEnvs`；检查 `.buildenv` 目录，已有 JDK 可通过构建脚本参数指定 |
| `SDK location not found` | 检查根目录 `local.properties` 的 `sdk.dir`，或重新运行 `preEnvs` |
| SDK 许可未接受 | 重新运行 `preEnvs`，按提示阅读并接受许可 |
| 下载失败 / 依赖无法解析 | 检查到上述官方服务及 Maven 仓库的网络连接，恢复网络后重试；首次构建不要使用 `--offline` |
| PowerShell 提示禁止运行脚本 | 在允许执行本地脚本的终端中运行；遵循设备已有的执行策略管理要求 |
| 签名输出已存在 | 使用 `-OutputPath` / `--output-path` 指定尚不存在的文件名 |

## 关于外部调用FTP服务:

本应用的FTP服务是对外暴露的，如果希望通过其他应用或者自动化应用例如Tasker来启动本应用的FTP服务，请参考下面的代码和参数：

~~~java
Intent intent=new Intent();
intent.setComponent(new ComponentName("com.github.ghmxr.ftpshare","com.github.ghmxr.ftpshare.services.FtpService"));
context.startService(intent);//启动FTP服务
context.stopService(intent);//停止FTP服务
~~~

## 关于外部调用HTTP服务:

其他应用或 Tasker 可以通过显式 Intent 启动、停止 HTTP 服务，方式与上面的 FTP 调用示例一致，服务类改为 `com.github.ghmxr.ftpshare.services.HttpService`，请参考下面的代码和参数：

```java
Intent intent = new Intent();
intent.setComponent(new ComponentName("com.github.ghmxr.ftpshare","com.github.ghmxr.ftpshare.services.HttpService"));
if (android.os.Build.VERSION.SDK_INT >= 26) {
    context.startForegroundService(intent); // Android 8.0及以上启动HTTP服务
} else {
    context.startService(intent); // Android 6.0–7.1启动HTTP服务
}
// 停止时单独调用：
context.stopService(intent);
```

Tasker：目标类型选择 Service，包名为 `com.github.ghmxr.ftpshare`，类名为 `com.github.ghmxr.ftpshare.services.HttpService`，无需填写 Action 或 Extras。启动仍受 Android 的后台服务启动限制；Android 8.0 及以上应使用前台服务启动方式。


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

HTTP account modes follow FTP: anonymous mode only enables its own anonymous user and does not allow adding regular users. Login mode supports multiple regular users and one anonymous user, each with a shared folder and upload permission. Switching modes preserves saved accounts; adding or deleting a login-mode anonymous user does not change the mode.

### Offline document preview

Enable document preview on the HTTP service screen to show **Preview** for supported files in the web context menu. Supported types include Office/OpenDocument, Office-compatible WPS files, PDF, OFD, Markdown/Mermaid, code/text, EML/MSG email, Draw.io, Excalidraw, XMind and DWG/DXF CAD drawings. All libraries, fonts, Workers and WASM are bundled locally; no CDN or internet connection is required. Private WPS formats, encrypted files and complex layouts or CAD entities may render incompletely; download the original when needed. Images and videos retain their built-in preview.

Directory URLs such as `/?path=Documents/Work` support direct links, refresh and browser back/forward. Missing folders return to the shared root.

## Local build

Run commands from the project root. Scripts live in `scripts/`. Windows x64 requires PowerShell 5.1 or later. Linux x64 (glibc) and macOS Intel / Apple Silicon use Bash; environment preparation also requires Python 3.9 or later.

| Step | Windows PowerShell | Linux / macOS Bash |
| --- | --- | --- |
| Prepare tools and SDK | `.\scripts\preEnvs.ps1` | `bash scripts/preEnvs.sh` |
| Test and build Debug + Release | `.\scripts\build-local.ps1` | `bash scripts/build-local.sh` |
| Build Release only | `.\scripts\build-local.ps1 -GradleArguments assembleRelease` | `bash scripts/build-local.sh assembleRelease` |
| Build and sign Release | `.\scripts\sign-apk.ps1 -KeyAlias myalias` | `bash scripts/sign-apk.sh --key-alias myalias` |

Preparation installs JDK 17.0.12, Gradle 9.9.4, Command-line Tools 19.0, SDK Platform 36, Build Tools 36.0.0 and Platform Tools under `.buildenv/`. It verifies downloaded archives, reuses installed tools and download caches, and sets `sdk.dir=.buildenv/.android-sdk` in `local.properties` while preserving other entries. System environment variables are not changed. Review and accept SDK licences when prompted; automatic acceptance is available with `-AcceptLicenses` / `--accept-licenses` after agreeing to them. The first build needs internet access to resolve project dependencies.

Build outputs are `app/build/outputs/apk/debug/app-debug.apk` and `app/build/outputs/apk/release/app-release-unsigned.apk`. Put your own `app.keystore` in the project root before signing; passwords are entered interactively. To sign an existing APK without rebuilding, pass `-ApkPath` / `--apk-path`. Use `-KeystorePath` / `--keystore-path` for another keystore, `-OutputPath` / `--output-path` for another output, and `-SameKeyPassword` / `--same-key-password` when the two passwords match. The default signed Release output is `app/build/outputs/apk/release/app-release-signed.apk`; existing outputs are rejected. Signing temporary files are cleaned up under `.buildenv`. Tools, APKs and signing keys are excluded from Git.

### Rebuilding preview assets (optional)

Normal Android builds use the committed assets and require no Node.js. To rebuild the preview bundle, use Node.js 20.19+ or 22.12+ and keep the local frontend project, package manifest, lockfile and dependencies in `.buildenv/file-viewer-build/`. This local project is excluded from Git and must be preserved separately. Run `node scripts/build-file-viewer.mjs` from the project root; add `--reuse-installed` to reuse installed dependencies. Initial dependency installation requires internet access; previewing built assets works offline. Commit the generated `app/src/main/assets/http/file-viewer/3.4.2/` and `preview-formats.js`, then build the APK with the existing `scripts/build-local` script. Only environment, build and signing scripts belong in `scripts/`; local test and size-comparison tools live in `.buildenv/file-viewer-tools/`.

About external calls to the FTP service:

The FTP service of this application is exposed to outside. If you want to start the FTP service of this application through other applications or automation applications such as Tasker, please refer to the following codes and parameters:

~~~
![ftpshare_1](preview/ftpshare_1.jpg)Intent intent=new Intent();
intent.setComponent(new ComponentName("com.github.ghmxr.ftpshare","com.github.ghmxr.ftpshare.services.FtpService"));
context.startService(intent);//Start the FTP service
context.stopService(intent);//Stop the FTP service
~~~

## External calls to the HTTP service

Other apps or Tasker can start and stop HTTP sharing with an explicit Intent, using the same approach as the FTP example with the service class `com.github.ghmxr.ftpshare.services.HttpService`. The service uses the saved HTTP settings, including the port, accounts, shared folders, and HTTPS option. Configure the app and grant file access first.

```java
Intent intent = new Intent();
intent.setComponent(new ComponentName("com.github.ghmxr.ftpshare",
        "com.github.ghmxr.ftpshare.services.HttpService"));
if (android.os.Build.VERSION.SDK_INT >= 26) {
    context.startForegroundService(intent); // Start on Android 8.0 and later
} else {
    context.startService(intent); // Start on Android 6.0–7.1
}
// Call separately to stop:
context.stopService(intent);
```

In Tasker, choose Service as the target, package `com.github.ghmxr.ftpshare`, and class `com.github.ghmxr.ftpshare.services.HttpService`. No action or extras are required. Android background service start restrictions still apply; use foreground service startup on Android 8.0 and later.

*********************
界面预览：

<div align="center">
    <img src="./preview/ftpshare_1.jpg" alt="avator" title="" width="200"/>
	<img src="./preview/ftpshare_2.jpg" alt="avator" title="" width="200"/>
	<img src="./preview/ftpshare_3.jpg" alt="avator" title="" width="200"/>
	<img src="./preview/ftpshare_4.jpg" alt="avator" title="" width="200"/>
</div>
