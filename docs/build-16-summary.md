# Build 16 修改摘要

## 功能和界面

- 服务端默认端口改为 2121；客户端默认端口保持 21，页面名称统一为“FTP客户端”。
- 查看地址支持 IPv4/IPv6，IPv4 在前，过滤链路本地等不适合展示的地址，优先可路由单播地址。
- 增加“显示隐藏文件”开关，默认关闭；保持唤醒默认开启并保留用户设置。
- 深色模式跟随系统；适配系统栏、刘海、键盘和页面边距，修复菜单布局与底部导航选中放大。
- 更新圆润风格的应用图标，保留设计预览及生成工具；移除关于页面打赏信息。
- 通知使用系统默认样式，显示服务状态和地址；修复锁屏通知展示。最终版本不包含传输速度和运行时长功能。

## 账户、权限和连接

- 登录模式支持匿名账户与普通账户共存，并保留各自共享目录及权限。
- 简易权限提供“允许写入”；高级权限分别控制下载、上传、删除、改名及新建目录，模式使用切换开关。
- 服务端统一校验权限；数据库升级兼容既有账户。
- 删除账户使用确认弹框；返回时自动保存配置，右上角保存后留在当前页并显示保存提示。
- 改进客户端连接、超时、断开处理与 UTF-8/GBK 编码兼容；编码说明补充 Windows 建议。

## Android 与构建

- 最低 Android 6.0（API 23），compileSdk/targetSdk 36；版本号为 Build 16 / versionCode 16。
- 迁移至 Gradle 9.9.4、Android Gradle Plugin 9.0.1 和 JDK 17；本地构建无需配置 Gradle 全局环境变量。
- 升级 AndroidX、Material、FTPServer、MINA、Commons Net 和 SLF4J；删除旧依赖 JAR、Log4j 1 及 Jetifier。
- 更新存储权限、通知权限、前台服务、内部广播及网络监听，恢复严格 Lint 错误检查。
- tag 推送触发测试、Release Lint、构建、固定证书签名与 GitHub Release 发布，附带 SHA-256 校验文件。首次发布配置见 [github-release.md](github-release.md)。
- 完善 `.gitignore`，排除本地 SDK、Gradle 缓存和压缩包、构建产物、密钥及 Python 缓存；固定 Wrapper 和工作流的 LF 换行。

## 验证范围

- 用户已完成真机功能验证。
- 单元及本机集成测试覆盖目录列表、隐藏文件、地址选择、客户端连接、UTF-8/GBK 传输、匿名共存和账户权限。
- GitHub 工作流通过 actionlint 与全部内嵌 Bash 脚本的语法检查。
- 本次运行 `testDebugUnitTest lintRelease assembleRelease --offline` 成功，33 项测试全部通过；Release Lint 为 0 Error / 0 Fatal、332 Warning，剩余告警不作为已解决项。
- Release APK 本地完成 zipalign、签名及 apksigner 验证；验证使用现有本地 debug 证书，CI 正式签名仍取决于仓库 Secrets 配置。
- 尚未向 GitHub 推送 tag，也未在 GitHub runner 上执行发布；首次运行需要先配置文档列出的四个签名 Secrets。

README 未纳入本次修改提交，其原有工作区修改保留。
