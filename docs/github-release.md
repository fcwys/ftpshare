# GitHub 自动发布

推送任意 tag 会运行 `.github/workflows/release-apk.yml`：使用 JDK 17、项目 Gradle Wrapper、Android SDK 36 和 Build Tools 36.0.0，完成单元测试、release Lint、release 编译、对齐、签名及签名验证，再发布 GitHub Release。最低支持 Android 6.0，应用内版本来自 `app/build.gradle`，不会根据 tag 自动修改。

## 首次配置签名

在仓库 Settings → Secrets and variables → Actions 中添加四个 repository secrets：

| Secret | 内容 |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | 固定签名证书库文件的 Base64 内容 |
| `ANDROID_KEYSTORE_PASSWORD` | 证书库密码 |
| `ANDROID_KEY_ALIAS` | 签名密钥别名 |
| `ANDROID_KEY_PASSWORD` | 签名密钥密码 |

必须使用同一签名密钥发布后续版本，并离线备份证书和密码。要覆盖安装已有版本，需要使用其原签名密钥；此前本地 `assembleDebug` 安装的是 debug 签名版本，新正式证书通常无法直接覆盖它，需要先备份数据再卸载重装。也可为测试阶段使用原 debug 证书，但不建议作为公开发布证书。

如没有正式证书，可使用 JDK 的 keytool 创建（交互输入密码；不要将密码写进命令或仓库）：

```powershell
& 'C:\Program Files\Java\jdk-17\bin\keytool.exe' -genkeypair -v -keystore "$env:USERPROFILE\ftpshare-release.jks" -alias ftpshare -keyalg RSA -keysize 3072 -validity 10000
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$env:USERPROFILE\ftpshare-release.jks")) | Set-Clipboard
```

第二条命令将 Base64 内容复制到剪贴板，填入 `ANDROID_KEYSTORE_BASE64` 后清空剪贴板。工作流通过环境变量传递密码，证书只临时解码至 runner 临时目录，并在签名步骤退出时删除。缺少任一 secret 会停止构建，不会发布未签名 APK。

## 发布与重跑

先提交并推送代码，再推送 tag，例如当前 Build 16：

```shell
git push origin HEAD
git tag -a v16 -m "FTPShare Build 16"
git push origin v16
```

Release 包含 `FTPShare-v16.apk` 和 `SHA256SUMS.txt`，说明由 GitHub 根据提交自动生成。测试/Lint 报告作为 Actions artifact 保留 14 天。发布 job 才拥有 `contents: write`，无需个人访问令牌。

失败后可在 Actions 中使用 Re-run jobs 重跑；已有同名 Release 会复用并更新附件。新 Release 先创建为草稿，附件上传完成后再公开。`workflow_dispatch` 也只允许选择 tag 执行，选择分支会跳过，避免发布未标记代码。tag 不应移动到其他提交。

新版本发布前需同步更新 `versionCode` 和 `versionName`（当前为 16 / Build 16），再创建新的 tag。工作流不会自动递增版本号。当前步骤不会将预发布 tag 自动标记为 prerelease，如需预发布可在 GitHub Release 页面手动调整。

## 本地与 CI 边界

本地继续使用 `build-local.ps1`，不会修改系统全局环境变量。GitHub runner 通过 Wrapper 下载同版本 Gradle，无需上传本地 SDK、Gradle ZIP 或缓存。`.gitignore` 排除这些文件、构建产物、Python 缓存、证书及本地签名配置；Wrapper JAR、图标源和工具仍正常跟踪。
