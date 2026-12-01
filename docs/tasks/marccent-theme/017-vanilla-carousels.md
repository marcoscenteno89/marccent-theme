# Task 017: vanilla JS for carousel, card fan and scenery
Status: open
Repo: marccent-theme
Issue: none (part of #221)
Branch base: master
Give to: Code in marccent-theme

## Goal

x

## Why blocked

Task 012 (Orbit). The vanilla-only rule is ruled and written: PRODUCT-LINE section 4, rule 11 (2026-11-28, #221). Earlier tasks in this list must merge first: Carousel, card fan, scenery and the price and typeset parts work from `core/` alone (typeset has a core define: check)..

## Components in this task

- `components/widgets/carousel.js`
- `components/widgets/card-fan.js`
- `components/visuals/scenery.js`
- `components/ui/price.js`
- `components/ui/typeset.js`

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

## Parallel start (Hub, 2026-12-01)

This task may start now from master, in its own worktree (docs/PARALLEL.md). It does not need 014 or 015 merged. It touches `core/components.js` and the generated files (`dist/marccent.js`, `markup/reference.json`): rebase on master before the PR, then run `npm run build` and `npm run markup` again, and commit the regenerated files. Never resolve those generated files by hand.
