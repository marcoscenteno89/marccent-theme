/*
 * Unit test for core/palette-swatches.js: which palette is in use (the one the squares show as pressed). The module is
 * bundled with esbuild (a devDependency) and the bundle is imported, as the other unit tests do.
 *
 *   node --test tests/unit/palette-swatches.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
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
