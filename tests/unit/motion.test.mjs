import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { watchMotion, reducedMotion } = await loadModule(join(ROOT, 'core', 'motion.js'));
const { oncePerFrame } = await loadModule(join(ROOT, 'core', 'once-per-frame.js'));

// A stand-in for window.matchMedia that can change the setting and fire 'change' like the browser does.
const fakeMedia = (matches) => {
  const listeners = new Set();
  const query = {
    matches,
    addEventListener: (type, fn) => { if (type === 'change') listeners.add(fn); },
    removeEventListener: (type, fn) => listeners.delete(fn),
    listenerCount: () => listeners.size,
    set(next) { query.matches = next; listeners.forEach((fn) => fn()); },
  };
  globalThis.window = { matchMedia: () => query };
  return query;
};

test('reducedMotion: reads the setting as it is now', () => {
  const query = fakeMedia(false);
  assert.equal(reducedMotion(), false);
  query.matches = true;
  assert.equal(reducedMotion(), true);
});

test('watchMotion: onChange runs on each change, and the state reads live', () => {
  const query = fakeMedia(false);
  const seen = [];
  const motion = watchMotion((reduced) => seen.push(reduced));
  assert.equal(motion.reduced, false);
  query.set(true);
  assert.deepEqual(seen, [ true ]);
  assert.equal(motion.reduced, true);
  query.set(false);
  assert.deepEqual(seen, [ true, false ]);
});

test('watchMotion: stop removes the listener', () => {
  const query = fakeMedia(false);
  let calls = 0;
  const motion = watchMotion(() => { calls += 1; });
  motion.stop();
  assert.equal(query.listenerCount(), 0);
  query.set(true);
  assert.equal(calls, 0);
});

test('oncePerFrame: several requests in one frame run fn once', () => {
  const frames = [];
  globalThis.requestAnimationFrame = (fn) => { frames.push(fn); return frames.length; };
  globalThis.cancelAnimationFrame = () => {};
  let runs = 0;
  const frame = oncePerFrame(() => { runs += 1; });
  frame.request();
  frame.request();
  frame.request();
  assert.equal(frames.length, 1);
  frames[0]();
  assert.equal(runs, 1);
  frame.request();
  assert.equal(frames.length, 2, 'a request after the run waits for a new frame');
});

test('oncePerFrame: cancel stops a waiting run', () => {
  const pending = new Map();
  let next = 0;
  globalThis.requestAnimationFrame = (fn) => { next += 1; pending.set(next, fn); return next; };
  globalThis.cancelAnimationFrame = (id) => pending.delete(id);
  let runs = 0;
  const frame = oncePerFrame(() => { runs += 1; });
  frame.request();
  frame.cancel();
  pending.forEach((fn) => fn());
  assert.equal(runs, 0);
  frame.request();
  pending.forEach((fn) => fn());
  assert.equal(runs, 1, 'a request after a cancel runs again');
});
