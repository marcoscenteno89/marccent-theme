import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Color, Storage } from '../../lib/util/class.js';
import { MS } from '../../lib/util/time.js';
import * as canvas from '../../lib/util/canvas.js';

test('util copy: the canvas helpers the theme imports are exported', () => {
  for (const name of ['Scene', 'Ellipse', 'Rect', 'createColor', 'linearGradient', 'randomPosition',
    'metaballPath', 'glowSprite', 'randomWanderPath', 'wander']) {
    assert.equal(typeof canvas[name], 'function', name);
  }
});

test('util copy: MS constants', () => {
  assert.equal(MS.DAY, 86400000);
  assert.equal(MS.WEEK, 7 * MS.DAY);
});

test('util copy: Color parses hex and makes variants', () => {
  const color = new Color('#046bd2');
  assert.equal(color.hex, '#046bd2');
  assert.equal(color.lighter.length, 5);
  assert.equal(color.darker.length, 5);
});

test('util copy: Storage expires values and drops unreadable ones', () => {
  const data = new Map();
  globalThis.localStorage = {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
  };
  const storage = new Storage();
  storage.set('a', { x: 1 });
  assert.deepEqual(storage.get('a'), { x: 1 });
  storage.set('b', 'old', -1);
  assert.equal(storage.get('b'), null);
  data.set('c', 'not json');
  assert.equal(storage.get('c'), null);
  assert.equal(data.has('c'), false);
  delete globalThis.localStorage;
});
