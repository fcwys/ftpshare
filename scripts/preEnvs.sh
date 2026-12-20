#!/usr/bin/env bash
set -euo pipefail
usage() { echo "Usage: bash scripts/preEnvs.sh [--accept-licenses]"; }
accept_licenses=false
case "${1:-}" in
    '') ;;
    --accept-licenses) accept_licenses=true; shift ;;
    -h|--help) usage; exit 0 ;;
    *) usage >&2; exit 1 ;;
esac
[[ $# -eq 0 ]] || { usage >&2; exit 1; }
command -v python3 >/dev/null || { echo 'Python 3.9 or later is required.' >&2; exit 1; }
project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
python3 - "$project_dir" <<'PY'
import hashlib
import json
import os
import platform
import re
import shutil
import sys
import tarfile
import tempfile
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

if sys.version_info < (3, 9):
    raise SystemExit('Python 3.9 or later is required.')
host = {'Linux': 'linux', 'Darwin': 'macosx'}.get(platform.system())
machine = platform.machine().lower()
if not host or (host == 'linux' and machine not in ('x86_64', 'amd64')) or (host == 'macosx' and machine not in ('x86_64', 'arm64', 'aarch64')):
    raise SystemExit('Supported hosts: Linux x64 (glibc), macOS Intel and Apple Silicon. Use preEnvs.ps1 on Windows x64.')
root = Path(sys.argv[1])
env_dir = root / '.buildenv'
downloads = env_dir / 'downloads'
downloads.mkdir(parents=True, exist_ok=True)

def fetch(url):
    with urllib.request.urlopen(url, timeout=60) as response:
        return response.read()

def digest(path, algorithm):
    result = hashlib.new(algorithm)
    with path.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            result.update(block)
    return result.hexdigest()

def install(url, checksum, algorithm, dest, required, kind):
    if all((dest / name).is_file() for name in required):
        print(f'Already installed: {dest}', flush=True)
        return
    if dest.exists():
        raise RuntimeError(f'Incomplete installation at {dest}. Move it aside and run this script again.')
    checksum = checksum.strip().lower()
    if not re.fullmatch('[0-9a-f]{' + str(hashlib.new(algorithm).digest_size * 2) + '}', checksum):
        raise RuntimeError(f'Invalid checksum for {url}')
    archive = downloads / Path(urllib.parse.urlparse(url).path).name
    if not archive.is_file() or digest(archive, algorithm) != checksum:
        partial = archive.with_name(archive.name + '.part')
        for attempt in range(3):
            try:
                print(f'Downloading {url} (attempt {attempt + 1}/3)', flush=True)
                with urllib.request.urlopen(url, timeout=600) as response, partial.open('wb') as target:
                    shutil.copyfileobj(response, target)
                if digest(partial, algorithm) != checksum:
                    raise RuntimeError(f'Checksum mismatch: {url}')
                partial.replace(archive)
                break
            except Exception:
                if partial.exists():
                    partial.unlink()
                if attempt == 2:
                    raise
                time.sleep(2 * (attempt + 1))
    with tempfile.TemporaryDirectory(prefix='.preEnvs-', dir=env_dir) as staging:
        stage = Path(staging)
        print(f'Extracting {archive}', flush=True)
        if zipfile.is_zipfile(archive):
            with zipfile.ZipFile(archive) as package:
                for info in package.infolist():
                    target = (stage / info.filename).resolve()
                    if stage.resolve() not in target.parents and target != stage.resolve():
                        raise RuntimeError('Unsafe archive path')
                package.extractall(stage)
                for info in package.infolist():
                    mode = (info.external_attr >> 16) & 0o777
                    if mode:
                        (stage / info.filename).chmod(mode)
        else:
            with tarfile.open(archive) as package:
                for info in package.getmembers():
                    target = (stage / info.name).resolve()
                    if (stage.resolve() not in target.parents and target != stage.resolve()) or info.isdev():
                        raise RuntimeError('Unsafe archive member')
                    if info.issym() or info.islnk():
                        link = ((target.parent if info.issym() else stage) / info.linkname).resolve()
                        if stage.resolve() not in link.parents:
                            raise RuntimeError('Unsafe archive link')
                if hasattr(tarfile, 'data_filter'):
                    package.extractall(stage, filter='data')
                else:
                    package.extractall(stage)
        children = list(stage.iterdir())
        if len(children) != 1 or not children[0].is_dir():
            raise RuntimeError('Expected one root directory in archive')
        extracted = children[0]
        if kind == 'jdk' and host == 'macosx':
            extracted = extracted / 'Contents' / 'Home'
        if not all((extracted / name).is_file() for name in required):
            raise RuntimeError('Unexpected archive contents')
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(extracted), str(dest))

jdk_dir = env_dir / 'jdk-17.0.12'
if not all((jdk_dir / name).is_file() for name in ('bin/java', 'bin/javac', 'bin/keytool')):
    arch = 'aarch64' if machine in ('arm64', 'aarch64') else 'x64'
    jdk_os = 'mac' if host == 'macosx' else 'linux'
    query = urllib.parse.urlencode(dict(architecture=arch, image_type='jdk', jvm_impl='hotspot', os=jdk_os, vendor='eclipse'))
    releases = json.loads(fetch('https://api.adoptium.net/v3/assets/version/17.0.12%2B7?' + query))
    package = releases[0]['binaries'][0]['package']
    install(package['link'], package['checksum'], 'sha256', jdk_dir, ['bin/java', 'bin/javac', 'bin/keytool'], 'jdk')
wrapper = (root / 'gradle/wrapper/gradle-wrapper.properties').read_text()
url = re.search(r'^distributionUrl=(.+)$', wrapper, re.M)[1].strip().replace('\\:', ':')
checksum = re.search(r'^distributionSha256Sum=([a-fA-F0-9]{64})', wrapper, re.M)[1]
version = re.search(r'gradle-([0-9.]+)-bin.zip', url)[1]
install(url, checksum, 'sha256', env_dir / ('gradle-' + version), ['bin/gradle', 'lib/gradle-launcher-' + version + '.jar'], 'gradle')
tools_dir = env_dir / '.android-sdk/cmdline-tools/19.0'
if not (tools_dir / 'bin/sdkmanager').is_file():
    repository = ET.fromstring(fetch('https://dl.google.com/android/repository/repository2-3.xml'))
    package = next(node for node in repository if node.attrib.get('path') == 'cmdline-tools;19.0')
    archive = next(node for node in package.findall('./archives/archive') if node.findtext('host-os') == host)
    complete = archive.find('complete')
    checksum_node = complete.find('checksum')
    install('https://dl.google.com/android/repository/' + complete.findtext('url'), checksum_node.text,
            checksum_node.attrib['type'].replace('-', ''), tools_dir, ['bin/sdkmanager', 'source.properties'], 'tools')
PY
export JAVA_HOME="$project_dir/.buildenv/jdk-17.0.12"
export PATH="$JAVA_HOME/bin:$PATH"
export ANDROID_HOME="$project_dir/.buildenv/.android-sdk"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export ANDROID_USER_HOME="$ANDROID_HOME/user"
export GRADLE_USER_HOME="$project_dir/.buildenv/.gradle-user"
kotlin_daemon_dir="$project_dir/.buildenv/kotlin/daemon"
mkdir -p -- "$kotlin_daemon_dir"
sdkmanager="$ANDROID_HOME/cmdline-tools/19.0/bin/sdkmanager"
"$JAVA_HOME/bin/java" -version
"$project_dir/.buildenv/gradle-9.9.4/bin/gradle" "-Dkotlin.daemon.options=runFilesPath=$kotlin_daemon_dir" --version
"$sdkmanager" --sdk_root="$ANDROID_HOME" --version
if $accept_licenses; then
    # A finite input avoids SIGPIPE failures with pipefail enabled.
    printf 'y\n%.0s' {1..100} | "$sdkmanager" --sdk_root="$ANDROID_HOME" --licenses
else
    echo 'Review the Android SDK licences and enter y to accept when prompted.'
    "$sdkmanager" --sdk_root="$ANDROID_HOME" --licenses
fi
[[ -f "$ANDROID_HOME/licenses/android-sdk-license" ]] || { echo 'Android SDK licence was not accepted.' >&2; exit 1; }
compile_sdk="$(python3 - "$project_dir/app/build.gradle" <<'PY'
import re, sys
from pathlib import Path
print(re.search(r'^\s*compileSdk\s*=\s*(\d+)\s*$', Path(sys.argv[1]).read_text(), re.M)[1])
PY
)"
"$sdkmanager" --sdk_root="$ANDROID_HOME" "platforms;android-$compile_sdk" 'build-tools;36.0.0' platform-tools
for required in "platforms/android-$compile_sdk/android.jar" build-tools/36.0.0/aapt2 build-tools/36.0.0/apksigner build-tools/36.0.0/zipalign platform-tools/adb; do
    [[ -f "$ANDROID_HOME/$required" ]] || { echo "Missing SDK file: $required" >&2; exit 1; }
done
"$ANDROID_HOME/platform-tools/adb" version
python3 - "$project_dir/local.properties" <<'PY'
import re, sys
from pathlib import Path
path = Path(sys.argv[1])
text = path.read_bytes().decode('utf-8-sig') if path.exists() else ''
setting = 'sdk.dir=.buildenv/.android-sdk'
if re.search(r'^[ \t]*sdk\.dir[ \t]*[:=]', text, re.M):
    text = re.sub(r'^[ \t]*sdk\.dir[ \t]*[:=][^\r\n]*', setting, text, flags=re.M)
else:
    text += ('' if not text or text.endswith('\n') else '\n') + setting + '\n'
path.write_bytes(text.encode('utf-8'))
PY
echo "Kotlin daemon runtime directory: $kotlin_daemon_dir (used by scripts/build-local.sh)"
echo 'Build environment ready. Run bash scripts/build-local.sh. The first build downloads project dependencies.'
