param(
    [string]$JavaHome = (Join-Path $PSScriptRoot '.buildenv\jdk-17.0.12'),
    [string[]]$GradleArguments = @('testDebugUnitTest', 'assembleDebug')
)

$ErrorActionPreference = 'Stop'
$gradleVersion = '9.9.4'
$buildEnvironmentDirectory = Join-Path $PSScriptRoot '.buildenv'
$gradleZip = Join-Path $buildEnvironmentDirectory "gradle-$gradleVersion-bin.zip"
$gradleDirectory = $buildEnvironmentDirectory
$gradleCommand = Join-Path $gradleDirectory "gradle-$gradleVersion\bin\gradle.bat"

if (!(Test-Path -LiteralPath (Join-Path $JavaHome 'bin\java.exe'))) {
    throw "JDK not found at $JavaHome. Supply -JavaHome with your JDK 17 directory."
}
if (!(Test-Path -LiteralPath $gradleCommand)) {
    if (!(Test-Path -LiteralPath $gradleZip)) {
        throw "Place gradle-$gradleVersion-bin.zip in $buildEnvironmentDirectory."
    }
    Expand-Archive -LiteralPath $gradleZip -DestinationPath $gradleDirectory -Force
}

$previousJavaHome = $env:JAVA_HOME
$previousGradleUserHome = $env:GRADLE_USER_HOME
$previousAndroidUserHome = $env:ANDROID_USER_HOME
try {
    # These settings affect this process only and are restored after the build.
    $env:JAVA_HOME = $JavaHome
    $env:GRADLE_USER_HOME = Join-Path $buildEnvironmentDirectory '.gradle-user'
    $env:ANDROID_USER_HOME = Join-Path $buildEnvironmentDirectory '.android-sdk\user'
    $projectCacheDirectory = Join-Path $buildEnvironmentDirectory '.gradle-local'
    & $gradleCommand --project-dir $PSScriptRoot --project-cache-dir $projectCacheDirectory --console=plain @GradleArguments
    $buildExitCode = $LASTEXITCODE
} finally {
    $env:JAVA_HOME = $previousJavaHome
    $env:GRADLE_USER_HOME = $previousGradleUserHome
    $env:ANDROID_USER_HOME = $previousAndroidUserHome
}
exit $buildExitCode
