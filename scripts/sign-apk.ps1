<#
.SYNOPSIS
Build, align and sign an APK with your own app.keystore.
.EXAMPLE
  .\scripts\sign-apk.ps1 -KeyAlias myalias
.EXAMPLE
  .\scripts\sign-apk.ps1 -ApkPath .\app\build\outputs\apk\release\app-release-unsigned.apk -KeyAlias myalias
#>
[CmdletBinding()]
param(
    [string]$KeystorePath,
    [string]$KeyAlias,
    [string]$ApkPath,
    [string]$OutputPath,
    [string]$JavaHome,
    [string]$AndroidSdk,
    [switch]$SameKeyPassword
)

$ErrorActionPreference = 'Stop'
$projectDirectory = Split-Path -Parent $PSScriptRoot
if ([string]::IsNullOrWhiteSpace($KeystorePath)) { $KeystorePath = Join-Path $projectDirectory 'app.keystore' }
if ([string]::IsNullOrWhiteSpace($JavaHome)) { $JavaHome = Join-Path $projectDirectory '.buildenv\jdk-17.0.12' }
if ([string]::IsNullOrWhiteSpace($AndroidSdk)) { $AndroidSdk = Join-Path $projectDirectory '.buildenv\.android-sdk' }
$signingTemporaryDirectory = Join-Path $projectDirectory '.buildenv'
$previousJavaHome = $env:JAVA_HOME
$previousPath = $env:Path
$previousStorePassword = [Environment]::GetEnvironmentVariable('FTPSHARE_SIGN_STORE_PASS', 'Process')
$previousKeyPassword = [Environment]::GetEnvironmentVariable('FTPSHARE_SIGN_KEY_PASS', 'Process')
$alignmentPath = $null
$temporarySignedPath = $null

function Get-FullPath([string]$Value) {
    $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Value)
}

function Set-SecretEnvironment([string]$Name, [Security.SecureString]$Secret) {
    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($Secret)
    try {
        [Environment]::SetEnvironmentVariable($Name, [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer), 'Process')
    } finally {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
    }
}

