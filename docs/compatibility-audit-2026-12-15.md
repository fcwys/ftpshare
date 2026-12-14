# Android 新设备兼容性检查

后续优化已实施，当前结果见 [新设备兼容性优化结果](modernization-2026-12-15.md)。以下保留优化前检查记录。

检查日期：2026-12-15。检查对象：当前 Build 16 工作区。

## 结论与范围

存在需要处理的旧依赖、客户端连接逻辑问题，以及提高 targetSdk 后必须完成的适配。不能根据依赖版本旧就认定当前 APK 在新手机上必然崩溃。

本次完成源码、实际打包依赖、APK 内容、Android Lint 和官方资料检查；没有执行新设备/模拟器安装与传输测试。未修改应用代码、依赖版本或重新生成 APK。

当前 minSdk=23，compileSdk=28，targetSdk=28。Gradle 9.9.4、AGP 9.0.1、构建 JDK 17 属于构建工具；升级它们不会自动升级 APK 内的库，也不代表 Android 运行时使用 JDK 17。

## 当前代码中确认的问题

### 1. FTP 客户端被动模式设置顺序错误（高优先级）

位置：`app/src/main/java/com/github/ghmxr/ftpshare/data/ClientBean.kt:82`。

代码在 `client.connect()` 前调用 `enterLocalPassiveMode()`。随项目附带的 Commons Net 3.8.0 源码中，`FTPClient._connectAction_()` 会调用 `initDefaults()`，把模式重设为主动模式。

结果：选择被动模式后仍可能以主动模式传输，在移动网络、路由器 NAT、防火墙后表现为登录成功但列表、上传或下载失败。此问题不限于新 Android。

建议：连接和登录完成后再应用主动/被动模式，并验证 NAT 网络下的目录列表、上传、下载。

### 2. 连接失败与读取超时处理不完整（中优先级）

位置：`ClientBean.kt:81–107`。

仅设置连接超时，没有显式设置控制连接读取超时和数据读取超时；服务器返回非成功欢迎码时，没有进入失败分支清理连接、重置状态并调用回调。网络黑洞或服务器拒绝连接时可能长时间等待，或界面持续处于连接中。

建议：分别处理连接、控制读取、数据读取超时，以及欢迎码拒绝、登录失败后的断开和回调。

### 3. 内部服务和停止广播暴露给其他应用（中优先级）

位置：`app/src/main/AndroidManifest.xml:59,86`。

FtpService 显式 exported=true；停止服务接收器带 intent-filter，却没有声明 exported=false 或调用方权限。Lint 对这两处报告 ExportedService / ExportedReceiver。

建议：将内部组件设为不导出；启动器、系统磁贴和桌面组件分别按系统调用需求声明，不要统一改为 false。

### 4. Android 13+ 通知权限流程缺失（中优先级）

Manifest 未声明 POST_NOTIFICATIONS，也没有对应权限引导。不能依赖当前低 target 自动完成通知授权；新安装或用户拒绝通知后，普通通知栏可能看不到前台服务通知，系统任务管理入口与通知抽屉行为也不同。

建议：在用户启动服务的合适时机完成通知权限说明与申请；拒绝时说明服务状态仍可在应用内查看。

## APK 内的旧依赖

| 依赖 | 当前版本 | 判断与处理建议 |
| --- | --- | --- |
| Log4j | 1.2.17 | 官方已于 2015-08-05 终止 1.x 维护。优先移除 Log4j 1 和 slf4j-log4j12，选择适合 Android 的维护中日志实现。不能将其直接等同于 Log4j 2 的 Log4Shell。 |
| SLF4J API / Log4j 绑定 | 1.7.21 | 与日志替换一起处理，确保 API 和绑定匹配，避免重复绑定。 |
| Apache MINA | 2.0.16 | 网络底层明显落后于维护版本，应升级并回归 FTP 连接、并发和断线重连。官方有后续安全修复，但具体漏洞是否适用于本应用取决于启用的编解码器，不能仅凭版本认定可利用。 |
| Apache FtpServer / Ftplet API | 1.1.1，含本地修改 JAR | 不能直接覆盖 JAR：项目另外替换了 IODataConnection、DirectoryLister、VisibleFileFilter 等类。先保存并对照补丁，成套升级核心/API/MINA，再验证编码、隐藏文件、目录列表、上传下载。 |
| Commons Net | 3.8.0 | 官方后续版本包含修复与行为变化，建议升级。被动模式连接顺序错误应先独立修复；升级后需复测 PASV/EPSV、IPv4/IPv6 及 NAT。 |
| Commons Logging | 1.2 | 随服务端和日志链一起清理，确认是否仍为必要依赖。 |
| AndroidX AppCompat / Material | 1.0.0 / 1.0.0 | 版本很早，建议在提高 compileSdk 后升级。未发现能够仅归因于这两个版本的新设备必崩证据。需回归深色模式、弹窗、Fragment 恢复与底部导航。 |
| JUnit / AndroidX Test / Espresso | 4.12 / 1.1.1 / 3.1.0 | 测试依赖，不是用户 APK 的运行时依赖，优先级低于前述项目。 |

`core-3.2.1.jar`、未编辑的 `ftpserver-core-1.1.1.jar`、Commons Net sources JAR 虽在 libs 目录，但未被当前 dependencies 引用，不能把它们全部计入 APK 运行时依赖。

## 提高 targetSdk 后才会触发的适配要求

以下不能误报成当前 targetSdk=28 时必现的错误，也不能只改版本号而不改代码。

