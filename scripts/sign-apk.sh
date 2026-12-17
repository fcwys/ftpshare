#!/usr/bin/env bash
set -euo pipefail
project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
usage() {
    echo 'Usage: bash scripts/sign-apk.sh [--key-alias ALIAS] [--keystore-path FILE] [--apk-path FILE] [--output-path FILE] [--java-home DIR] [--android-sdk DIR] [--same-key-password]'
}
keystore="$project_dir/app.keystore"
key_alias=''
apk=''
output=''
java_home="${FTPSHARE_JAVA_HOME:-$project_dir/.buildenv/jdk-17.0.12}"
sdk="$project_dir/.buildenv/.android-sdk"
same_password=false
while [[ $# -gt 0 ]]; do
    case "$1" in
        --same-key-password) same_password=true; shift ;;
        -h|--help) usage; exit 0 ;;
        --key-alias|--keystore-path|--apk-path|--output-path|--java-home|--android-sdk)
            [[ $# -ge 2 && -n "$2" ]] || { usage >&2; exit 1; }
            case "$1" in
                --key-alias) key_alias="$2" ;;
                --keystore-path) keystore="$2" ;;
                --apk-path) apk="$2" ;;
                --output-path) output="$2" ;;
                --java-home) java_home="$2" ;;
                --android-sdk) sdk="$2" ;;
            esac
            shift 2 ;;
        *) usage >&2; exit 1 ;;
    esac
done
if [[ -x "$java_home/Contents/Home/bin/java" ]]; then java_home="$java_home/Contents/Home"; fi
[[ -f "$keystore" ]] || { echo "Keystore not found: $keystore" >&2; exit 1; }
[[ -x "$java_home/bin/java" ]] || { echo "JDK not found: $java_home" >&2; exit 1; }
# Pick the highest stable installed Build Tools version with both signing tools.
tools=''
best_major=-1; best_minor=-1; best_patch=-1
for directory in "$sdk"/build-tools/*; do
    version="${directory##*/}"
    if [[ "$version" =~ ^([0-9]+)\.([0-9]+)\.([0-9]+)$ && -x "$directory/apksigner" && -x "$directory/zipalign" ]]; then
        major="${BASH_REMATCH[1]}"; minor="${BASH_REMATCH[2]}"; patch="${BASH_REMATCH[3]}"
        if (( major > best_major || (major == best_major && minor > best_minor) || (major == best_major && minor == best_minor && patch > best_patch) )); then
            tools="$directory"; best_major="$major"; best_minor="$minor"; best_patch="$patch"
        fi
    fi
done
[[ -n "$tools" ]] || { echo "Build Tools not found: $sdk/build-tools" >&2; exit 1; }
export JAVA_HOME="$java_home"
export PATH="$JAVA_HOME/bin:$PATH"
if [[ -z "$apk" ]]; then
    FTPSHARE_JAVA_HOME="$java_home" bash "$project_dir/scripts/build-local.sh" assembleRelease
    apk="$project_dir/app/build/outputs/apk/release/app-release-unsigned.apk"
fi
[[ -f "$apk" ]] || { echo "APK not found: $apk" >&2; exit 1; }
if [[ -z "$output" ]]; then output="${apk%.apk}"; output="${output%-unsigned}-signed.apk"; fi
[[ ! -e "$output" && ! -L "$output" ]] || { echo "Output already exists: $output. Choose another --output-path." >&2; exit 1; }
[[ -d "$(dirname -- "$output")" ]] || { echo 'Output directory does not exist.' >&2; exit 1; }
if [[ -z "$key_alias" ]]; then read -r -p 'Key alias: ' key_alias; fi
[[ -n "$key_alias" ]] || { echo 'Key alias is required.' >&2; exit 1; }
read -r -s -p 'Keystore password: ' FTPSHARE_SIGN_STORE_PASS
printf '\n'
if $same_password; then
    FTPSHARE_SIGN_KEY_PASS="$FTPSHARE_SIGN_STORE_PASS"
else
    read -r -s -p 'Key password (Enter to use keystore password): ' FTPSHARE_SIGN_KEY_PASS
    printf '\n'
    FTPSHARE_SIGN_KEY_PASS="${FTPSHARE_SIGN_KEY_PASS:-$FTPSHARE_SIGN_STORE_PASS}"
fi
export FTPSHARE_SIGN_STORE_PASS FTPSHARE_SIGN_KEY_PASS
umask 077
mkdir -p "$project_dir/.buildenv"
temporary_dir="$(mktemp -d "$project_dir/.buildenv/.sign-XXXXXXXX")"
cleanup() {
    unset FTPSHARE_SIGN_STORE_PASS FTPSHARE_SIGN_KEY_PASS
    case "$temporary_dir" in "$project_dir/.buildenv/.sign-"*) rm -f -- "$temporary_dir/aligned.apk" "$temporary_dir/signed.apk"; rmdir -- "$temporary_dir" ;; esac
}
trap cleanup EXIT
"$tools/zipalign" -P 16 -f 4 "$apk" "$temporary_dir/aligned.apk"
"$tools/apksigner" sign --ks "$keystore" --ks-key-alias "$key_alias" --ks-pass env:FTPSHARE_SIGN_STORE_PASS --key-pass env:FTPSHARE_SIGN_KEY_PASS --v4-signing-enabled false --out "$temporary_dir/signed.apk" "$temporary_dir/aligned.apk"
"$tools/apksigner" verify --verbose --print-certs "$temporary_dir/signed.apk"
"$tools/zipalign" -c -P 16 4 "$temporary_dir/signed.apk"
# noclobber prevents overwriting an output created while signing was running.
(set -o noclobber; cat "$temporary_dir/signed.apk" > "$output")
echo "Signed and verified APK: $output"
