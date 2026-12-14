/*
 * Unit test for components/visuals/canvas.js (the React wrappers: *Canvas components and animate). Checks the exports
 * only; it does not draw, run an animation or touch the effects. The file is JSX without a loader, so it is bundled
 * with esbuild (a devDependency) and the bundle is imported.
 *
 *   node --test tests/unit/canvas.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// Bundles the module (and what it imports) into one ESM file, so JSX and the CSS it imports load under Node.
async function loadModule(source) {
  const result = await build({
    absWorkingDir: ROOT,
    entryPoints: [ source ],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    loader: { '.js': 'jsx', '.css': 'empty' },
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"test"' },
    logLevel: 'silent',
  });
  const dir = mkdtempSync(join(tmpdir(), 'canvas-'));
  const out = join(dir, 'bundle.mjs');
  writeFileSync(out, result.outputFiles[0].text);
  return import(pathToFileURL(out).href);
}

const mod = await loadModule('components/visuals/canvas.js');

// The *Canvas components components/visuals/canvas.js exports (one per animation in core/canvas.js).
const CANVAS_COMPONENTS = [
  'BlobCanvas', 'FireCanvas', 'WaveCanvas', 'NetworkLoopCanvas', 'ParticleFlowfieldCanvas', 'OrbitAnimCanvas',
  'SnowCanvas', 'FirefliesCanvas', 'LeavesCanvas', 'RainCanvas', 'BubblesCanvas',
];

// The animation classes re-exported from core/canvas.js.
const ANIMATION_CLASSES = [
  'Animation', 'Blob', 'Fire', 'Wave', 'NetworkLoop', 'ParticleFlowfield', 'OrbitAnim', 'Snow', 'Fireflies', 'Leaves',
  'Rain', 'Bubbles',
];

// A React component is a function, or an object React builds from forwardRef / memo.
const isComponent = (value) => typeof value === 'function'
  || (typeof value === 'object' && value !== null && '$$typeof' in value);

test('canvas: every *Canvas export is a React component', () => {
  for (const name of CANVAS_COMPONENTS) {
    assert.ok(isComponent(mod[name]), `${name} is not a component`);
  }
});

test('canvas: animate is a function', () => {
  assert.equal(typeof mod.animate, 'function');
});

test('canvas: animate returns a React component', () => {
  const Component = mod.animate(mod.Blob, 'blob');
  assert.ok(isComponent(Component), 'animate(Blob, "blob") did not return a component');
});

test('canvas: the animation classes are re-exported as functions', () => {
  for (const name of ANIMATION_CLASSES) {
    assert.equal(typeof mod[name], 'function', `${name} is not a class`);
  }
});
