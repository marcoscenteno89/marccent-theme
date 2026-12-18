/*
 * Unit test for core/theme-toggles.js: the mode toggle's label (dark or light text). The module is bundled with esbuild
 * (a devDependency) and the bundle is imported, as the other unit tests do.
 *
 *   node --test tests/unit/theme-toggles.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

async function loadModule(source) {
  const result = await build({
    absWorkingDir: ROOT,
    entryPoints: [ source ],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    loader: { '.js': 'jsx', '.css': 'empty' },
    define: { 'process.env.NODE_ENV': '"test"' },
    logLevel: 'silent',
  });
  const dir = mkdtempSync(join(tmpdir(), 'theme-toggles-'));
  const file = join(dir, 'bundle.mjs');
  writeFileSync(file, result.outputFiles[0].text);
  return import(pathToFileURL(file).href);
}

const { modeLabel } = await loadModule(join(ROOT, 'core', 'theme-toggles.js'));

test('the light mode is on: the toggle offers dark', () => {
  assert.equal(modeLabel(false), 'Dark');
});

test('the dark mode is on: the toggle offers light', () => {
  assert.equal(modeLabel(true), 'Light');
});
