/*
 * Unit test for components/visuals/scenery-paths.js (plain JS, exports SCENERY). Checks the data's shape only, not
 * how scenery.js draws it. The file is an ES module without "type": "module", so it is bundled with esbuild (a
 * devDependency) and the bundle is imported.
 *
 *   node --test tests/unit/scenery-paths.test.mjs
 *
 * Source facts (from the file, not from the issue): every layer has a parts array; ground, clip and stroke are
 * optional flags, present only on the layers that use them (set to true), so they are checked when present.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const TONES = [ 'base', 'light', 'dark', 'line' ];

const { SCENERY } = await loadModule('components/visuals/scenery-paths.js');

async function loadModule(source) {
  const result = await build({
    absWorkingDir: ROOT,
    entryPoints: [ source ],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    logLevel: 'silent',
  });
  const dir = mkdtempSync(join(tmpdir(), 'scenery-paths-'));
  const out = join(dir, 'bundle.mjs');
  writeFileSync(out, result.outputFiles[0].text);
  return import(pathToFileURL(out).href);
}

const layers = Object.entries(SCENERY);

test('scenery: SCENERY is a non-empty object of layers', () => {
  assert.equal(typeof SCENERY, 'object');
  assert.ok(layers.length > 0);
});

test('scenery: every layer has a parts array', () => {
  for (const [ name, layer ] of layers) {
    assert.ok(Array.isArray(layer.parts), `${name} has no parts array`);
    assert.ok(layer.parts.length > 0, `${name} has no parts`);
  }
});

test('scenery: every layer has a ground, clip and stroke flag when it sets one, as a boolean', () => {
  for (const [ name, layer ] of layers) {
    for (const flag of [ 'ground', 'clip', 'stroke' ]) {
      if (flag in layer) assert.equal(typeof layer[flag], 'boolean', `${name}.${flag} is not a boolean`);
    }
  }
});

test('scenery: every layer with a ground sits on the bottom (ground: true)', () => {
  const grounded = layers.filter(([ , layer ]) => 'ground' in layer);
  assert.ok(grounded.length > 0, 'no layer declares a ground');
  for (const [ name, layer ] of grounded) assert.equal(layer.ground, true, `${name}.ground is not true`);
});

test('scenery: every part is a [tone, path] pair', () => {
  for (const [ name, layer ] of layers) {
    for (const part of layer.parts) {
      assert.ok(Array.isArray(part) && part.length === 2, `${name} has a part that is not [tone, path]`);
    }
  }
});

test('scenery: every part tone is base, light, dark or line', () => {
  for (const [ name, layer ] of layers) {
    for (const [ tone ] of layer.parts) {
      assert.ok(TONES.includes(tone), `${name} has tone ${JSON.stringify(tone)}`);
    }
  }
});

test('scenery: every part path is a non-empty string', () => {
  for (const [ name, layer ] of layers) {
    for (const [ , path ] of layer.parts) {
      assert.equal(typeof path, 'string', `${name} has a path that is not a string`);
      assert.ok(path.trim().length > 0, `${name} has an empty path`);
    }
  }
});
