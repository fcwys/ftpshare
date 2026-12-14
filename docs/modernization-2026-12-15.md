# 新设备兼容性优化结果

基于同日兼容性检查，按连接逻辑、依赖、Android 平台适配的顺序实施。版本仍为 Build 16。

## 已完成

- 客户端先完成连接与登录，再设置主动/被动模式；设置连接、控制读取和数据读取超时。服务器拒绝欢迎或登录时关闭连接并完成回调，修正断开回调的同步对象。
- 停止服务广播、FTP 服务、桌面组件接收器等内部入口不再对外开放；系统磁贴和启动器保留必要入口。内部动态广播采用明确的导出标志并限制目标包。
- 通过 Maven 管理 FTPServer 1.2.1、Ftplet API 1.2.1、MINA 2.2.10、Commons Net 3.12.0、SLF4J 2.0.17。日志绑定改为 JDK logging，移除 Log4j 1、旧绑定及旧网络 JAR。
- 用官方 FTPServer 1.2.1 源码重新迁移传输编码和响应编码补丁；响应编码器采用上游的线程隔离实现。保留隐藏文件过滤、LIST -a、目录优先和 UTF-8/GBK 设置。
- compileSdk/targetSdk 提高至 36，minSdk 保持 23。AppCompat 升至 1.7.1、Material 升至 1.13.0、Core 升至 1.17.0，显式引入 DocumentFile 1.1.0；启用 Java 库脱糖，移除 Jetifier。
- Android 11+ 以“所有文件访问权限”维持任意用户选定文件夹的共享/下载；Android 6–10 使用存储运行时权限。权限由统一入口检查，不再在新系统上反复申请旧 WRITE_EXTERNAL_STORAGE。
- Android 13+ 增加通知权限申请；通知仍为系统默认样式，只显示运行状态与地址。
- 长期监听的用户主动 FTP 服务声明 specialUse 类型及用途，避免将长期监听错误建模为限时 dataSync。处理后台启动被系统拒绝的情况；修正旧实例停止时可能关闭新实例的时序。
- 网络变化迁移至公开 NetworkCallback；删除未调用的隐藏热点 API 反射和旧菜单键反射。热点自动停止仍保留兼容广播，其可用性取决于设备是否发送该广播。
- 系统返回键/手势统一交由 AndroidX back dispatcher；处理系统栏、刘海和键盘边距。
- 保留路径大小写，修正目录包含判断；禁用应用数据备份，减少账户凭据被自动备份的范围。
- 恢复严格 Lint 错误检查，发行构建不再跳过 Lint。

## 验证

`testDebugUnitTest assembleDebug lintDebug --offline` 成功。

- 23 项测试全部通过。其中新增 5 项客户端连接测试和 2 项真实本机 FTP 流量测试。
- FTP 集成测试覆盖 UTF-8/GBK 中文文件名、二进制上传下载内容一致性、目录列表、隐藏开关与 LIST -a、重命名和删除。
- Lint：0 Error、0 Fatal、335 Warning。剩余项目主要为历史布局/无障碍/弃用提示，另有未使用 TLS 路径的库级提示；不表示这些警告全部是已确认的运行故障。
- APK 实际 minSdk=23、targetSdk=36、versionName=Build 16。
- APK 签名验证成功；不含 Log4j 类，不含原生 `.so` 库，SLF4J provider 为 `org.slf4j.jul.JULServiceProvider`。
- APK：`app/build/outputs/apk/debug/app-debug.apk`，9,793,179 字节（系统栏布局修复版）。
- SHA-256：`4d58ecbde0c5888a57a331ae9a6e7b379fe8a4e12280843efac863dd4e57adab`。

## 系统栏与页面布局回归修复

- 修复升级 targetSdk 后状态栏、导航栏背景与图标对比度不匹配，以及页面首行被标题栏遮挡的问题。
- 使用应用自有的页面容器管理状态栏、Toolbar、内容区域和底部安全区域，移除对 AppCompat 内部容器的边距覆盖。页面内容固定在标题栏下方，统一处理刘海、横屏系统栏和键盘边距。
- 状态栏采用主题深色背景和浅色图标；底部导航栏跟随页面浅色/深色主题，Android 6/7 使用深色底色兼容浅色系统图标。菜单保留主题适配。
- 修复版执行 `testDebugUnitTest assembleDebug lintDebug --offline` 成功，23 项测试通过，APK 签名验证成功。日志：`build/ui-insets-build.log`、`build/ui-insets-final-build.log`。当前无 ADB 设备，尚未完成修复后的真机显示复测。

## 实机验证范围

当前 ADB 未连接设备，因此没有执行真机 UI、权限弹窗、系统通知、锁屏长传输、开机启动或厂商后台限制测试。新安装及已有安装升级后，都需要确认文件访问权限；拒绝通知权限不会阻止服务运行，但系统通知抽屉不保证显示通知。

所有文件访问权限不包含其他应用受保护的私有目录。当前方案面向项目现有侧载使用方式；若后续发布应用商店，需要另行核对 specialUse 和所有文件访问权限的申报条件。

## 维护说明

上游 FTPServer JAR 通过 Gradle 的 `ftpServerUpstream` 配置获取，构建时只剔除项目覆写的 6 个类（及响应编码器内部类）。补丁保存在 `app/src/main/java/org/apache/ftpserver/`，不再依赖无法追踪修改的 `*-edited.jar`。

依赖解析记录位于 `build/runtime-dependencies.txt`，完整 Lint 报告位于 `app/build/reports/lint-results-debug.html`。SDK、Gradle 与其缓存仍位于项目目录，未配置全局 Gradle 环境变量。
