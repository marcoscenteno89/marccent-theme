import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { Cleanup } = await loadModule(join(ROOT, 'core', 'cleanup.js'));

test('listen: the listener runs until undo, then is removed', () => {
  const target = new EventTarget();
  const cleanup = new Cleanup();
  let calls = 0;
  cleanup.listen(target, 'ping', () => { calls += 1; });
  target.dispatchEvent(new Event('ping'));
  assert.equal(calls, 1);
  cleanup.undo();
  target.dispatchEvent(new Event('ping'));
  assert.equal(calls, 1);
});

test('listen: a capture listener is removed with its capture flag', () => {
  const target = new EventTarget();
  const cleanup = new Cleanup();
  let calls = 0;
  cleanup.listen(target, 'ping', () => { calls += 1; }, { capture: true });
  target.dispatchEvent(new Event('ping'));
  assert.equal(calls, 1);
  cleanup.undo();
  target.dispatchEvent(new Event('ping'));
  assert.equal(calls, 1);
});

test('add: any other undo runs on undo, in the order added', () => {
  const cleanup = new Cleanup();
  const order = [];
  cleanup.add(() => order.push('first'));
  cleanup.add(() => order.push('second'));
  assert.deepEqual(order, []);
  cleanup.undo();
  assert.deepEqual(order, [ 'first', 'second' ]);
});

test('undo: runs everything once, a second undo does nothing', () => {
  const cleanup = new Cleanup();
  let runs = 0;
  cleanup.add(() => { runs += 1; });
  cleanup.undo();
  cleanup.undo();
  assert.equal(runs, 1);
});

test('add: a value that is not a function is ignored', () => {
  const cleanup = new Cleanup();
  let runs = 0;
  cleanup.add(undefined);
  cleanup.add(null);
  cleanup.add('not a function');
  cleanup.add({});
  cleanup.add(() => { runs += 1; });
  assert.doesNotThrow(() => cleanup.undo());
  assert.equal(runs, 1);
});
