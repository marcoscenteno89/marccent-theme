/*
 * Unit test for core/dispatch.js: dispatch sends a bubbling CustomEvent with the given name and detail, and returns
 * dispatchEvent's result (false only when a cancelable event was canceled). No DOM library: a target stand-in records
 * the events it is sent.
 *
 *   node --test tests/unit/dispatch.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadModule } from './load-module.mjs';

const { dispatch } = await loadModule(new URL('../../core/dispatch.js', import.meta.url).pathname);

// Minimal CustomEvent and target: the handler runs for each event; preventDefault works on cancelable events only.
globalThis.CustomEvent = class CustomEvent {
  constructor(type, init = {}) {
    this.type = type;
    this.detail = init.detail ?? null;
    this.bubbles = !!init.bubbles;
    this.cancelable = !!init.cancelable;
    this.defaultPrevented = false;
  }
  preventDefault() { if (this.cancelable) this.defaultPrevented = true; }
};
const makeTarget = (handler) => ({
  sent: [],
  dispatchEvent(event) {
    this.sent.push(event);
    handler?.(event);
    return !event.defaultPrevented;
  },
});

test('dispatch: sends a bubbling event with the name and detail', () => {
  const el = makeTarget();
  dispatch(el, 'marccent:pick', { index: 2 });
  assert.equal(el.sent.length, 1);
  assert.equal(el.sent[0].type, 'marccent:pick');
  assert.deepEqual(el.sent[0].detail, { index: 2 });
  assert.equal(el.sent[0].bubbles, true);
  assert.equal(el.sent[0].cancelable, false);
});

test('dispatch: false, null, an empty string and 0 are sent as the detail, as given', () => {
  for (const detail of [false, null, '', 0]) {
    const el = makeTarget();
    dispatch(el, 'marccent:toggle', detail);
    assert.equal(el.sent[0].detail, detail);
  }
});

test('dispatch: no detail is a null detail, as CustomEvent sets it', () => {
  const el = makeTarget();
  dispatch(el, 'countdown-done');
  assert.equal(el.sent[0].detail, null);
  assert.equal(el.sent[0].bubbles, true);
});

test('dispatch: cancelable is sent when asked, and false means the event was canceled', () => {
  const el = makeTarget((event) => event.preventDefault());
  const result = dispatch(el, 'marccent:before-pick', { index: 0 }, true);
  assert.equal(el.sent[0].cancelable, true);
  assert.equal(result, false);
});

test('dispatch: returns true when a cancelable event is not canceled', () => {
  assert.equal(dispatch(makeTarget(), 'marccent:before-pick', { index: 0 }, true), true);
});
