# Task 014: vanilla JS for form controls
Status: done
Repo: marccent-theme
Issue: #310 (part of #221)
Branch base: master
Give to: Code in marccent-theme

## Goal

Plain-JS setups in `core/` for the five form controls: Form, Field, FileDrop, ToggleButton and Rating. Part of #221 (vanilla JS only). PR #278 has Form and StepForm.

## Why blocked

Task 012 (Orbit). The vanilla-only rule is ruled and written: PRODUCT-LINE section 4, rule 11 (2026-11-28, #221). Earlier tasks in this list must merge first: Form controls work from `core/` alone: their state and events in plain JS, in dist..

## Components in this task

- `components/ui/form.js`
- `components/ui/field.js`
- `components/ui/file-drop.js`
- `components/ui/toggle-button.js`
- `components/ui/rating.js`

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

- Every component that has behavior (form, step-form, file-drop, toggle-button) has a plain-JS setup in `core/` and is in `dist/marccent.js`. Field and Rating are native markup/CSS and need none.
- The PR body lists each component and how it was checked.

Components marked `Needs migration: none` in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) are passed over by behavior tasks like this one.

## Start (Hub, 2026-12-01)

Task 012 is merged (f6262fe), so this task starts now from master. It does not depend on task 010 (Orbit), so do NOT stack it on 010. Another Code session may be on 010 at the same time: keep your changes to `core/` and the five form components, and rebase on master before the PR. If `markup/reference.json` conflicts with 010, regenerate it with `npm run markup` after the rebase and say so in the PR body.
