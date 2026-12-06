# Task 030: vanilla JS for the leftover components with Needs migration: yes
Status: blocked
Repo: marccent-theme
Issue: none (part of #221)
Branch base: master
Give to: Code in marccent-theme

## Goal

Nine React components still have JavaScript and no vanilla twin in `core/`, and no other task writes one. Write the twins. Each
one is listed as `Needs migration: yes` in `docs/VANILLA-MIGRATION.md` ("Behavior tag"), with the reason.

## Why blocked

Task 020 (vanilla JS for the rest of effects) and the tasks before it must merge first. This is the last task in the vanilla
order before 021 (delete React). Hub changes this to `Status: open` when 020 merges.

## Components in this task

- `components/ui/calendar.js`: state. Built in task 002 (done), no vanilla twin yet. Reason in the table: state.
- `components/ui/gauge.js`: computes the value (clamp, toFixed). Built in task 002.
- `components/ui/radar.js`: computes values (toFixed rounding). Built in task 002.
- `components/ui/code-tabs.js`: onChange handlers.
- `components/ui/contact.js`: formats the tel or mailto value (replace).
- `components/ui/date-time.js`: formats dates (Intl, Date).
- `components/ui/pagination.js`: onClick sets the page.
- `components/visuals/graph.js`: formats day labels (Date).
- `components/widgets/layout.js`: state (hex flip). Issue #201 (no case, no test file) is also open for it.

Not in this task: `components/ui/price.js` (task 017), `components/ui/toast.js` (task 015), and the theme editor files (task 018).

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

- Do not write a twin for a component marked `Needs migration: none` in `docs/VANILLA-MIGRATION.md`.
- Task 022 and issue #201 may also touch `layout.js`. Check the open PRs before you start; if one is open, say so in your PR and stop there.
