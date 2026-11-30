import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const lockfile = JSON.parse(readFileSync(path.join(root, 'package-lock.json'), 'utf8'));
const appId = 'com.glas.nfsu2desktop';
const flatpak = packageJson.build.flatpak;
const expectedFinishArgs = [
  '--socket=x11',
  '--share=ipc',
  '--device=dri',
  '--device=input',
  '--filesystem=/run/udev:ro',
  '--socket=pulseaudio',
  '--share=network'
];
const requiredAppFiles = ['main.js', 'preload.js', 'nfsu2mod.js', 'index.html', 'icon.png'];

assert.equal(packageJson.build.appId, appId, 'build.appId must match the Flatpak application ID');
assert.equal(packageJson.desktopName, `${appId}.desktop`, 'desktopName must match the application ID');
assert.equal(packageJson.build.linux.syncDesktopName, true, 'Linux desktop names must be synchronized');
assert.equal(flatpak.runtime, 'org.freedesktop.Platform');
assert.equal(flatpak.runtimeVersion, '25.08');
assert.equal(flatpak.sdk, 'org.freedesktop.Sdk');
assert.equal(flatpak.base, 'org.electronjs.Electron2.BaseApp');
assert.equal(flatpak.baseVersion, '25.08');
assert.equal(flatpak.branch, 'stable');
assert.equal(flatpak.useWaylandFlags, false, 'Flatpak must not append Wayland launch flags');
assert.deepEqual(flatpak.executableArgs, ['--ozone-platform=x11']);
assert.deepEqual(flatpak.finishArgs, expectedFinishArgs);
const configuredFilesystems = flatpak.finishArgs.filter((arg) => arg.startsWith('--filesystem='));
assert.deepEqual(configuredFilesystems, ['--filesystem=/run/udev:ro'], 'Only read-only udev metadata access is allowed');
assert.ok(!flatpak.finishArgs.includes('--device=all'), 'Flatpak must not grant all-device access');
assert.ok(!flatpak.finishArgs.some((arg) => arg.startsWith('--talk-name=')), 'Flatpak must not grant direct D-Bus access');
assert.ok(!flatpak.executableArgs.includes('--no-sandbox'), 'Chromium sandboxing must remain enabled');

assert.equal(lockfile.packages['node_modules/electron-builder']?.version, '26.15.3');
assert.equal(lockfile.packages['node_modules/app-builder-lib']?.version, '26.15.3');
for (const file of requiredAppFiles) {
  assert.ok(packageJson.build.files.includes(file), `build.files must include ${file}`);
}

const metadataFile = path.join(root, 'flatpak', `${appId}.metainfo.xml`);
const appstream = readFileSync(metadataFile, 'utf8');
assert.ok(appstream.includes(`<id>${appId}</id>`), 'AppStream ID must match the application ID');
assert.ok(appstream.includes(`<launchable type="desktop-id">${appId}.desktop</launchable>`));
assert.ok(
  flatpak.files.some(([source, destination]) =>
    source === `flatpak/${appId}.metainfo.xml` &&
    destination === `/share/metainfo/${appId}.metainfo.xml`
  ),
  'Flatpak must install its AppStream metadata'
);

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8' });
  if (result.error) {
    throw result.error;
  }
  assert.equal(result.status, 0, `${command} ${args.join(' ')} failed:\n${result.stderr}`);
  return result.stdout.trim();
}

