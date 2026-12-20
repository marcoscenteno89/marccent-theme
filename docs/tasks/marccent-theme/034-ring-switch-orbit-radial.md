# Task 034: Orbit and the vanilla radial menu use core/ring.js (no behavior change)
Status: in progress
Repo: marccent-theme
Issue: #523
Branch base: master (after task 033 has merged; start from its branch if it has not, and say so in the PR body)
Give to: Code in marccent-theme

## Order

Freeze exception (Marcos, 2026-12-06, decision card: "Open now as a freeze exception"). This task runs during the feature freeze. Prefer to do this after task 033 has merged. If 033 has not merged when you start, start from 033's branch, and say so in the PR body; rebase after 033 merges. PR #323 (task 025, the radial ring) also changes `core/radial.js`: if #323 has not merged, rebase onto it once it merges, and say so in the PR body.

## Goal

Replace the ring math in `core/orbit.js` and `core/radial.js` with the functions in `core/ring.js` (task 033). Nothing else changes. The page must look and behave the same.

## Files

- `core/orbit.js`
- `core/radial.js`

Do not change: `components/` (React, removed by task 021), `markup/`, `styles/`, `tests/`, `dist/`.

## Exact steps

1. In `core/orbit.js`, check first that the names `angle` and `shortestTurn` are not already used there: run `grep -n "\bangle\b\|shortestTurn" core/orbit.js`. If either is used, pick another import alias and say so in the PR body.
2. In `core/orbit.js`, add this import under the existing imports:
   `import { angle, turn as shortestTurn, ringTransform } from './ring';`
   (The alias is needed: `core/orbit.js` already has a local variable named `turn`.)
3. In `core/orbit.js`, the line that builds `angles` (currently `const angles = Array.from({ length: count }, (_, i) => (lis[i] ? angleOf(lis[i]) : i * (360 / count) + startAngle));`) becomes:
   `const angles = Array.from({ length: count }, (_, i) => (lis[i] ? angleOf(lis[i]) : angle(i / count, startAngle)));`
   Keep `angleOf` as it is. The markup still carries each item's angle in its inline transform (task 012: markup unchanged).
4. In `core/orbit.js`, in `select`, the line `const delta = ((angles[i] - turn) % 360 + 540) % 360 - 180;` becomes:
   `const delta = shortestTurn(turn, angles[i]);`
5. In `core/orbit.js`, in the period animation, the line `const at = (deg) => \`rotate(${deg}deg) translate(var(--orbit-radius)) rotate(${-deg}deg)\`;` becomes:
   `const at = (deg) => ringTransform(deg, 'var(--orbit-radius)');`
6. In `core/radial.js`, add this import under the existing imports:
   `import { angle, ringTransform } from './ring';`
   Check first with `grep -n "\bangle\b" core/radial.js`. The local name `angle` in step 7 is removed, so the import does not clash.
7. In `core/radial.js`, in `paint`, replace the line `const angle = (i * 360) / items.length - 90;` with:
   `const deg = angle(i / items.length, -90);`
8. In `core/radial.js`, in the same function, replace the `item.style.transform` assignment (currently a template string `rotate(${angle}deg) translate(${radius}) rotate(${-angle}deg)` inside `open ? ... : 'none'`) with:
   `item.style.transform = open ? ringTransform(deg, radius) : 'none';`
9. Run `npm test`. Expect exit 0.
10. Run the Orbit Playwright spec, with traces off: `npx playwright test tests/e2e/orbit.spec.mjs --trace off`. Expect all tests to pass. Paste the summary line in the PR body.
11. Do not commit `dist/` (task 031). If `dist/` changes, restore it with `git checkout -- dist`.

## Lines deleted and changed

- `core/orbit.js`: the `delta` arithmetic (1 line changed), the `i * (360 / count) + startAngle` arithmetic (1 line changed), the `at` template string (1 line changed). `angleOf` stays.
- `core/radial.js`: the `angle` arithmetic (1 line changed), the transform template string (1 line changed).
- Net: about 4 lines of arithmetic and string building are replaced by calls. No line is added to either file except the two imports.

## Expected behavior change: none, with one known floating-point note

`angle(i / count, startAngle)` computes `startAngle + (i / count) * 360`. The old code computed `i * (360 / count) + startAngle`. The two can differ in the last binary digit for some counts. That difference is invisible on screen. If a Playwright check fails because of it, stop and report, do not loosen the test.

## Checks

- `npm test` exits 0. Paste the last 3 lines.
- `npx playwright test tests/e2e/orbit.spec.mjs --trace off` passes. Paste the summary line.
- Chrome check (Hub runs it, not Code): the Orbit and radial menu cases on the cases page, on the PR head commit. Pass means no visible or interaction change. The Chrome PASS on the head commit is required before merge (`docs/WORKING.md`, the 2026-11-27 decision).

## Done when

- `core/orbit.js` and `core/radial.js` import from `core/ring.js` and no longer contain the removed arithmetic.
- `npm test` and the Orbit Playwright spec pass.
- The PR changes only the two files above.

## Notes

- Opened on 2026-12-06 as a freeze exception (Marcos). Prefer after 033; rebase if 033 or #323 is not merged.
- The React copies of the same math (`components/visuals/effects.js`, `components/widgets/nav.js`) are not touched here. Task 021 deletes them.
