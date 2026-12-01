# Task 015: vanilla JS for counters, clocks and toasts
Status: in progress (PR #283)
Repo: marccent-theme
Issue: marccent-theme#335
Branch base: master
Give to: Code in marccent-theme

## Goal

Plain-JS setups in `core/` for Counter, Clock, Blur and Toast (and CountUp, which has a core twin already). Part of #221. PR #283 has Clock, Counter, Stopwatch and Blur.

## Why blocked

Task 012 (Orbit). The vanilla-only rule is ruled and written: PRODUCT-LINE section 4, rule 11 (2026-11-28, #221). Earlier tasks in this list must merge first: Counters, the clock, blur and toast work from `core/` alone..

## Components in this task

- `components/ui/counter.js`
- `components/ui/count-up.js`
- `components/ui/clock.js`
- `components/ui/blur.js`
- `components/ui/toast.js`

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
