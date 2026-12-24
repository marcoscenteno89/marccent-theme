/*
 * Unit test for core/palette-cards.js: the delete rule (the palette in use can't be deleted). The module is bundled with
 * esbuild (a devDependency) and the bundle is imported, as the other unit tests do.
 *
 *   node --test tests/unit/palette-cards.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { canDelete } = await loadModule(join(ROOT, 'core', 'palette-cards.js'));

test('the palette in use can not be deleted', () => {
  assert.equal(canDelete('custom-1', 'custom-1'), false);
});

test('any other palette can be deleted', () => {
  assert.equal(canDelete('custom-2', 'custom-1'), true);
});

test('with no palette in use, every palette can be deleted', () => {
  assert.equal(canDelete('custom-2', undefined), true);
});
