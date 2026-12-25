import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findBackground, backgroundToTone, toneOf, parseColor } from '../../core/adaptive-image.js';

// Fake DOM: an element is { bg, img, parentElement }; getComputedStyle reads those fields. Restored after each run.
function withFakeDom(html, run) {
  const saved = { document: globalThis.document, getComputedStyle: globalThis.getComputedStyle };
  globalThis.getComputedStyle = (el) => ({ backgroundColor: el.bg, backgroundImage: el.img ?? 'none' });
  globalThis.document = { documentElement: html };
  try {
    return run();
  } finally {
    globalThis.document = saved.document;
    globalThis.getComputedStyle = saved.getComputedStyle;
  }
}

test('findBackground: skips a transparent ancestor and returns the next one', () => {
  const html = { bg: 'rgb(255, 255, 255)' };
  const section = { bg: 'rgb(200, 0, 0)', parentElement: html };
  const wrapper = { bg: 'transparent', parentElement: section };
  const image = { parentElement: wrapper };
  const found = withFakeDom(html, () => findBackground(image));
  assert.equal(found.backgroundColor, 'rgb(200, 0, 0)');
});

test('findBackground: skips an rgba() ancestor whose alpha is 0', () => {
  const html = { bg: 'rgb(255, 255, 255)' };
  const section = { bg: 'rgb(0, 0, 80)', parentElement: html };
  const wrapper = { bg: 'rgba(0, 0, 0, 0)', parentElement: section };
  const image = { parentElement: wrapper };
  const found = withFakeDom(html, () => findBackground(image));
  assert.equal(found.backgroundColor, 'rgb(0, 0, 80)');
});

test('findBackground: with nothing non-transparent above, uses white when the root is transparent too', () => {
  const html = { bg: 'transparent' };
  const image = { parentElement: { bg: 'transparent', parentElement: html } };
  const found = withFakeDom(html, () => findBackground(image));
  assert.equal(found.backgroundColor, 'rgb(255, 255, 255)');
});

test('backgroundToTone: a linear-gradient averages the RGB of its color stops', () => {
  const tone = backgroundToTone(
    'rgba(0, 0, 0, 0)',
    'linear-gradient(90deg, rgb(0, 0, 0) 0%, rgb(255, 255, 255) 100%)',
  );
  assert.deepEqual(tone, [127.5, 127.5, 127.5]);
});

test('backgroundToTone: a url() background (a photo) gives photo', () => {
  assert.equal(backgroundToTone('rgb(0, 0, 0)', 'url("https://example.com/a.jpg")'), 'photo');
});

test('backgroundToTone: with no image, uses the color', () => {
  assert.deepEqual(backgroundToTone('rgb(12, 34, 56)', 'none'), [12, 34, 56]);
});

test('toneOf: a near-black color is dark', () => {
  assert.equal(toneOf([12, 12, 12]), 'dark');
  assert.equal(toneOf([0, 0, 0]), 'dark');
});

test('toneOf: a near-white color is light', () => {
  assert.equal(toneOf([250, 250, 250]), 'light');
  assert.equal(toneOf([255, 255, 255]), 'light');
});

test('parseColor: reads rgb(), rgba() and color(srgb) (what color-mix gives)', () => {
  assert.deepEqual(parseColor('rgb(4, 107, 210)'), { rgb: [4, 107, 210], alpha: 1 });
  assert.deepEqual(parseColor('rgba(4, 107, 210, 0.5)'), { rgb: [4, 107, 210], alpha: 0.5 });
  assert.deepEqual(parseColor('color(srgb 0.5 0 1 / 0)'), { rgb: [127.5, 0, 255], alpha: 0 });
  assert.equal(parseColor('transparent'), null);
});
