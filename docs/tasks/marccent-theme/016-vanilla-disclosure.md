# Task 016: vanilla JS for disclosure and nav
Status: open
Dependency: Prefer after task 015. If 015 is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: #753 (part of #221)
Blocked by: none
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Give nav a plain-JS setup in `core/`, where core does not already have one, so it works without React. Accordion is not part of this task: it stays native `<details>` (Marcos, 2026-12-06). Its React file was deleted in PR #990 (no JS twin). Slider pager is not written here: it is in PR #321 (task 026).

## Why blocked

Task 012 (Orbit). The vanilla-only rule is ruled and written: PRODUCT-LINE section 4, rule 11 (2026-11-28, #221). Earlier tasks in this list must merge first: Expand button, nav and slider pager work from `core/` alone (menu and sidebar already have core twins: check nav.js against them)..

## Components in this task (LEFT ONLY; the rest is done)

- `components/widgets/nav.js`: not yet checked against core/menu.js, sidebar.js, tab-bar.js, step-bar.js and drawer.js. Check each part; write a setup only for what is missing.
- `components/widgets/slider-pager.js`: skip until PR #321 (task 026) merges. Do not write a second setup for it. After #321 merges, rebase and confirm it is in `core/`; write nothing more for it.

Done and not to be redone: expand-button (task 024, PR #297; define in core/components.js), accordion (native details, skipped by Marcos 2026-12-06; `components/ui/accordion.js` deleted in PR #990).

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

Record (2026-12-10, Hub): PR #286 (merged as 866e1c8) covers only StepBar: core/step-bar.js and the define('step-bar') in core/components.js. The agent that reported #286 as covering this task was wrong about the whole task. Still open: Dock and DockItem in components/widgets/nav.js have no core setup on master (grep for data-component="dock" finds only the React file and markup/settings.json). The next Code step is to check whether Dock needs any JS (it is markup with links and an optional onClick), and to say so in the PR: write a setup only if behaviour is missing. TabBar, RadialMenu and StepBar are already in core.

Record (issue #753, Code, 2026-12-10): Dock and DockItem need no core setup, so none is written. Checked on master (82b5de6): Dock's markup is a `nav` with a `ul` of `li` items, each an `a` (or `button` when there is no href) with the `dock-item` class. Its swelling is CSS only (`styles/components/dock.css`, imported by `styles/components.css`, present in `dist/marccent.css`). Each item's tooltip is a `[data-component="tooltip"]` box with `aria-describedby` on its trigger, which the core `define('tooltip')` in `core/components.js` already wires. A DockItem's `onClick` is an author handler, not a behavior the theme owns. So the Dock list is done by existing CSS and the core tooltip. Still open in this task: nothing for nav beyond this; slider pager is in task 026.
