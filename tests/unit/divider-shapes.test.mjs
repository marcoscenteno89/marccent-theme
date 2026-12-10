import { test } from 'node:test';
import assert from 'node:assert/strict';
import { W, H, SHAPES, MORPHS, mask } from '../../lib/divider-shapes.js';

test('W, H: the shape box is 1200 × 120', () => {
  assert.equal(W, 1200);
  assert.equal(H, 120);
});

test('SHAPES: every shape has a title, at least one layer, and each layer is a closed path in the box', () => {
  for (const [ name, shape ] of Object.entries(SHAPES)) {
    assert.equal(typeof shape.title, 'string', `${name} has a title`);
    assert.ok(shape.layers.length >= 1, `${name} has a layer`);
    for (const layer of shape.layers) {
      assert.ok(layer.d.startsWith('M'), `${name} path starts with M`);
      assert.ok(layer.d.endsWith('Z'), `${name} path closes with Z`);
    }
  }
});

test('SHAPES: a layer keeps its opacity and its parallax offsets (x, y)', () => {
  assert.deepEqual(
    { opacity: SHAPES.waves.layers[0].opacity, x: SHAPES.waves.layers[0].x, y: SHAPES.waves.layers[0].y },
    { opacity: .3, x: 24, y: 20 },
  );
});

test('SHAPES: a layer with no opacity, x or y gets 1, 0, 0', () => {
  assert.deepEqual(
    { opacity: SHAPES.wave.layers[0].opacity, x: SHAPES.wave.layers[0].x, y: SHAPES.wave.layers[0].y },
    { opacity: 1, x: 0, y: 0 },
  );
});

test('SHAPES: a scrolling shape names the scroll effect it takes', () => {
  assert.deepEqual(SHAPES.curve.scrolls, [ 'unfold' ]);
  assert.deepEqual(SHAPES.slant.scrolls, [ 'seesaw' ]);
});

test('MORPHS.seesaw.d: at f = 0 the left edge is low and the right edge is at the top', () => {
  assert.equal(MORPHS.seesaw.d(0), 'M0,120 L0,120 L1200,0 L1200,120 Z');
});

test('MORPHS.seesaw.d: at f = 1 the slant mirrors', () => {
  assert.equal(MORPHS.seesaw.d(1), 'M0,120 L0,0 L1200,120 L1200,120 Z');
});

test('MORPHS: rest is the f the shape is drawn at without the script', () => {
  assert.equal(MORPHS.seesaw.rest, 0);
  assert.equal(MORPHS.unfold.rest, .5);
  assert.equal(MORPHS.rise.rest, 1);
});

test('MORPHS.unfold.d: at rest it matches the static curve shape', () => {
  assert.equal(SHAPES.curve.layers[0].d, MORPHS.unfold.d(MORPHS.unfold.rest));
});

test('MORPHS.rise.d: at rest it matches the static arc shape', () => {
  assert.equal(SHAPES.arc.layers[0].d, MORPHS.rise.d(MORPHS.rise.rest));
});

test('mask: a CSS url() data URI holding the path in a 1200 × 120 svg, single-quoted', () => {
  const css = mask('M0,0 L1200,0 L1200,120 Z');
  assert.ok(css.startsWith("url('data:image/svg+xml,") && css.endsWith("')"));
  const svg = decodeURIComponent(css.slice("url('data:image/svg+xml,".length, -2));
  assert.ok(svg.includes('viewBox="0 0 1200 120"'));
  assert.ok(svg.includes('preserveAspectRatio="none"'));
  assert.ok(svg.includes('<path d="M0,0 L1200,0 L1200,120 Z"/>'));
});