try {
    $KeystorePath = Get-FullPath $KeystorePath
    if (!(Test-Path -LiteralPath $KeystorePath -PathType Leaf)) { throw "Keystore not found: $KeystorePath. Place your app.keystore in the project root or pass -KeystorePath." }
    if (!(Test-Path -LiteralPath (Join-Path $JavaHome 'bin\java.exe'))) { throw "JDK not found: $JavaHome. Pass -JavaHome." }
    $tools = Get-ChildItem -LiteralPath (Join-Path $AndroidSdk 'build-tools') -Directory |
        Where-Object { $_.Name -match '^\d+\.\d+\.\d+$' } |
        Sort-Object { [version]$_.Name } -Descending |
        Where-Object { (Test-Path -LiteralPath (Join-Path $_.FullName 'apksigner.bat')) -and (Test-Path -LiteralPath (Join-Path $_.FullName 'zipalign.exe')) } |
        Select-Object -First 1
    if (!$tools) { throw "Android build-tools not found in $AndroidSdk. Pass -AndroidSdk." }
    $env:JAVA_HOME = $JavaHome
    $env:Path = (Join-Path $JavaHome 'bin') + [IO.Path]::PathSeparator + $env:Path

    if ([string]::IsNullOrWhiteSpace($ApkPath)) {
        Write-Host 'Building unsigned release APK...'
        & (Join-Path $PSScriptRoot 'build-local.ps1') -JavaHome $JavaHome -GradleArguments @('assembleRelease', '-Pkotlin.compiler.execution.strategy=in-process')
        if ($LASTEXITCODE -ne 0) { throw "Release build failed (exit $LASTEXITCODE)." }
        $ApkPath = Join-Path $projectDirectory 'app\build\outputs\apk\release\app-release-unsigned.apk'
    }
    $ApkPath = Get-FullPath $ApkPath
    if (!(Test-Path -LiteralPath $ApkPath -PathType Leaf)) { throw "APK not found: $ApkPath" }
    if ([string]::IsNullOrWhiteSpace($OutputPath)) {
        $OutputPath = Join-Path (Split-Path -Parent $ApkPath) (([IO.Path]::GetFileNameWithoutExtension($ApkPath) -replace '-unsigned$', '') + '-signed.apk')
    }
    $OutputPath = Get-FullPath $OutputPath
    if ($OutputPath -eq $ApkPath -or $OutputPath -eq $KeystorePath) { throw 'OutputPath must differ from the input APK and keystore.' }
    if (Test-Path -LiteralPath $OutputPath) { throw "Output already exists: $OutputPath. Use -OutputPath with a new filename." }
    $outputDirectory = Split-Path -Parent $OutputPath
    if (!(Test-Path -LiteralPath $outputDirectory -PathType Container)) { throw "Output directory does not exist: $outputDirectory" }
    if ([string]::IsNullOrWhiteSpace($KeyAlias)) { $KeyAlias = Read-Host 'Key alias (use keytool -list -keystore app.keystore to look it up)' }
    if ([string]::IsNullOrWhiteSpace($KeyAlias)) { throw 'KeyAlias is required.' }
    $storeSecret = Read-Host 'Keystore password' -AsSecureString
    Set-SecretEnvironment 'FTPSHARE_SIGN_STORE_PASS' $storeSecret
    if ($SameKeyPassword) {
        $keySecret = $storeSecret
    } else {
        $keySecret = Read-Host 'Key password (press Enter to use keystore password)' -AsSecureString
        if ($keySecret.Length -eq 0) { $keySecret.Dispose(); $keySecret = $storeSecret }
    }
    Set-SecretEnvironment 'FTPSHARE_SIGN_KEY_PASS' $keySecret

    New-Item -ItemType Directory -Path $signingTemporaryDirectory -Force | Out-Null
    $taskId = [Guid]::NewGuid().ToString('N')
    $alignmentPath = Join-Path $signingTemporaryDirectory ('.sign-' + $taskId + '-aligned.apk')
    $temporarySignedPath = Join-Path $signingTemporaryDirectory ('.sign-' + $taskId + '-signed.apk')
    & (Join-Path $tools.FullName 'zipalign.exe') -P 16 -f 4 $ApkPath $alignmentPath
    if ($LASTEXITCODE -ne 0) { throw "zipalign failed (exit $LASTEXITCODE)." }
    & (Join-Path $tools.FullName 'apksigner.bat') sign --ks $KeystorePath --ks-key-alias $KeyAlias --ks-pass env:FTPSHARE_SIGN_STORE_PASS --key-pass env:FTPSHARE_SIGN_KEY_PASS --v4-signing-enabled false --out $temporarySignedPath $alignmentPath
    if ($LASTEXITCODE -ne 0) { throw "APK signing failed (exit $LASTEXITCODE). Check the alias and passwords." }
    & (Join-Path $tools.FullName 'apksigner.bat') verify --verbose --print-certs $temporarySignedPath
    if ($LASTEXITCODE -ne 0) { throw 'Signature verification failed.' }
    & (Join-Path $tools.FullName 'zipalign.exe') -c -P 16 4 $temporarySignedPath
    if ($LASTEXITCODE -ne 0) { throw 'APK alignment verification failed.' }
    Move-Item -LiteralPath $temporarySignedPath -Destination $OutputPath
    Write-Host "Signed and verified APK: $OutputPath" -ForegroundColor Green
} finally {
    foreach ($temporaryPath in @($alignmentPath, $temporarySignedPath)) {
        if ($temporaryPath -and (Test-Path -LiteralPath $temporaryPath -PathType Leaf)) { Remove-Item -LiteralPath $temporaryPath -Force }
    }
    if (Get-Variable -Name keySecret -ErrorAction SilentlyContinue) { if ($keySecret -ne $storeSecret) { $keySecret.Dispose() } }
    if (Get-Variable -Name storeSecret -ErrorAction SilentlyContinue) { $storeSecret.Dispose() }
    [Environment]::SetEnvironmentVariable('FTPSHARE_SIGN_STORE_PASS', $previousStorePassword, 'Process')
    [Environment]::SetEnvironmentVariable('FTPSHARE_SIGN_KEY_PASS', $previousKeyPassword, 'Process')
    $env:JAVA_HOME = $previousJavaHome
    $env:Path = $previousPath
}
