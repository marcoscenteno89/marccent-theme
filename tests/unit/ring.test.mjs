import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fraction, angle, turn, ringTransform, polar } from '../../core/ring.js';

test('fraction: a value as a clamped 0..1 fraction', () => {
  assert.equal(fraction(50, 100), 0.5);
  assert.equal(fraction(150, 100), 1);
  assert.equal(fraction(-5, 100), 0);
  assert.equal(fraction(5, 10, 5), 0);
  assert.equal(fraction(0.5), 0.5);
});

test('angle: a fraction on an arc, from start, spanning sweep', () => {
  assert.equal(angle(0, -90), -90);
  assert.equal(angle(0.5, -90), 90);
  assert.equal(angle(0.25, 0, 180), 45);
  assert.equal(angle(1), 360);
});

test('turn: the shortest signed turn, -180..180', () => {
  assert.equal(turn(0, 190), -170);
  assert.equal(turn(0, -190), 170);
  assert.equal(turn(350, 10), 20);
  assert.equal(turn(10, 350), -20);
  assert.equal(turn(0, 90), 90);
});

test('ringTransform: the string for an item on a ring, face upright', () => {
  assert.equal(ringTransform(30, '5rem'), 'rotate(30deg) translate(5rem) rotate(-30deg)');
  assert.equal(ringTransform(-90, 'var(--orbit-radius)'), 'rotate(-90deg) translate(var(--orbit-radius)) rotate(90deg)');
});

test('polar: a point on a 100-unit box, 0 = 3 o\'clock', () => {
  const [ x0, y0 ] = polar(40, 0);
  assert.ok(Math.abs(x0 - 90) < 1e-9 && Math.abs(y0 - 50) < 1e-9);
  const [ x1, y1 ] = polar(40, -90);
  assert.ok(Math.abs(x1 - 50) < 1e-9 && Math.abs(y1 - 10) < 1e-9);
});
