/*
 * Unit test for core/set-attr.js: setAttr sets an attribute to the value as a string, and removes it when the value is
 * null or false. An empty string is a value, so the attribute is set to "". No DOM library: an element stand-in records
 * the attributes.
 *
 *   node --test tests/unit/set-attr.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadModule } from './load-module.mjs';

const { setAttr } = await loadModule(new URL('../../core/set-attr.js', import.meta.url).pathname);

const makeElement = () => {
  const attrs = new Map();
  return {
    attrs,
    setAttribute: (k, v) => attrs.set(k, String(v)),
    removeAttribute: (k) => attrs.delete(k),
  };
};

test('setAttr: a string value sets the attribute', () => {
  const el = makeElement();
  setAttr(el, 'aria-current', 'step');
  assert.equal(el.attrs.get('aria-current'), 'step');
});

test('setAttr: null removes the attribute', () => {
  const el = makeElement();
  el.attrs.set('aria-current', 'page');
  setAttr(el, 'aria-current', null);
  assert.equal(el.attrs.has('aria-current'), false);
});

test('setAttr: false removes the attribute', () => {
  const el = makeElement();
  el.attrs.set('aria-sort', 'ascending');
  setAttr(el, 'aria-sort', false);
  assert.equal(el.attrs.has('aria-sort'), false);
});

test('setAttr: an empty string is a value and sets the attribute to ""', () => {
  const el = makeElement();
  el.attrs.set('data-x', 'old');
  setAttr(el, 'data-x', '');
  assert.equal(el.attrs.get('data-x'), '');
});

test('setAttr: a number is set as a string; true is set as "true"', () => {
  const el = makeElement();
  setAttr(el, 'data-n', 3);
  setAttr(el, 'aria-busy', true);
  assert.equal(el.attrs.get('data-n'), '3');
  assert.equal(el.attrs.get('aria-busy'), 'true');
});

test('setAttr: removing an attribute that is not there is harmless', () => {
  const el = makeElement();
  setAttr(el, 'aria-sort', null);
  assert.equal(el.attrs.size, 0);
});

test('setAttr: returns the element', () => {
  const el = makeElement();
  assert.equal(setAttr(el, 'aria-current', 'date'), el);
});
