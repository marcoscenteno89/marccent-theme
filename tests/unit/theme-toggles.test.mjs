/*
 * Unit test for core/theme-toggles.js: the mode toggle's label (dark or light text). The module is bundled with esbuild
 * (a devDependency) and the bundle is imported, as the other unit tests do.
 *
 *   node --test tests/unit/theme-toggles.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { modeLabel } = await loadModule(join(ROOT, 'core', 'theme-toggles.js'));

test('the light mode is on: the toggle offers dark', () => {
  assert.equal(modeLabel(false), 'Dark');
});

test('the dark mode is on: the toggle offers light', () => {
  assert.equal(modeLabel(true), 'Light');
});
