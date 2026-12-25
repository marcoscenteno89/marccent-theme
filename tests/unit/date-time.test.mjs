import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SOURCE = join(ROOT, 'core', 'date-time.js');

// A fake page: one document with a visibility state it can change and fire 'visibilitychange' for, as the browser does.
const fakeDocument = () => {
  const listeners = new Set();
  const doc = {
    visibilityState: 'visible',
    addEventListener: (type, fn) => { if (type === 'visibilitychange') listeners.add(fn); },
    set(state) { doc.visibilityState = state; listeners.forEach((fn) => fn()); },
  };
  globalThis.document = doc;
  return doc;
};

// A <time> stand-in: enough of the DOM for setupDateTime (datetime, dataset, textContent, title, isConnected).
const fakeTime = (iso, dataset) => {
  const attributes = [];
  return {
    attributes,
    dataset: { show: 'relative', ...dataset },
    textContent: '',
    title: '',
    isConnected: true,
    matches: () => true,
    getAttribute: (name) => (name === 'datetime' ? iso : null),
    setAttribute: (name) => attributes.push(name),
    querySelector: () => null,
  };
};

// Each test loads its own copy of the module, so the shared timer starts empty.
const setup = async (el) => {
  const { setupDateTime } = await loadModule(SOURCE);
  setupDateTime(el);
  return el;
};

const BASE = Date.parse('2026-12-24T12:00:00Z');

test('relative: "1 minute ago" becomes "2 minutes ago" after a minute on a fake clock', async () => {
  mock.timers.enable({ apis: [ 'Date', 'setInterval' ], now: BASE });
  try {
    fakeDocument();
    const el = await setup(fakeTime(new Date(BASE - 60000).toISOString(), {}));
    assert.equal(el.textContent, '1 minute ago');
    mock.timers.tick(60000);
    assert.equal(el.textContent, '2 minutes ago');
    assert.equal(el.title !== '', true, 'the title keeps the full date');
  } finally {
    mock.timers.reset();
  }
});

test('relative: an element with a fixed data-now does not change', async () => {
  mock.timers.enable({ apis: [ 'Date', 'setInterval' ], now: BASE });
  try {
    fakeDocument();
    const el = await setup(fakeTime(new Date(BASE - 60000).toISOString(), { now: new Date(BASE).toISOString() }));
    assert.equal(el.textContent, '1 minute ago');
    mock.timers.tick(10 * 60000);
    assert.equal(el.textContent, '1 minute ago');
  } finally {
    mock.timers.reset();
  }
});

test('relative: paused while the tab is hidden, refreshed when it shows again', async () => {
  mock.timers.enable({ apis: [ 'Date', 'setInterval' ], now: BASE });
  try {
    const doc = fakeDocument();
    const el = await setup(fakeTime(new Date(BASE - 60000).toISOString(), {}));
    doc.set('hidden');
    mock.timers.tick(5 * 60000);
    assert.equal(el.textContent, '1 minute ago', 'no refresh while hidden');
    doc.set('visible');
    assert.equal(el.textContent, '6 minutes ago', 'refreshed at once when shown');
  } finally {
    mock.timers.reset();
  }
});

test('relative: hours and days refresh hourly, not every minute', async () => {
  mock.timers.enable({ apis: [ 'Date', 'setInterval' ], now: BASE });
  try {
    fakeDocument();
    // 3 h 10 m ago reads "3 hours ago"; an hour later it is 4 h 10 m, which reads "4 hours ago".
    const el = await setup(fakeTime(new Date(BASE - (3 * 3600000 + 600000)).toISOString(), {}));
    assert.equal(el.textContent, '3 hours ago');
    mock.timers.tick(60000);
    assert.equal(el.textContent, '3 hours ago');
    mock.timers.tick(60 * 60000);
    assert.equal(el.textContent, '4 hours ago');
  } finally {
    mock.timers.reset();
  }
});

test('relative: the refresh never sets aria-live or role, so screen readers do not announce it', async () => {
  mock.timers.enable({ apis: [ 'Date', 'setInterval' ], now: BASE });
  try {
    fakeDocument();
    const el = await setup(fakeTime(new Date(BASE - 60000).toISOString(), {}));
    mock.timers.tick(60000);
    assert.deepEqual(el.attributes, []);
  } finally {
    mock.timers.reset();
  }
});
