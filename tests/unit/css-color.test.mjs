import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toHex, cssBackground } from '../../lib/css-color.js';

test('toHex: an rgb() color as #rrggbb', () => {
  assert.equal(toHex('rgb(4, 107, 210)'), '#046bd2');
  assert.equal(toHex('rgb(0, 0, 0)'), '#000000');
  assert.equal(toHex('rgb(255, 255, 255)'), '#ffffff');
});

test('toHex: an rgba() color drops its alpha', () => {
  assert.equal(toHex('rgba(4, 107, 210, 0.5)'), '#046bd2');
});

test('toHex: a color(srgb …) color, as color-mix() gives, scales 0-1 to 0-255', () => {
  assert.equal(toHex('color(srgb 0.5 0 1)'), '#8000ff');
});

test('toHex: pads single digits so every channel is two characters', () => {
  assert.equal(toHex('rgb(1, 2, 3)'), '#010203');
});

test('toHex: a string with no numbers gives #', () => {
  assert.equal(toHex('transparent'), '#');
});

test('cssBackground: reads the computed background of a probe element, with its gradient stops', () => {
  const removed = [];
  const probe = { className: '', remove() { removed.push(true); } };
  const saved = { document: globalThis.document, getComputedStyle: globalThis.getComputedStyle };
  globalThis.document = { createElement: () => probe, body: { append: (el) => { removed.push(el.className); } } };
  globalThis.getComputedStyle = () => ({
    backgroundColor: 'rgb(4, 107, 210)',
    backgroundImage: 'linear-gradient(rgb(255, 0, 0), color(srgb 0 0 1))',
  });
  try {
    const result = cssBackground('bg-primary');
    assert.equal(probe.className, 'bg-primary');
    assert.equal(result.hex, '#046bd2');
    assert.equal(result.image, 'linear-gradient(rgb(255, 0, 0), color(srgb 0 0 1))');
    assert.deepEqual(result.stops, ['#ff0000', '#0000ff']);
    assert.deepEqual(removed, [ 'bg-primary', true ], 'the probe is added to body, then removed');
  } finally {
    globalThis.document = saved.document;
    globalThis.getComputedStyle = saved.getComputedStyle;
  }
});

test('cssBackground: a plain background has no stops', () => {
  const probe = { className: '', remove() {} };
  const saved = { document: globalThis.document, getComputedStyle: globalThis.getComputedStyle };
  globalThis.document = { createElement: () => probe, body: { append() {} } };
  globalThis.getComputedStyle = () => ({ backgroundColor: 'rgb(0, 0, 0)', backgroundImage: 'none' });
  try {
    assert.deepEqual(cssBackground('bg'), { hex: '#000000', image: 'none', stops: [] });
  } finally {
    globalThis.document = saved.document;
    globalThis.getComputedStyle = saved.getComputedStyle;
  }
});
