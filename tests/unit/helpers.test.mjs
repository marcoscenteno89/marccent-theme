import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp, parseList, formValues, bestSide, setVars } from '../../lib/helpers.js';

test('clamp: a value held to min..max', () => {
  assert.equal(clamp(5, 0, 9), 5);
  assert.equal(clamp(-3, 0, 9), 0);
  assert.equal(clamp(12, 0, 9), 9);
  assert.equal(clamp(0, 0, 9), 0);
  assert.equal(clamp(9, 0, 9), 9);
  assert.equal(clamp(0.5, 0, 1), 0.5);
  assert.equal(clamp(2, 0, 1), 1);
});

test('parseList: a JSON list, or an empty one', () => {
  assert.deepEqual(parseList('[{"date":"2026-01-02","title":"A"}]'), [ { date: '2026-01-02', title: 'A' } ]);
  assert.deepEqual(parseList('[1,2]'), [ 1, 2 ]);
  assert.deepEqual(parseList(undefined), []);
  assert.deepEqual(parseList(null), []);
  assert.deepEqual(parseList('{"not":"a list"}'), []);
  assert.deepEqual(parseList('42'), []);
});

test('parseList: a broken JSON string gives [] and reports the error once', () => {
  const errors = [];
  assert.deepEqual(parseList('[{"date":', (error) => errors.push(error)), []);
  assert.equal(errors.length, 1);
  assert.ok(errors[0] instanceof SyntaxError);
  assert.deepEqual(parseList('[]', () => assert.fail('no error expected')), []);
});

test('formValues: a form\'s entries as an object', () => {
  const real = globalThis.FormData;
  globalThis.FormData = class {
    constructor(form) { return new Map(form.fields); }
  };
  try {
    const form = { fields: [ [ 'name', 'Ana' ], [ 'tags', 'b' ], [ 'tags', 'c' ] ] };
    assert.deepEqual(formValues(form), { name: 'Ana', tags: 'c' });
    assert.deepEqual(formValues({ fields: [] }), {});
  } finally {
    globalThis.FormData = real;
  }
});

test('bestSide: keeps the side when it has room', () => {
  const room = { top: 300, bottom: 100, left: 200, right: 200 };
  assert.equal(bestSide(room, 150, 'top'), 'top');
  assert.equal(bestSide(room, 300, 'top'), 'top');
});

test('bestSide: flips to the opposite side when the asked one is too small and the other has more room', () => {
  const room = { top: 40, bottom: 400, left: 200, right: 200 };
  assert.equal(bestSide(room, 100, 'top'), 'bottom');
  assert.equal(bestSide(room, 100, 'bottom'), 'bottom');
  const across = { top: 200, bottom: 200, left: 30, right: 300 };
  assert.equal(bestSide(across, 60, 'left'), 'right');
  assert.equal(bestSide(across, 60, 'right'), 'right');
});

test('bestSide: stays when the opposite side has no more room', () => {
  const room = { top: 40, bottom: 20, left: 0, right: 0 };
  assert.equal(bestSide(room, 100, 'top'), 'top');
});

test('setVars: sets each custom property on the element, in order', () => {
  const calls = [];
  const el = { style: { setProperty: (name, value) => calls.push([ name, value ]) } };
  setVars(el, { '--primary': '#fff', '--font-body': 'Inter, sans-serif', '--cols': 3 });
  assert.deepEqual(calls, [ [ '--primary', '#fff' ], [ '--font-body', 'Inter, sans-serif' ], [ '--cols', 3 ] ]);
  setVars(el, {});
  assert.equal(calls.length, 3);
});
