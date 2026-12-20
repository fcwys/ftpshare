#!/usr/bin/env bash
set -euo pipefail
project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
java_home="${FTPSHARE_JAVA_HOME:-$project_dir/.buildenv/jdk-17.0.12}"
if [[ -x "$java_home/Contents/Home/bin/java" ]]; then java_home="$java_home/Contents/Home"; fi
gradle="$project_dir/.buildenv/gradle-9.9.4/bin/gradle"
[[ -x "$java_home/bin/java" ]] || { echo "JDK not found: $java_home. Run bash scripts/preEnvs.sh or set FTPSHARE_JAVA_HOME." >&2; exit 1; }
[[ -x "$gradle" ]] || { echo "Gradle not found: $gradle. Run bash scripts/preEnvs.sh." >&2; exit 1; }
export JAVA_HOME="$java_home"
export GRADLE_USER_HOME="$project_dir/.buildenv/.gradle-user"
export ANDROID_USER_HOME="$project_dir/.buildenv/.android-sdk/user"
kotlin_daemon_dir="$project_dir/.buildenv/kotlin/daemon"
mkdir -p -- "$kotlin_daemon_dir"
if [[ $# -eq 0 ]]; then set -- testDebugUnitTest assembleDebug assembleRelease; fi
# Kotlin's daemon uses a separate runtime directory from GRADLE_USER_HOME.
exec "$gradle" --project-dir "$project_dir" --project-cache-dir "$project_dir/.buildenv/.gradle-local" --console=plain "-Dkotlin.daemon.options=runFilesPath=$kotlin_daemon_dir" "$@"