| 条件 | 当前缺口 | 可能结果 |
| --- | --- | --- |
| targetSdk >=30 | 仍以 WRITE_EXTERNAL_STORAGE 和原始 File 路径为主要访问方式 | 旧权限不再增加存储访问能力；共享目录和客户端下载路径需要重新设计。按用户选定目录使用 SAF，若产品必须提供全文件管理，则单独评估对应权限与发布要求。 |
| targetSdk >=31 | PendingIntent 没有显式不可变/可变标志 | 创建通知、桌面组件等 PendingIntent 时可能抛出异常。通常这里应使用 FLAG_IMMUTABLE。 |
| targetSdk >=31 | 多个带 intent-filter 的组件未显式 exported | Manifest 构建/安装检查失败，必须逐个声明。 |
| targetSdk >=31 | 现有开机、后台入口直接启动前台服务 | 必须逐个核对系统豁免与启动限制，不能假定所有入口都允许。 |
| targetSdk >=34 | 应用内动态广播注册缺少导出标志 | 自定义广播注册可能抛 SecurityException；区分系统广播和应用内广播。 |
| targetSdk >=34 | FtpService 未声明前台服务类型和对应权限 | 启动前台服务可能失败；结合实际传输行为选择类型。 |
| targetSdk >=35 | 若把长期监听 FTP 服务直接归为 dataSync | 还需处理后台运行时限及开机启动限制，长期监听与有限时长传输的服务模型需明确。 |

建议先提高 compileSdk，保持 minSdk=23；完成适配和测试后再提高 targetSdk。compileSdk 旧不等于在新系统上必然无法运行，minSdk 与 targetSdk 的作用也不同。

## 其他观察

- `NetworkEnvironmentUtil.isAPEnabled()` 使用隐藏 API 反射，但当前源码搜索未找到调用方，不应把它列为当前运行路径的确定故障。`MyApplication.java:34` 的旧菜单键反射在启动时会运行，已有异常捕获；建议删除这类不再必要的旧系统兼容代码。
- 热点状态依赖非公开广播，网络判断使用旧 NetworkInfo；建议迁移公开 NetworkCallback，并验证 Wi-Fi、热点、移动网络切换和自动停止逻辑。
- 存储目录探测把路径转换为小写，可能破坏大小写敏感路径；对 SD 卡、OTG 的可见性和可写性也不能只用路径存在判断。
- 当前 APK 没有 `.so` 原生库，因此未发现应用自带原生库的 ABI 或 16 KB 页面对齐问题。这不是对所有 Android 16 KB 环境行为的完整验证。
- Lint 的四处 TrustAllX509TrustManager 来自 Commons Net/MINA JAR。当前应用用 FTPClient，未启用 FTPS，不能据此认定当前连接正在绕过 TLS 校验；未来加入 FTPS 时必须明确证书和主机名校验。
- 服务启动和停止使用后台线程及静态实例，快速连续开关的时序值得实机回归；本次未复现，不列为已确认故障。

## 检查结果与限制

执行 `lintDebug` 成功生成报告：`app/build/reports/lint-results-debug.html` 和 `.xml`。

报告计数：339 个 Warning、1 个 Error、1 个 Fatal。多数 Warning 是布局、无障碍、硬编码方向等项目，不能当成 339 个运行时故障。

- Error：local.properties 的 Windows 路径转义告警；当前构建可以读取 SDK 路径，不是手机运行错误。
- Fatal：ExpiredTargetSdkVersion。该检测提示中的商店具体 API 门槛不能当作截至今日的发布政策依据；它说明 targetSdk 明显落后，不说明侧载 APK 必然无法安装。
- 项目设置了 abortOnError=false 和 checkReleaseBuilds=false，所以任务显示 BUILD SUCCESSFUL 不等于 Lint 零问题。

本次没有重新运行单元测试，也没有使用真实 Android 13/14/15/16 设备测试。建议后续覆盖新安装、拒绝权限、Wi-Fi/NAT/IPv6、锁屏持续传输、网络切换、快速启停、桌面组件和开机入口。

## 建议实施顺序

1. 修复被动模式设置顺序、连接失败回调和超时；收紧内部组件导出范围。
2. 替换 Log4j 1 日志链；带补丁迁移 FtpServer、MINA、Commons Net。
3. 提高 compileSdk，更新 AndroidX/Material，完成存储、通知、PendingIntent、广播和前台服务适配。
4. 明确长期 FTP 服务模型并测试，再提高 targetSdk；不要一次性只修改 SDK 数字和全部 JAR。

## 官方核对资料

以下页面于检查时直接读取；网页抓取副本在 `build/compatibility-sources/`。版本和规则以对应官方资料为准。

- Log4j 1 生命周期：`https://logging.apache.org/log4j/1.x/`
- MINA 公告与维护分支：`https://mina.apache.org/mina-project/index.html`
- FtpServer 入口：`https://mina.apache.org/ftpserver-project/index.html`
- Commons Net 变更记录：`https://commons.apache.org/proper/commons-net/changes.html`
- Android 11 存储：`https://developer.android.com/about/versions/11/privacy/storage`
- Android 12 行为变更：`https://developer.android.com/about/versions/12/behavior-changes-12`
- 通知权限：`https://developer.android.com/develop/ui/views/notifications/notification-permission`
- 前台服务类型：`https://developer.android.com/about/versions/14/changes/fgs-types-required`
- Android 14 定向应用变更：`https://developer.android.com/about/versions/14/behavior-changes-14`
- 前台服务运行时限：`https://developer.android.com/develop/background-work/services/fgs/timeout`
- 后台启动前台服务限制：`https://developer.android.com/develop/background-work/services/fgs/restrictions-bg-start`
- Android 15 全应用变更：`https://developer.android.com/about/versions/15/behavior-changes-all`
