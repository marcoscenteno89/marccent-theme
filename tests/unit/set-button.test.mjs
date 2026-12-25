/*
 * Unit test for core/set-button.js: setButton changes a button's icon and label together. A name ("bars") becomes
 * fa-solid fa-bars, full classes ("fa-brands fa-github") are used as they are, and what isn't given is left alone.
 * No DOM library: a button stand-in records the attributes, title, text and the icon's classes.
 *
 *   node --test tests/unit/set-button.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadModule } from './load-module.mjs';

const { setButton } = await loadModule(new URL('../../core/set-button.js', import.meta.url).pathname);

// A button with an icon and a .btn-text span, as Button renders them.
const makeButton = () => {
  const attrs = new Map();
  const icon = { className: 'fa-solid fa-old btn-icon' };
  const span = { textContent: 'Old' };
  return {
    attrs,
    icon,
    span,
    title: '',
    setAttribute: (k, v) => attrs.set(k, String(v)),
    querySelector: (sel) => ({ '.btn-icon': icon, '.btn-text': span }[sel] ?? null),
  };
};

test('setButton: a name becomes the solid icon class, with btn-icon', () => {
  const btn = makeButton();
  setButton(btn, { icon: 'bars' });
  assert.equal(btn.icon.className, 'fa-solid fa-bars btn-icon');
});

test('setButton: full classes are used as they are', () => {
  const btn = makeButton();
  setButton(btn, { icon: 'fa-brands fa-github' });
  assert.equal(btn.icon.className, 'fa-brands fa-github btn-icon');
});

test('setButton: an icon alone leaves the label, aria-label and title as they were', () => {
  const btn = makeButton();
  btn.attrs.set('aria-label', 'Keep');
  btn.title = 'Keep';
  setButton(btn, { icon: 'play' });
  assert.equal(btn.icon.className, 'fa-solid fa-play btn-icon');
  assert.equal(btn.span.textContent, 'Old');
  assert.equal(btn.attrs.get('aria-label'), 'Keep');
  assert.equal(btn.title, 'Keep');
});

test('setButton: a label alone leaves the icon as it was, and sets aria-label, title and .btn-text', () => {
  const btn = makeButton();
  setButton(btn, { label: 'Start' });
  assert.equal(btn.icon.className, 'fa-solid fa-old btn-icon');
  assert.equal(btn.span.textContent, 'Start');
  assert.equal(btn.attrs.get('aria-label'), 'Start');
  assert.equal(btn.title, 'Start');
});

test('setButton: icon and label change together', () => {
  const btn = makeButton();
  setButton(btn, { icon: 'paper-plane', label: 'Submit' });
  assert.equal(btn.icon.className, 'fa-solid fa-paper-plane btn-icon');
  assert.equal(btn.span.textContent, 'Submit');
  assert.equal(btn.attrs.get('aria-label'), 'Submit');
  assert.equal(btn.title, 'Submit');
});

test('setButton: no options changes nothing and returns the button', () => {
  const btn = makeButton();
  assert.equal(setButton(btn), btn);
  assert.equal(btn.icon.className, 'fa-solid fa-old btn-icon');
  assert.equal(btn.span.textContent, 'Old');
});

test('setButton: a button without an icon or .btn-text still gets its label', () => {
  const attrs = new Map();
  const bare = { attrs, title: '', setAttribute: (k, v) => attrs.set(k, v), querySelector: () => null };
  setButton(bare, { icon: 'bars', label: 'Menu' });
  assert.equal(attrs.get('aria-label'), 'Menu');
  assert.equal(bare.title, 'Menu');
});
