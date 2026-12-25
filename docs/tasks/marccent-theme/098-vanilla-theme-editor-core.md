# Task 098: the full theme editor and its designs in vanilla JS (editor.js, designs.js, mini-editor.js)
Status: blocked
Repo: marccent-theme
Issue: none yet (under #336 and #221; Code opens none, Hub opens one with this PR if Marcos wants it tracked)
Blocked by: task 099 (layouts, design cards and their DesignSelect: the editor's design half, status open as of 2026-12-14) and task 140 (the narrow panel and the overflow-only pager of PaletteSwatches, which the mini editor's slider uses; PR #952 is its task file). Tasks 074, 075 and 076 are merged. The helper for scope and toasts is core/theme-view.js (the name core/theme-access.js in older notes is wrong).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Why this task exists

Task 018 was split on 2026-12-11. The split left three React files with no task: `components/theme/editor.js` (full theme editor), `components/theme/designs.js` (DesignCards and DesignSelect) and `components/theme/mini-editor.js` (mini theme editor). Marcos decided on 2026-12-06 that the theme editor is ported (Behavior tag: `yes`), and that designs.js is in scope (#456). Task 021 cannot delete React while these files import it.

## Goal

Each of the three files gets a plain-JS setup in `core/`, registered with `define()`, that renders the same markup (`markup/reference.json`) and keeps the same settings and classes (`markup/settings.json`). No behavior change. Do not delete the React files: task 021 does that.

## Steps

1. Read `components/theme/editor.js`, `designs.js` and `mini-editor.js`. List every child component each one renders and every `import` from `react`.
2. For each child that already has a `core/` setup (after 074 to 076 and 099 are merged), use it. Write a setup only for what is missing.
3. Write `core/` setups for the three roots, using the Theme class in `lib/singleton.js` (`theme.scoped(scope, path)`). Do not change its API.
4. Add or update the cases on `markup/cases.json` only if the markup changes (it should not).
5. Run `npm test`. Record the output in the PR body.

## Done when

- No file in `core/` imports `react`, and the three roots render the same markup as `markup/reference.json`.
- PR body says: "Refs #336, #221" and lists the child components covered.
- Chrome/Playwright check: the cases page renders the editor and mini editor with a theme (not spinners).

## Status (moved 2026-12-24)

Status moved from the removed VANILLA-MIGRATION.md (2026-12-24): React is gone from the repo (no file imports react). core/theme-editor.js exists. NOT checked: that its three roots render the same markup as markup/reference.json. Stays blocked until that check is done.
