/*
 * Unit test for core/removable-list.js: removableList draws one row per item, each with its remove button, and a removal
 * leaves the other rows in place once the caller draws the items left. No DOM library: a node stand-in records the
 * children, the attributes, the text, the classes and the click listeners, which is all the helper and iconButton touch.
 *
 *   node --test tests/unit/removable-list.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadModule } from './load-module.mjs';

globalThis.document = {
  createElement: (tag) => {
    const attributes = new Map();
    const listeners = {};
    const node = {
      tagName: tag.toUpperCase(),
      className: '',
      textContent: '',
      children: [],
      setAttribute: (name, value) => attributes.set(name, String(value)),
      getAttribute: (name) => attributes.get(name) ?? null,
      classList: { contains: (name) => node.className.split(' ').includes(name) },
      append(...nodes) { this.children.push(...nodes); },
      replaceChildren(...nodes) { this.children = nodes; },
      addEventListener(type, fn) { (listeners[type] ??= []).push(fn); },
      click() { (listeners.click ?? []).forEach((fn) => fn({})); },
    };
    return node;
  },
};

const { removableList } = await loadModule(new URL('../../core/removable-list.js', import.meta.url).pathname);

// A list stand-in: a <ul> that only keeps its children.
const makeList = () => ({ children: [], replaceChildren(...nodes) { this.children = nodes; } });

const options = (onRemove) => ({
  render: (item) => {
    const span = document.createElement('span');
    span.textContent = item;
    return span;
  },
  onRemove,
});

// The text each row shows and the label its remove button says, in order.
const rows = (list) => list.children.map((row) => ({
  text: row.children[0].textContent,
  label: row.children[1].getAttribute('aria-label'),
}));

test('removableList: one row per item, each with a remove button labelled with the item', () => {
  const list = makeList();
  removableList(list, [ 'a.pdf', 'b.pdf' ], options(() => {}));
  assert.deepEqual(rows(list), [
    { text: 'a.pdf', label: 'Remove a.pdf' },
    { text: 'b.pdf', label: 'Remove b.pdf' },
  ]);
});

test('removableList: the remove button calls onRemove with the item and its index', () => {
  const list = makeList();
  const removed = [];
  removableList(list, [ 'a.pdf', 'b.pdf', 'c.pdf' ], options((item, index) => removed.push([ item, index ])));
  list.children[1].children[1].click();
  assert.deepEqual(removed, [ [ 'b.pdf', 1 ] ]);
});

test('removableList: removing one item keeps the others once the caller draws the rest', () => {
  const list = makeList();
  let items = [ 'a.pdf', 'b.pdf', 'c.pdf' ];
  const draw = () => removableList(list, items, options((_item, index) => {
    items = items.filter((_, j) => j !== index);
    draw();
  }));
  draw();
  list.children[1].children[1].click();
  assert.deepEqual(rows(list), [
    { text: 'a.pdf', label: 'Remove a.pdf' },
    { text: 'c.pdf', label: 'Remove c.pdf' },
  ]);
});

test('removableList: a custom label names the remove button', () => {
  const list = makeList();
  removableList(list, [ { name: 'a.pdf' } ], {
    render: (item) => document.createElement('span'),
    label: (item) => item.name,
    onRemove: () => {},
  });
  assert.equal(list.children[0].children[1].getAttribute('aria-label'), 'Remove a.pdf');
});

test('removableList: an empty list has no rows', () => {
  const list = makeList();
  removableList(list, [], options(() => {}));
  assert.deepEqual(list.children, []);
});

test('removableList: rowClass, buttonClass and rowAttributes set each row and its button (the tag input uses them)', () => {
  const list = makeList();
  removableList(list, [ 'Roofing' ], {
    ...options(() => {}),
    rowClass: 'chip',
    buttonClass: 'btn-plain',
    rowAttributes: (item) => ({ 'data-component': 'tag', 'data-name': item }),
  });
  const [ row ] = list.children;
  assert.equal(row.className, 'chip');
  assert.equal(row.getAttribute('data-component'), 'tag');
  assert.equal(row.getAttribute('data-name'), 'Roofing');
  assert.equal(row.children[1].className, 'btn-plain');
});
