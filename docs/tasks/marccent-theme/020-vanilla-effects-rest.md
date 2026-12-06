# Task 020: vanilla JS for Countdown, Parallax and the rest of effects.js
Status: open
Dependency: Prefer after task 019. If 019 is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: none (part of #221)
Branch base: master
Give to: Code in marccent-theme

## Goal

x

## Why blocked

Task 012 (Orbit). The vanilla-only rule is ruled and written: PRODUCT-LINE section 4, rule 11 (2026-11-28, #221). Earlier tasks in this list must merge first: Countdown, Parallax, Atom and SolarSystem in components/visuals/effects.js work from `core/` alone. Orbit is task 012..

## Components in this task (LEFT ONLY)

- Countdown and Parallax: DONE (PR #300, merge d83576f; core/parallax.js, define('parallax'); countdown.js on master). Do not redo.
- Atom and SolarSystem: NOT in core. PR #359 (merge b48365b) moved them to patterns, and PR #459 is open with a different route. Marcos must decide which route. Do not write either one until he does (ask with a decision card).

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

## State on master (checked 2026-12-04, issue #338)

Read in the code, and `npm test` ends with `ok public components` (all checks in the chain passed). Not checked by eye in Chrome yet.

- Countdown: already in `core/`. `define('goo-digit', …)` in `core/components.js` runs `watchCountdown` for `data-name="countdown"`. Done.
- Parallax: already in `core/`. `define('parallax', …)` runs `core/parallax.js`. Done.
- ParallaxMotion for the scenery: same `core/parallax.js`. The scenery case in `markup/reference.json` has 3 `data-component="parallax"` wrappers, so the core define covers it. Done.
- Atom and SolarSystem: no longer in `effects.js` as components. Moved to patterns (commit b48365b, #270). Nothing left to port here.
- Left in this task: none in code. Still to do: look at the cases at 375, 768 and 1280 px (Countdown, Parallax, Scenery), then set Status to done.

## Scope added (Hub, 2026-12-01)

- Also `ParallaxMotion` for the scenery (`components/visuals/scenery.js` uses it; its code is in `components/visuals/effects.js`). Port it with Parallax, not as a separate task: one `core/` module for both. Task 017 is closed with no code and points here.
- Does not overlap task 019 (canvas, scanner, animations, off-screen pause).
- Starts from master now. Rebase before the PR (`docs/PARALLEL.md`).
