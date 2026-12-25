# Task 030: vanilla JS for the leftover components with Needs migration: yes
Status: in progress
Repo: marccent-theme
Issue: #607 (part of #221)
Branch base: master
Give to: Code in marccent-theme

## Goal

Five React components still have JavaScript and no vanilla twin in `core/`, and no other task writes one. Write the twins. Each
one is listed as `Needs migration: yes` in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) ("Behavior tag"), with the reason.

## Why blocked

Dependency (Marcos, 2026-12-06): prefer after task 020; if 020 is not merged yet, rebase onto master when it is. Start from master now.

This is the last task in the vanilla order before 021 (delete React).

## Components in this task

- `components/ui/gauge.js`: computes the value (clamp, toFixed). Built in task 002.
- `components/ui/radar.js`: computes values (toFixed rounding). Built in task 002.
- `components/ui/code-tabs.js`: onChange handlers.
- `components/ui/date-time.js`: formats dates (Intl, Date).
- `components/ui/pagination.js`: onClick sets the page.

Not in this task: `components/ui/calendar.js` (PR #469, issue #434), `components/widgets/layout.js` (task 029), `components/ui/data-table.js` (task 027), `components/ui/tag-input.js` (task 028), `components/ui/price.js` (task 017), `components/ui/toast.js` (task 015), and the theme editor files (task 018).

## Steps (one PR per component or per small group)

1. For each component, check whether `core/` already wires it: a `define()` in `core/components.js`, or a file `core/<name>.js`. Run
   `grep -rhoE "define\(['\"][a-z0-9-]+['\"]" core` and `ls core/`. If it is already wired, say so in the PR, and do not write a twin.
2. Otherwise write its behavior as a plain-JS setup in `core/`, against the same markup the React component renders
   (`markup/reference.json`). Keep its settings and classes (`markup/settings.json`) unchanged.
3. Register it with `define()`. Remove nothing from `components/` in this task (task 021 does that).
4. Run `npm run markup`, `npm run build`, `npm test`. Paste the output into the PR body.
5. Check each case at 375, 768 and 1280 px on the cases page (`npm run cases`). Note what you saw.

## Checks

- `npm test` passes.
- `npm run cases`: each component's case works.
- The PR names each component done, and any left with the reason.

## Done when

- Every component in the list above has a plain-JS setup in `core/` (or is shown already wired), and is in `dist/marccent.js`.
- The PR body lists each component and how it was checked.

## Notes

- Ring math: for the radar and the gauge, use `core/ring.js` (task 033): `polar` for the radar's points, `fraction` for the value clamps, `angle` for the radar's axes (`angle(i / n, -90)`). Prefer doing this after task 033 has merged; if you start before, rebase onto it once it merges, and say so in the PR body. Do not write your own polar or clamp math.
- Do not write a twin for a component marked `Needs migration: none` in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24).
- Check the open PRs before you start (PR #469 touches calendar). If one of your files has an open PR, say so in your PR and stop there.
