# Task 019: vanilla JS for the canvas and off-screen visuals
Status: in progress
Dependency: Prefer after task 018 (PR #490). If 018 is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: marccent-theme#337
Branch base: master
Give to: Code in marccent-theme

## Goal

Plain-JS setups in `core/` for Canvas, CanvasScanner, Animations (AnimPlayer; Graph was dropped 2026-12-10, task 064) and PauseOffscreen. Part of #221.

## Why blocked

Task 012 (Orbit). The vanilla-only rule is ruled and written: PRODUCT-LINE section 4, rule 11 (2026-11-28, #221). Earlier tasks in this list must merge first: Canvas scanner and animations, and the off-screen pause, work from `core/` alone (core/offscreen.js and core/canvas-background.js exist: check)..

## Components in this task

- `components/visuals/canvas.js`
- `components/visuals/canvas-scanner.js`
- `components/visuals/animations.js`
- `components/pause-offscreen.js`

## Steps (for each component, one PR per component or per small group)

1. For each component, check whether `core/` already wires it (a `define()` in `core/components.js` or a core module
   that does the same job). If so, say so in the PR and skip it.
2. Otherwise write its behavior as a plain-JS setup in `core/`, against the same markup the React component renders
   (`markup/reference.json`). Keep its settings and classes (`markup/settings.json`) unchanged.
3. Register it with `define()`. Remove nothing from `components/` in this task (task 021 does that).
4. Run `npm run markup`, `npm run build`, `npm test`. Paste the output.
5. Check each case at 375, 768 and 1280 px on the cases page. Note what you saw.

## Checks

- `npm test` passes.
- `npm run cases`: each listed component's case works.
- The PR names each component done and any left (with the reason).

## Done when

- Every component in the list has a plain-JS setup in `core/` and is in `dist/marccent.js`.
- The PR body lists each component and how it was checked.

## Added 2026-12-08 (Marcos, decision on #565, recommendation taken)

Canvas and graph move to this task from task 035. For each of them, this task adds: a case in `markup/cases.json` and `markup/reference.json` (as the `scenery` case shows), the render entry in `scripts/markup.mjs`, a Playwright spec copied from `tests/e2e/scenery.spec.mjs`, and the removal of their entries from `markup/coverage-gaps.json`. Scenery-paths has no render function and is not part of this task.
