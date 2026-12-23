/*
 * Unit test for core/palette-swatches.js: which palette is in use (the one the squares show as pressed). The module is
 * bundled with esbuild (a devDependency) and the bundle is imported, as the other unit tests do.
 *
 *   node --test tests/unit/palette-swatches.test.mjs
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
  const dir = mkdtempSync(join(tmpdir(), 'palette-swatches-'));
  const file = join(dir, 'bundle.mjs');
  writeFileSync(file, result.outputFiles[0].text);
  return import(pathToFileURL(file).href);
}

const { inUseId } = await loadModule(join(ROOT, 'core', 'palette-swatches.js'));
const palettes = [ { id: 'ocean' }, { id: 'sunset' }, { id: 'custom-1' } ];

test('the saved palette is the one in use', () => {
  assert.equal(inUseId(palettes, 'sunset'), 'sunset');
});

test('a saved palette that is no longer there falls back to the first', () => {
  assert.equal(inUseId(palettes, 'gone'), 'ocean');
});

test('with no saved palette, the first is in use', () => {
  assert.equal(inUseId(palettes, undefined), 'ocean');
});
