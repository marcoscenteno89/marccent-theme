import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Color, rgbToHex } from '../../lib/util/class.js';
import { paletteVars } from '../../lib/theme-scope.js';

test('Color: black on white has a contrast of 21, and a colour with itself has 1', () => {
  const black = new Color('#000');
  const white = new Color('#fff');
  assert.ok(Math.abs(black.contrast(white) - 21) < 1e-9, String(black.contrast(white)));
  assert.ok(Math.abs(white.contrast(black) - 21) < 1e-9, 'contrast is the same both ways');
  assert.ok(Math.abs(white.contrast(white) - 1) < 1e-9);
});

test('Color: luminance is 0 for black and 1 for white', () => {
  assert.equal(new Color('#000').luminance(), 0);
  assert.ok(Math.abs(new Color('#fff').luminance() - 1) < 1e-9);
});

test('Color: a second init() starts both lists empty, so no shade of the old colour is kept', () => {
  const color = new Color('#fff');
  assert.equal(color.darker.length, 5, 'white has five darker shades');
  assert.equal(color.lighter.length, 0, 'white has none lighter');
  assert.equal(color.init('#000'), true);
  assert.equal(color.hex, '#000000');
  assert.equal(color.lighter.length, 5, 'black has five lighter shades');
  assert.equal(color.darker.length, 0, 'black has none darker: the white shades are gone');
  assert.ok(!color.lighter.some(v => v.hex === '#ffffff'));
});

test('Color: adjustColor clamps to 0-255 at both ends', () => {
  const color = new Color('#046bd2');
  assert.deepEqual(color.adjustColor({ r: 0, g: 0, b: 0 }), { r: 0, g: 0, b: 0 });
  assert.deepEqual(color.adjustColor({ r: 255, g: 255, b: 255 }), { r: 255, g: 255, b: 255 });
  assert.deepEqual(color.adjustColor({ r: 128, g: 128, b: 128 }), { r: 128, g: 128, b: 128 }, 'mid-grey stays');
});

test('Color: adjustColor takes dark from the colour itself: dark gets darker, light gets lighter', () => {
  const color = new Color('#046bd2');
  assert.deepEqual(color.adjustColor({ r: 50, g: 50, b: 50 }), { r: 12, g: 12, b: 12 });
  assert.deepEqual(color.adjustColor({ r: 200, g: 200, b: 200 }), { r: 236, g: 236, b: 236 });
});

test('Color: an invalid colour does not throw and is not valid', () => {
  const color = new Color('nope');
  assert.equal(color.isValid(), false);
  assert.equal(color.init('nope'), false);
  assert.equal(new Color('#046bd2').isValid(), true);
});

test('rgbToHex: the one hex writer pads and rounds channels', () => {
  assert.equal(rgbToHex(1, 2, 3), '#010203');
  assert.equal(rgbToHex(127.5, 0, 255), '#8000ff');
  assert.equal(new Color('#046bd2').getHex(4, 107, 210), '#046bd2');
});

test('theme-scope: text on a palette is dark on light colours and light on dark ones, also for plain stored colours', () => {
  const vars = paletteVars({
    primary: new Color('#ffffff'),
    secondary: { hex: '#000000', rgb: { r: 0, g: 0, b: 0 } },
  });
  assert.equal(vars['--primary-text'], 'var(--dark)');
  assert.equal(vars['--secondary-text'], 'var(--light)');
});
