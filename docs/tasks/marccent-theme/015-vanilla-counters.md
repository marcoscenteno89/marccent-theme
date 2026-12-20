# Task 015: vanilla JS for counters, clocks and toasts
Status: done
Dependency: Prefer after task 014 (PR #489). If 014 is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: #221 (tracking: vanilla JS only, no React in the theme)
Branch base: master
Give to: Code in marccent-theme

## Goal

Each React component in the list gets a plain-JS setup in `core/`, wired with `define()`, so the cases page and the built
bundle work without the React file. The React files stay in place until task 021 deletes them.

## Why blocked

Task 014 (forms) must merge first. Its PR is #489 (docs: task 014 done), which is open and not yet merged. Task 012
(Orbit) is already done (PR #268). The vanilla-only rule is ruled and written: PRODUCT-LINE section 4, rule 11
(2026-11-28, #221).

Notes for Code:
- The clock port is merged (PR #283, merge 5e985dd: `core/clock.js`, `define('clock')`). Do not redo it. PR #460 is open and only adds a date-format case (issue #348); PR #461 is open (ticks aligned to the second, issue #373). Leave both to their PRs.
- Blur: removed by task 155 (the old Blur is deleted; Goo becomes blur in task 156). Nothing to do here.
- Toast (`components/ui/toast.js`): keep its current props (the success prop question, #279, is not decided). Default: do
  not change the props. A change to them is a new task.

## Components in this task

- `components/ui/counter.js`
- `components/ui/count-up.js`
- `components/ui/clock.js`
- `components/ui/blur.js`: removed by task 155.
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

## Notes
- Status detail, moved out of the header (2026-12-09 cleanup): PR #283, merge 5e985dd; toast is core/toasts.js.
