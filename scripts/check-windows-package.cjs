const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');

module.exports = async function checkWindowsPackage({ electronPlatformName, appOutDir }) {
  if (electronPlatformName !== 'win32') return;

  const { extractFile, listPackage } = await import('@electron/asar');
  const archive = join(appOutDir, 'resources', 'app.asar');
  const entries = listPackage(archive).map(entry => entry.replaceAll('\\', '/').slice(1));
  const rootFiles = new Set(['LICENSE', 'THIRD_PARTY_NOTICES.md', 'package.json']);
  const parentDirectories = new Set(['assets', 'dist', 'resources']);
  const included = /^(assets\/icons|dist\/(src|renderer)|resources\/(fonts|licenses)|node_modules)(\/|$)/;
  const unexpected = entries.find(entry => !rootFiles.has(entry) && !parentDirectories.has(entry) && !included.test(entry));
  assert.equal(unexpected, undefined, 'Windows package contains files outside its allowlist');

  for (const file of ['dist/src/desktop/bootstrap.js', 'dist/src/desktop/preload.cjs', 'dist/renderer/index.html', 'assets/icons/256x256.png']) {
    assert(entries.includes(file), `Missing packaged runtime file: ${file}`);
  }
  const fontDirectory = 'resources/fonts';
  const manifest = JSON.parse(extractFile(archive, join(fontDirectory, 'manifest.json')).toString('utf8'));
  for (const font of manifest.files) {
    const bytes = extractFile(archive, join(fontDirectory, font.file));
    assert.equal(bytes.length, font.byteLength, font.file);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), font.sha256, font.file);
  }
  const bindings = [
    'node_modules/@napi-rs/canvas-win32-x64-msvc/skia.win32-x64-msvc.node',
    'node_modules/better-sqlite3/prebuilds/win32-x64.node',
  ];
  assert.deepEqual(entries.filter(entry => entry.endsWith('.node')).sort(), bindings);
  for (const binding of bindings) {
    const bytes = await readFile(join(archive + '.unpacked', binding));
    const header = bytes.readUInt32LE(0x3c);
    assert.equal(bytes.toString('ascii', 0, 2), 'MZ');
    assert.equal(bytes.toString('ascii', header, header + 4), 'PE\0\0');
    assert.equal(bytes.readUInt16LE(header + 4), 0x8664);
  }
};
