param(
    [string]$JavaHome = 'C:\Program Files\Java\jdk-17',
    [string[]]$GradleArguments = @('testDebugUnitTest', 'assembleDebug')
)

$ErrorActionPreference = 'Stop'
$gradleVersion = '9.9.4'
$gradleZip = Join-Path $PSScriptRoot "gradle-$gradleVersion-bin.zip"
$gradleDirectory = Join-Path $PSScriptRoot '.gradle-local'
$gradleCommand = Join-Path $gradleDirectory "gradle-$gradleVersion\bin\gradle.bat"

if (!(Test-Path -LiteralPath (Join-Path $JavaHome 'bin\java.exe'))) {
    throw "JDK not found at $JavaHome. Supply -JavaHome with your JDK 17 directory."
}
if (!(Test-Path -LiteralPath $gradleCommand)) {
    if (!(Test-Path -LiteralPath $gradleZip)) {
        throw "Place gradle-$gradleVersion-bin.zip in the project root."
    }
    Expand-Archive -LiteralPath $gradleZip -DestinationPath $gradleDirectory -Force
}

$previousJavaHome = $env:JAVA_HOME
$previousGradleUserHome = $env:GRADLE_USER_HOME
$previousAndroidUserHome = $env:ANDROID_USER_HOME
try {
    # These settings affect this process only and are restored after the build.
    $env:JAVA_HOME = $JavaHome
    $env:GRADLE_USER_HOME = Join-Path $PSScriptRoot '.gradle-user'
    $env:ANDROID_USER_HOME = Join-Path $PSScriptRoot '.android-sdk\user'
    & $gradleCommand --project-dir $PSScriptRoot --console=plain @GradleArguments
    $buildExitCode = $LASTEXITCODE
} finally {
    $env:JAVA_HOME = $previousJavaHome
    $env:GRADLE_USER_HOME = $previousGradleUserHome
    $env:ANDROID_USER_HOME = $previousAndroidUserHome
}
exit $buildExitCode
