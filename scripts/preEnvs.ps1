#Requires -Version 5.1
<#
.SYNOPSIS
Download and configure the project-local Windows x64 build environment.
.EXAMPLE
.\scripts\preEnvs.ps1
.EXAMPLE
.\scripts\preEnvs.ps1 -AcceptLicenses
#>
[CmdletBinding()]
param(
    # Use only after reviewing and agreeing to the Android SDK licences.
    [switch]$AcceptLicenses
)

$ErrorActionPreference = 'Stop'
if ($env:OS -ne 'Windows_NT' -or ![Environment]::Is64BitOperatingSystem -or
    $env:PROCESSOR_ARCHITECTURE -eq 'ARM64' -or $env:PROCESSOR_ARCHITEW6432 -eq 'ARM64') {
    throw 'preEnvs.ps1 supports Windows x64 only.'
}
$projectDirectory = Split-Path -Parent $PSScriptRoot
$environmentDirectory = Join-Path $projectDirectory '.buildenv'
$downloadDirectory = Join-Path $environmentDirectory 'downloads'
$kotlinDaemonDirectory = Join-Path $environmentDirectory 'kotlin\daemon'
$javaVersion = '17.0.12'
$javaRelease = '17.0.12+7'
$javaDirectory = Join-Path $environmentDirectory "jdk-$javaVersion"
$sdkDirectory = Join-Path $environmentDirectory '.android-sdk'
# Version 19 provides the standalone sdkmanager and runs on JDK 17.
$commandLineToolsVersion = '19.0'
$commandLineToolsDirectory = Join-Path $sdkDirectory "cmdline-tools\$commandLineToolsVersion"
$buildToolsVersion = '36.0.0'

function Test-ToolFiles([string]$Directory, [string[]]$Files) {
    foreach ($file in $Files) {
        if (!(Test-Path -LiteralPath (Join-Path $Directory $file) -PathType Leaf)) { return $false }
    }
    return $true
}

function Get-VerifiedArchive {
    param([string]$Url, [string]$Checksum, [ValidateSet('SHA1', 'SHA256')][string]$Algorithm = 'SHA256')
    $checksumPattern = if ($Algorithm -eq 'SHA256') { '^[a-fA-F0-9]{64}$' } else { '^[a-fA-F0-9]{40}$' }
    if ($Checksum -notmatch $checksumPattern) { throw "Missing or invalid $Algorithm checksum for $Url" }
    $archivePath = Join-Path $downloadDirectory ([IO.Path]::GetFileName(([uri]$Url).AbsolutePath))
    if (Test-Path -LiteralPath $archivePath -PathType Leaf) {
        if ((Get-FileHash -LiteralPath $archivePath -Algorithm $Algorithm).Hash -ieq $Checksum) {
            Write-Host "Using cached archive: $archivePath"
            return $archivePath
        }
        Write-Warning "Cached archive failed checksum verification; downloading again: $archivePath"
    }
    $partialPath = "$archivePath.part"
    for ($attempt = 1; $attempt -le 3; $attempt++) {
        try {
            Write-Host "Downloading $Url (attempt $attempt/3)"
            Invoke-WebRequest -Uri $Url -OutFile $partialPath -UseBasicParsing -TimeoutSec 600
            if ((Get-FileHash -LiteralPath $partialPath -Algorithm $Algorithm).Hash -ine $Checksum) {
                throw "$Algorithm checksum mismatch for $Url"
            }
            Move-Item -LiteralPath $partialPath -Destination $archivePath -Force
            return $archivePath
        } catch {
            if (Test-Path -LiteralPath $partialPath -PathType Leaf) { Remove-Item -LiteralPath $partialPath -Force }
            if ($attempt -eq 3) { throw }
            Write-Warning $_.Exception.Message
            Start-Sleep -Seconds (2 * $attempt)
        }
    }
}

