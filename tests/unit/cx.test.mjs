import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cx } from '../../lib/cx.js';

test('cx: joins the class names with a space', () => {
  assert.equal(cx('btn', 'btn-primary'), 'btn btn-primary');
});

test('cx: skips falsy values, so a class can switch on a condition', () => {
  assert.equal(cx('btn', false && 'active', null, undefined, 0, '', 'wide'), 'btn wide');
  assert.equal(cx('btn', true && 'active'), 'btn active');
});

test('cx: no names gives an empty string', () => {
  assert.equal(cx(), '');
  assert.equal(cx(false, null), '');
});
