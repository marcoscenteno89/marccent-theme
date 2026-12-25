/*
 * The engine's lazy registration (core/enhance.js, defineLazy): a kind's module loads when the page has the kind,
 * once; each element gets the setup once it resolves, unless it has left the page; a failed load is logged and
 * leaves the other kinds alone. Runs under node with a stub page (no browser):
 *
 *   node --test tests/unit/enhance-lazy.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { define, defineLazy, enhance } from '../../core/enhance.js';

// A stub page: the document, with the elements it holds, and a MutationObserver the test can drive.
let observer = null;
globalThis.MutationObserver = class {
  constructor(callback) { this.callback = callback; observer = this; }
  observe() {}
  disconnect() {}
};
const page = { documentElement: {}, elements: [], querySelectorAll: () => page.elements, matches: () => false };
globalThis.document = page;

const dispatched = [];
const element = (component) => ({ nodeType: 1, dataset: { component }, isConnected: true, closest: () => null, matches: (sel) => sel === '[data-component]', querySelectorAll: () => [], dispatchEvent: (event) => dispatched.push(event) });
// Removes el from the page the way the browser does: it leaves the list and the observer reports it.
const remove = (el) => {
  el.isConnected = false;
  page.elements = page.elements.filter((x) => x !== el);
  observer.callback([{ removedNodes: [ el ], addedNodes: [] }]);
};
const add = (el) => {
  page.elements.push(el);
  observer.callback([{ removedNodes: [], addedNodes: [ el ] }]);
};
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));
const fresh = (...els) => { page.elements = els; enhance(page); };

test('a lazy kind loads once, sets up each element once, and undoes it on removal', async () => {
  let loads = 0;
  const seen = [];
  defineLazy('lazy-a', () => { loads += 1; return Promise.resolve((el) => { seen.push(el); return () => seen.push('undo'); }); });
  const first = element('lazy-a');
  const second = element('lazy-a');
  fresh(first, second);
  assert.equal(loads, 1, 'the import starts at once, on the first element of the kind');
  assert.equal(seen.length, 0, 'nothing runs before the import resolves');
  await flush();
  assert.deepEqual(seen, [ first, second ]);
  const third = element('lazy-a');
  add(third);
  assert.equal(loads, 1, 'a later element uses the loaded setup, no second import');
  assert.deepEqual(seen, [ first, second, third ]);
  remove(first);
  assert.deepEqual(seen.slice(3), [ 'undo' ], 'removing an element runs its undo');
});

test('an element removed before its import resolves is never set up', async () => {
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  let setups = 0;
  defineLazy('lazy-b', () => gate.then(() => () => { setups += 1; }));
  const gone = element('lazy-b');
  const stays = element('lazy-b');
  fresh(gone, stays);
  remove(gone);
  release(() => { setups += 1; });
  await flush();
  assert.equal(setups, 1, 'only the element still on the page is set up');
});

test('a failed import reports a marccent:error on each waiting element, sets nothing up for its kind, and leaves other kinds working', async () => {
  dispatched.length = 0;
  let loads = 0;
  const cause = new Error('network');
  defineLazy('lazy-c', () => { loads += 1; return Promise.reject(cause); });
  let eagerRan = false;
  define('eager-d', () => { eagerRan = true; });
  const broken = element('lazy-c');
  const working = element('eager-d');
  fresh(broken, working);
  await flush();
  const late = element('lazy-c');
  add(late);
  await flush();
  const errors = dispatched.filter((e) => e.type === 'marccent:error');
  assert.equal(errors.length, 1, 'one event for the element that waited; the one added after the failure gets none (the kind was dropped)');
  assert.deepEqual(errors[0].detail, { kind: 'lazy-c', element: broken, error: cause });
  assert.equal(loads, 1, 'the failed import is not retried');
  assert.equal(eagerRan, true, 'another kind on the page still runs');
});

test('define() of a kind still runs at once, and wins over a lazy registration', async () => {
  let loaderSetups = 0;
  let loads = 0;
  defineLazy('lazy-e', () => { loads += 1; return Promise.resolve(() => { loaderSetups += 1; }); });
  let direct = [];
  define('sync-f', (el) => { direct.push(el); });
  const sync = element('sync-f');
  fresh(sync);
  assert.deepEqual(direct, [ sync ], 'a defined kind is set up during enhance(), not later');

  let defined = 0;
  const waiting = element('lazy-e');
  fresh(waiting);
  define('lazy-e', () => { defined += 1; });
  await flush();
  assert.equal(defined, 1, 'the define() setup ran for the waiting element');
  assert.equal(loaderSetups, 0, 'the lazy setup did not run for an element the define() already set up');
  assert.equal(loads, 1, 'the kind was loaded once, by the first element that found it');
});