function Install-ToolArchive {
    param([string]$Url, [string]$Checksum, [ValidateSet('SHA1', 'SHA256')][string]$Algorithm = 'SHA256',
        [string]$ArchiveRoot, [string]$Destination, [string[]]$RequiredFiles)
    if (Test-ToolFiles $Destination $RequiredFiles) { Write-Host "Already installed: $Destination"; return }
    if (Test-Path -LiteralPath $Destination) {
        throw "Incomplete installation at $Destination. Move that directory aside and run preEnvs.ps1 again."
    }
    $archivePath = Get-VerifiedArchive -Url $Url -Checksum $Checksum -Algorithm $Algorithm
    $stagingDirectory = Join-Path $environmentDirectory ('.preEnvs-' + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $stagingDirectory -Force | Out-Null
    try {
        Write-Host "Extracting $archivePath"
        Expand-Archive -LiteralPath $archivePath -DestinationPath $stagingDirectory
        $extractedDirectory = Join-Path $stagingDirectory $ArchiveRoot
        if (!(Test-ToolFiles $extractedDirectory $RequiredFiles)) { throw "Unexpected archive contents in $archivePath" }
        New-Item -ItemType Directory -Path (Split-Path -Parent $Destination) -Force | Out-Null
        Move-Item -LiteralPath $extractedDirectory -Destination $Destination
    } finally {
        # Delete only the unique staging directory created by this invocation.
        $fullStagingPath = [IO.Path]::GetFullPath($stagingDirectory)
        $allowedParent = [IO.Path]::GetFullPath($environmentDirectory).TrimEnd('\', '/') + [IO.Path]::DirectorySeparatorChar
        if (!$fullStagingPath.StartsWith($allowedParent, [StringComparison]::OrdinalIgnoreCase) -or
            !([IO.Path]::GetFileName($fullStagingPath)).StartsWith('.preEnvs-')) {
            throw "Refusing to clean unexpected staging directory: $fullStagingPath"
        }
        if (Test-Path -LiteralPath $fullStagingPath) { Remove-Item -LiteralPath $fullStagingPath -Recurse -Force }
    }
}

function Invoke-CheckedTool([string]$Command, [string[]]$ToolArguments) {
    & $Command @ToolArguments
    if ($LASTEXITCODE -ne 0) { throw "$Command failed (exit $LASTEXITCODE)." }
}

function Set-LocalSdkPath([string]$PropertiesPath) {
    $sdkSetting = 'sdk.dir=.buildenv/.android-sdk'
    $original = if (Test-Path -LiteralPath $PropertiesPath) { [IO.File]::ReadAllText($PropertiesPath) } else { '' }
    if ($original -match '(?m)^[ \t]*sdk\.dir[ \t]*[:=]') {
        $updated = [regex]::Replace($original, '(?m)^[ \t]*sdk\.dir[ \t]*[:=][^\r\n]*', $sdkSetting)
    } else {
        $updated = $original
        if ($updated.Length -gt 0 -and !$updated.EndsWith("`n")) { $updated += [Environment]::NewLine }
        $updated += $sdkSetting + [Environment]::NewLine
    }
    if ($updated -cne $original) {
        [IO.File]::WriteAllText($PropertiesPath, $updated, (New-Object Text.UTF8Encoding($false)))
    }
    Write-Host "Configured $PropertiesPath with $sdkSetting"
}

$wrapperProperties = Get-Content -LiteralPath (Join-Path $projectDirectory 'gradle\wrapper\gradle-wrapper.properties') -Raw
$gradleMatch = [regex]::Match($wrapperProperties, '(?m)^distributionUrl=(.+gradle-([0-9.]+)-bin\.zip)\s*$')
$gradleChecksumMatch = [regex]::Match($wrapperProperties, '(?m)^distributionSha256Sum=([a-fA-F0-9]{64})\s*$')
if (!$gradleMatch.Success -or !$gradleChecksumMatch.Success) {
    throw 'Gradle wrapper must specify a binary distribution URL and its SHA256 checksum.'
}
$gradleVersion = $gradleMatch.Groups[2].Value
$gradleUrl = $gradleMatch.Groups[1].Value.Trim().Replace('\:', ':')
$gradleDirectory = Join-Path $environmentDirectory "gradle-$gradleVersion"
$appBuild = Get-Content -LiteralPath (Join-Path $projectDirectory 'app\build.gradle') -Raw
$compileSdkMatch = [regex]::Match($appBuild, '(?m)^\s*compileSdk\s*=\s*(\d+)\s*$')
if (!$compileSdkMatch.Success) { throw 'Cannot read compileSdk from app/build.gradle.' }
$compileSdk = $compileSdkMatch.Groups[1].Value

$previousEnvironment = @{}
foreach ($name in @('JAVA_HOME', 'ANDROID_HOME', 'ANDROID_SDK_ROOT', 'ANDROID_USER_HOME', 'GRADLE_USER_HOME', 'Path')) {
    $previousEnvironment[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
}
$previousProgressPreference = $ProgressPreference
$previousSecurityProtocol = [Net.ServicePointManager]::SecurityProtocol
try {
    $ProgressPreference = 'SilentlyContinue'
    [Net.ServicePointManager]::SecurityProtocol = $previousSecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    New-Item -ItemType Directory -Path $downloadDirectory, $sdkDirectory, $kotlinDaemonDirectory -Force | Out-Null
    if (!(Test-ToolFiles $javaDirectory @('bin\java.exe', 'bin\javac.exe', 'bin\keytool.exe'))) {
        $releaseIdentifier = [uri]::EscapeDataString($javaRelease)
        $jdkMetadataUrl = "https://api.adoptium.net/v3/assets/version/${releaseIdentifier}?architecture=x64&image_type=jdk&jvm_impl=hotspot&os=windows&vendor=eclipse"
        $jdkReleases = @(Invoke-RestMethod -Uri $jdkMetadataUrl -UseBasicParsing -TimeoutSec 60)
        $jdkPackage = $jdkReleases | ForEach-Object { $_.binaries } | ForEach-Object { $_.package } | Select-Object -First 1
        if (!$jdkPackage.link -or !$jdkPackage.checksum) { throw 'No Windows x64 JDK package found in the Adoptium release metadata.' }
        Install-ToolArchive -Url $jdkPackage.link -Checksum $jdkPackage.checksum -ArchiveRoot "jdk-$javaRelease" `
            -Destination $javaDirectory -RequiredFiles @('bin\java.exe', 'bin\javac.exe', 'bin\keytool.exe')
    } else { Write-Host "Using JDK: $javaDirectory" }

    $env:JAVA_HOME = $javaDirectory
    $env:Path = (Join-Path $javaDirectory 'bin') + [IO.Path]::PathSeparator + $env:Path
    $env:ANDROID_HOME = $sdkDirectory
    $env:ANDROID_SDK_ROOT = $sdkDirectory
    $env:ANDROID_USER_HOME = Join-Path $sdkDirectory 'user'
    $env:GRADLE_USER_HOME = Join-Path $environmentDirectory '.gradle-user'
    Install-ToolArchive -Url $gradleUrl -Checksum $gradleChecksumMatch.Groups[1].Value -ArchiveRoot "gradle-$gradleVersion" `
        -Destination $gradleDirectory -RequiredFiles @('bin\gradle.bat', "lib\gradle-launcher-$gradleVersion.jar")

    if (!(Test-ToolFiles $commandLineToolsDirectory @('bin\sdkmanager.bat', 'source.properties'))) {
        [xml]$repository = (Invoke-WebRequest -Uri 'https://dl.google.com/android/repository/repository2-3.xml' -UseBasicParsing -TimeoutSec 60).Content
        $package = $repository.SelectSingleNode("//*[local-name()='remotePackage' and @path='cmdline-tools;$commandLineToolsVersion']")
        if (!$package) { throw "cmdline-tools;$commandLineToolsVersion is missing from Google's SDK repository." }
        $windowsArchive = $package.archives.archive | Where-Object { $_.'host-os' -eq 'windows' } | Select-Object -First 1
        if (!$windowsArchive.complete.url -or !$windowsArchive.complete.checksum.InnerText) { throw 'No Windows command-line tools archive found.' }
        $checksumAlgorithm = $windowsArchive.complete.checksum.type.ToUpperInvariant().Replace('-', '')
        Install-ToolArchive -Url ('https://dl.google.com/android/repository/' + $windowsArchive.complete.url) `
            -Checksum $windowsArchive.complete.checksum.InnerText -Algorithm $checksumAlgorithm -ArchiveRoot 'cmdline-tools' `
            -Destination $commandLineToolsDirectory -RequiredFiles @('bin\sdkmanager.bat', 'source.properties')
    } else { Write-Host "Using command-line tools: $commandLineToolsDirectory" }

    $sdkManager = Join-Path $commandLineToolsDirectory 'bin\sdkmanager.bat'
    Invoke-CheckedTool (Join-Path $javaDirectory 'bin\java.exe') @('-version')
    Invoke-CheckedTool (Join-Path $gradleDirectory 'bin\gradle.bat') @("-Dkotlin.daemon.options=runFilesPath=$kotlinDaemonDirectory", '--version')
    Invoke-CheckedTool $sdkManager @("--sdk_root=$sdkDirectory", '--version')
    Write-Host 'Checking Android SDK licences...'
    if ($AcceptLicenses) {
        1..100 | ForEach-Object { 'y' } | & $sdkManager "--sdk_root=$sdkDirectory" --licenses
        if ($LASTEXITCODE -ne 0) { throw "Android SDK licence acceptance failed (exit $LASTEXITCODE)." }
    } else {
        Write-Host 'Review each licence and enter y to accept when prompted.'
        Invoke-CheckedTool $sdkManager @("--sdk_root=$sdkDirectory", '--licenses')
    }
    if (!(Test-Path -LiteralPath (Join-Path $sdkDirectory 'licenses\android-sdk-license') -PathType Leaf)) {
        throw 'Android SDK licence was not accepted. Run preEnvs.ps1 again and review the licence prompts.'
    }
    Invoke-CheckedTool $sdkManager @("--sdk_root=$sdkDirectory", "platforms;android-$compileSdk", "build-tools;$buildToolsVersion", 'platform-tools')
    $requiredSdkFiles = @("platforms\android-$compileSdk\android.jar", "build-tools\$buildToolsVersion\aapt2.exe",
        "build-tools\$buildToolsVersion\apksigner.bat", "build-tools\$buildToolsVersion\zipalign.exe", 'platform-tools\adb.exe')
    if (!(Test-ToolFiles $sdkDirectory $requiredSdkFiles)) { throw 'Android SDK installation is incomplete. Check the sdkmanager output and run preEnvs.ps1 again.' }
    Invoke-CheckedTool (Join-Path $sdkDirectory 'platform-tools\adb.exe') @('version')
    Set-LocalSdkPath (Join-Path $projectDirectory 'local.properties')
    Write-Host "Kotlin daemon runtime directory: $kotlinDaemonDirectory (used by scripts/build-local.ps1)"
    Write-Host 'Build environment ready. Run .\scripts\build-local.ps1 to test and build Debug and Release APKs.' -ForegroundColor Green
    Write-Host 'Gradle downloads project dependencies during the first build.'
} finally {
    foreach ($name in $previousEnvironment.Keys) {
        [Environment]::SetEnvironmentVariable($name, $previousEnvironment[$name], 'Process')
    }
    $ProgressPreference = $previousProgressPreference
    [Net.ServicePointManager]::SecurityProtocol = $previousSecurityProtocol
}
