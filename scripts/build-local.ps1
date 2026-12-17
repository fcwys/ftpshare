param(
    [string]$JavaHome,
    [string[]]$GradleArguments = @('testDebugUnitTest', 'assembleDebug', 'assembleRelease')
)

$ErrorActionPreference = 'Stop'
$projectDirectory = Split-Path -Parent $PSScriptRoot
if ([string]::IsNullOrWhiteSpace($JavaHome)) { $JavaHome = Join-Path $projectDirectory '.buildenv\jdk-17.0.12' }
$gradleVersion = '9.9.4'
$buildEnvironmentDirectory = Join-Path $projectDirectory '.buildenv'
$gradleCommand = Join-Path $buildEnvironmentDirectory "gradle-$gradleVersion\bin\gradle.bat"

if (!(Test-Path -LiteralPath (Join-Path $JavaHome 'bin\java.exe'))) {
    throw "JDK not found at $JavaHome. Supply -JavaHome with your JDK 17 directory."
}
if (!(Test-Path -LiteralPath $gradleCommand)) {
    throw "Gradle not found at $gradleCommand. Manually extract Gradle $gradleVersion into $buildEnvironmentDirectory."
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
    & $gradleCommand --project-dir $projectDirectory --project-cache-dir $projectCacheDirectory --console=plain @GradleArguments
    $buildExitCode = $LASTEXITCODE
} finally {
    $env:JAVA_HOME = $previousJavaHome
    $env:GRADLE_USER_HOME = $previousGradleUserHome
    $env:ANDROID_USER_HOME = $previousAndroidUserHome
}
exit $buildExitCode
