/*
 * Unit test for core/theme-control.js: the base class of the theme controls. A probe control counts its renders on a fake
 * element, so the test runs in Node. The theme's storage is a localStorage stand-in (lib/singleton.js saves there).
 *
 *   node --test tests/unit/theme-control.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// A localStorage stand-in, set before the theme loads.
const memory = new Map();
globalThis.localStorage = {
  getItem: (k) => (memory.has(k) ? memory.get(k) : null),
  setItem: (k, v) => memory.set(k, String(v)),
  removeItem: (k) => memory.delete(k),
};

const { ThemeControl } = await loadModule(join(ROOT, 'core', 'theme-control.js'));

// An element that records its listeners, so a test can see they are removed.
const fakeRoot = () => ({
  dataset: {},
  added: [],
  removed: [],
  addEventListener(type, fn, opts) { this.added.push([ type, fn, opts ]); },
  removeEventListener(type, fn, opts) { this.removed.push([ type, fn, opts ]); },
});

// A control that counts its renders.
class Probe extends ThemeControl {
  draws = 0;

  render() {
    this.draws += 1;
  }
}

// The theme loads asynchronously; this waits long enough for the load and its first render.
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

test('a control removed before the theme loads never draws', async () => {
  const probe = new Probe(fakeRoot());
  const stop = probe.start();
  stop();
  await settle();
  assert.equal(probe.draws, 0);
  assert.equal(probe.view, null);
});

test('a control still on draws once the theme has loaded', async () => {
  const probe = new Probe(fakeRoot());
  probe.start();
  await settle();
  assert.equal(probe.draws, 1);
  assert.ok(probe.view, 'the view is set once the theme loads');
});

test('a control stopped after it drew does not draw on a theme change', async () => {
  const probe = new Probe(fakeRoot());
  const stop = probe.start();
  await settle();
  assert.equal(probe.draws, 1);
  probe.view.theme.update({ isDark: true });
  assert.equal(probe.draws, 2, 'a change redraws a control that is on');
  stop();
  probe.view.theme.update({ isDark: false });
  assert.equal(probe.draws, 2, 'a stopped control does not redraw');
});

test('stop removes the listeners the control added, and stopping twice is safe', () => {
  const root = fakeRoot();
  class Clicks extends ThemeControl {
    connect() { this.listen('click', () => {}, { capture: true }); }
  }
  const stop = new Clicks(root).start();
  assert.equal(root.added.length, 1);
  stop();
  stop();
  assert.equal(root.removed.length, 1);
  assert.deepEqual(root.removed[0], root.added[0]);
});
