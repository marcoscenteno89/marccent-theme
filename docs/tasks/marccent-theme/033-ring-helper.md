# Task 033: core/ring.js, five pure functions for angles and rings
Status: open
Repo: marccent-theme
Issue: #522
Branch base: master
Give to: Code in marccent-theme

## Freeze exception

Freeze exception (Marcos, 2026-12-06, decision card: "Open now as a freeze exception"). This task runs during the feature freeze. The feature freeze (`docs/PRODUCT-LINE.md` section 3.3) would normally hold this until 1.0.0. Marcos opened it on 2026-12-06. Code: say in the PR body that the task was opened under this exception.

## Goal

Add one small module, `core/ring.js`, with five pure functions (no DOM, no timers, no state). Later tasks (034, and the ports in 030) use them. This task changes no behavior: nothing imports the module yet, so the page does not change.

Convention used by every function: angles are degrees, 0 is 3 o'clock, clockwise (CSS `rotate` and SVG use this).

## Files

- `core/ring.js` (new)
- `tests/unit/ring.test.mjs` (new, see Exact steps)

Do not change any other file. In particular: no `core/components.js`, no `markup/`, no `tests/e2e/`, no `package.json`.

## Exact steps

1. Create `core/ring.js` with exactly this content (a header comment may be longer, the code must match):

```js
/*
 * Ring math (core/ring.js): angles in degrees, 0 = 3 o'clock, clockwise (CSS rotate and SVG). Pure functions: no DOM,
 * no timers. Used by core/orbit.js and core/radial.js (task 034), and the radar and gauge ports (task 030).
 */

// A value as a fraction 0..1 of [min, max], clamped. Requires max > min.
export const fraction = (value, max = 1, min = 0) => Math.min(Math.max((value - min) / (max - min), 0), 1);

// The angle at fraction f (0..1) on an arc that starts at `start` degrees and spans `sweep` degrees.
export const angle = (f, start = 0, sweep = 360) => start + f * sweep;

// The signed shortest turn from angle `from` to angle `to`, in -180..180 degrees.
export const turn = (from, to) => ((to - from) % 360 + 540) % 360 - 180;

// CSS transform that puts an element on a ring: out by `radius` (a CSS length or var(), e.g. '5rem', 'var(--orbit-radius)')
// at angle deg, with its face kept upright.
export const ringTransform = (deg, radius) => `rotate(${deg}deg) translate(${radius}) rotate(${-deg}deg)`;

// [x, y] of the point at radius r and angle deg, in a 100-unit box centred on c (the SVG box of radar.js).
export const polar = (r, deg, c = 50) => [ c + r * Math.cos(deg * Math.PI / 180), c + r * Math.sin(deg * Math.PI / 180) ];
```

2. Create `tests/unit/ring.test.mjs` with exactly this content. It uses Node's built-in test runner (no new dependency):

```js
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
```

3. Run `node --test tests/unit/ring.test.mjs`. Expect the last lines to be `# pass 5` and `# fail 0`. If a test fails, do not change the test's expected values to match the code. Fix `core/ring.js` or stop and report.
4. Run `npm test`. Expect exit code 0.
5. Do not run `npm run build` into a commit, and do not commit `dist/` (task 031). If `dist/` changes, restore it with `git checkout -- dist` before you commit.

## Checks

- `node --test tests/unit/ring.test.mjs` prints `# fail 0`. Paste the printed summary lines in the PR body.
- `npm test` exits 0. Paste its last 3 lines in the PR body.
- `git diff --stat master` lists only `core/ring.js` and `tests/unit/ring.test.mjs`.

## Done when

- `core/ring.js` exports the five functions above, with the same signatures.
- The unit test file passes, and `npm test` exits 0.
- The PR changes only the two files above.

## Notes

- Opened on 2026-12-06 as a freeze exception (Marcos).
- Once this merges, task 034 may start (it needs this file).
- The request "in dist" from the 2026-12-06 decision: `dist/` is no longer committed (task 031). The bundle is built by CI and on release, so this task adds no `dist/` change.