function validateInstalledBundle(artifact) {
  assert.ok(existsSync(artifact), `Flatpak artifact does not exist: ${artifact}`);
  assert.ok(artifact.endsWith('.flatpak'), 'Expected a .flatpak bundle');

  run('flatpak', ['install', '--user', '--noninteractive', '--assumeyes', artifact]);

  const metadata = run('flatpak', ['info', '--user', '--show-metadata', appId]);
  assert.match(metadata, new RegExp(`^name=${appId}$`, 'm'));
  assert.match(metadata, /^runtime=org\.freedesktop\.Platform\/[^/]+\/25\.08$/m);
  assert.match(metadata, /^sdk=org\.freedesktop\.Sdk\/[^/]+\/25\.08$/m);
  assert.match(metadata, /^command=electron-wrapper$/m);

  const context = metadata.match(/^\[Context\]\s*([\s\S]*?)(?=^\[|$)/m)?.[1];
  assert.ok(context, 'Flatpak metadata must contain a [Context] section');
  const contextValues = new Map(
    [...context.matchAll(/^([a-z-]+)=(.*)$/gm)].map(([line, key, value]) => [
      key,
      new Set(value.split(';').filter(Boolean))
    ])
  );
  const hasContextValue = (key, value) => contextValues.get(key)?.has(value) ?? false;
  assert.ok(hasContextValue('sockets', 'x11'));
  assert.ok(hasContextValue('sockets', 'pulseaudio'));
  assert.deepEqual(contextValues.get('devices'), new Set(['dri', 'input']), 'Only DRI and input devices are allowed');
  assert.ok(hasContextValue('shared', 'ipc'));
  assert.ok(hasContextValue('shared', 'network'));
  assert.deepEqual(
    contextValues.get('filesystems'),
    new Set(['/run/udev:ro']),
    'Only read-only access to /run/udev is allowed'
  );
  assert.ok(!/^\[(?:Session|System) Bus Policy\]/m.test(metadata), 'Flatpak must not grant direct D-Bus access');

  const installPath = run('flatpak', ['info', '--user', '--show-location', appId]);
  const filesPath = path.join(installPath, 'files');
  const desktopPath = path.join(filesPath, 'share', 'applications', `${appId}.desktop`);
  const wrapperPath = path.join(filesPath, 'bin', 'electron-wrapper');
  const metainfoPath = path.join(filesPath, 'share', 'metainfo', `${appId}.metainfo.xml`);
  const iconPath = path.join(filesPath, 'share', 'icons', 'hicolor', '512x512', 'apps', `${appId}.png`);
  const archivePath = path.join(filesPath, 'lib', appId, 'resources', 'app.asar');

  for (const file of [desktopPath, wrapperPath, metainfoPath, iconPath, archivePath]) {
    assert.ok(existsSync(file), `Required Flatpak application file is missing: ${file}`);
  }

  const desktopEntry = readFileSync(desktopPath, 'utf8');
  assert.match(desktopEntry, /^Name=Underground 2 Revived$/m);
  assert.match(desktopEntry, /^Exec=electron-wrapper %U$/m);
  assert.match(desktopEntry, new RegExp(`^Icon=${appId}$`, 'm'));
  assert.match(desktopEntry, new RegExp(`^StartupWMClass=${appId}$`, 'm'));

  const wrapper = readFileSync(wrapperPath, 'utf8');
  assert.ok(wrapper.includes('zypak-wrapper'), 'Electron must be launched through Zypak');
  assert.ok(wrapper.includes('--ozone-platform=x11'), 'Flatpak wrapper must select X11');
  assert.ok(!wrapper.includes('--no-sandbox'), 'Chromium sandboxing must remain enabled');

  const require = createRequire(import.meta.url);
  const asar = require('@electron/asar');
  return Promise.resolve(asar.listPackage(archivePath)).then((files) => {
    for (const file of requiredAppFiles) {
      assert.ok(files.includes(`/${file}`), `Packaged app.asar is missing ${file}`);
    }
  });
}

const artifactIndex = process.argv.indexOf('--artifact');
if (artifactIndex !== -1) {
  const artifact = process.argv[artifactIndex + 1];
  assert.ok(artifact && !artifact.startsWith('--'), '--artifact requires a bundle path');
  await validateInstalledBundle(path.resolve(root, artifact));
}

console.log(`Flatpak configuration validated for ${appId}.`);
