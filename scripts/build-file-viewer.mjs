// Rebuild vendored preview resources explicitly. Normal Android builds use the
// checked-in output and need neither Node nor internet access.
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, '.buildenv/file-viewer-build');
for (const name of ['package.json', 'package-lock.json', 'entry.js', 'build.mjs', 'formats.mjs', 'extra-renderers.mjs']) {
  if (!existsSync(join(target, name))) throw new Error('Missing local preview build file: ' + join(target, name));
}
function run(command, args) {
  const executable = command === 'npm' ? process.execPath : command;
  const parameters = command === 'npm' ? [join(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args] : args;
  const result = spawnSync(executable, parameters, { cwd: target, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
const manifest = JSON.parse(await readFile(join(target, 'package.json'), 'utf8'));
const lock = existsSync(join(target, 'package-lock.json')) ? JSON.parse(await readFile(join(target, 'package-lock.json'), 'utf8')) : null;
const same = (a = {}, b = {}) => Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(key => a[key] === b[key]);
const current = lock && same(lock.packages[''].dependencies, manifest.dependencies) && same(lock.packages[''].devDependencies, manifest.devDependencies);
if (!process.argv.includes('--reuse-installed') || !current ||
    !Object.keys(manifest.dependencies).every(name => existsSync(join(target, 'node_modules', name, 'package.json'))))
  run('npm', [current ? 'ci' : 'install', '--no-audit', '--no-fund', '--cache', join(root, '.buildenv/npm-cache')]);
run('node', ['build.mjs', ...process.argv.slice(2)]);
