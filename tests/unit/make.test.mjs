import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadModule } from './load-module.mjs';

// A minimal element stand-in: records the class name, the attributes and the text, which is all make() touches.
globalThis.document = {
  createElement: (tag) => {
    const attributes = new Map();
    return {
      tagName: tag.toUpperCase(),
      className: '',
      textContent: '',
      setAttribute: (name, value) => attributes.set(name, String(value)),
      getAttribute: (name) => attributes.get(name) ?? null,
      hasAttribute: (name) => attributes.has(name),
    };
  },
};

const { make } = await loadModule('core/make.js');

test('make: creates the tag with its classes', () => {
  const node = make('div', 'grid cols-1');
  assert.equal(node.tagName, 'DIV');
  assert.equal(node.className, 'grid cols-1');
});

test('make: an empty, null or missing class name is not set', () => {
  assert.equal(make('span', '').className, '');
  assert.equal(make('span', null).className, '');
  assert.equal(make('span').className, '');
});

test('make: null, undefined and false attributes are left out', () => {
  const node = make('button', 'btn', { a: null, b: undefined, c: false, d: 'x' });
  assert.equal(node.hasAttribute('a'), false);
  assert.equal(node.hasAttribute('b'), false);
  assert.equal(node.hasAttribute('c'), false);
  assert.equal(node.getAttribute('d'), 'x');
});

test('make: true is written as an empty attribute', () => {
  const node = make('div', null, { hidden: true });
  assert.equal(node.hasAttribute('hidden'), true);
  assert.equal(node.getAttribute('hidden'), '');
});

test('make: other values are written as text, numbers too, and an empty string stays', () => {
  const node = make('li', null, { 'data-n': 3, 'data-s': '' });
  assert.equal(node.getAttribute('data-n'), '3');
  assert.equal(node.getAttribute('data-s'), '');
});

test('make: text sets the text content; none or null leaves it empty', () => {
  assert.equal(make('small', null, {}, 'Hi').textContent, 'Hi');
  assert.equal(make('small', null, {}, '').textContent, '');
  assert.equal(make('small').textContent, '');
  assert.equal(make('small', null, {}, null).textContent, '');
});
