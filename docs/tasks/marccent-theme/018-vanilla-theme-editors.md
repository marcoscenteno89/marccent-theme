# Task 018: the theme editors in vanilla JS (core/), all their child components

> **Split (Hub, 2026-12-11).** This task is no longer taken by Code. Its work is now in tasks 074 (palette cards, #445), 075 (palette swatches, #452) and 076 (theme toggles, #779). Layouts (#455), design cards (#456) and the manual check (#457) still need their own task files. This file stays as the record of the table and steps. `Status: blocked` until that split is merged; the reason for blocked is the split itself.

Status note (2026-12-07): split into smaller issues (approved by Marcos on #313); subtasks 018b to 018d start now from master, in parallel with PR #306, and rebase on #306 once it merges (decision on #448). designs.js (DesignCards and DesignSelect) is in scope (decision on #456).
Status: record (split into tasks 074, 075, 076; see the split note above)
Blocked by: #758 (task 016, nav setup, open and unstable). Task 065 is met: #472 was closed as superseded by #729, and core/theme-view.js is on master.
Needs Marcos: none
Dependency: Prefer after tasks 014 (PR #489) and 016. If either is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: #313 (task issue), under #336 and #221 (subtasks #446, #447, #449, #451, #453, #454, #455, #456, #457)
Branch base: master
Give to: Code in marccent-theme

## Goal

Every theme editor on the site works with no React: the full theme editor, the mini theme editor and every child
component they render. Each React component in the list below gets a plain-JS setup in `core/`, registered with
`define()`, that renders the same markup as today (`markup/reference.json`) and keeps the same settings and classes
(`markup/settings.json`). No behavior changes. This task does not delete any React file: task 021 does that.

The shared logic is the Theme class in `lib/singleton.js` (scoped with `theme.scoped(scope, path)`). Use it as it is.
Do not change its API in this task.

## Blocked until

1. Tasks 014 and 016 are merged. The editors use these React pieces that are not vanilla yet (imports checked on master, 2026-12-06):
   - `components/ui/form.js`, `field.js`, `toggle-button.js` (task 014): used by `palette-cards.js` (the Add palette form) and `designs.js` (ToggleButton).
   - `components/ui/expand-button.js`, `components/widgets/slider-pager.js` (task 016): used by `designs.js` and `palette-swatches.js`.
   - `components/widgets/carousel.js`: used by `palette-cards.js` and `designs.js`. Its vanilla twin already exists (`define('carousel')` in `core/components.js`, task 017 done with no code needed), so this task only switches those two files to the twin. Carousel also imports `swiper/react`.
   - `components/ui/modal.js` (task 021 has the core twin `define('modal')`; check it covers the Add palette dialog).
   - `lib/media.js` (task 021 list): used by `palette-swatches.js` and `expand-button.js`.
2. The Swiper decision is made. `palette-swatches.js` (SwatchSlider) and `carousel.js` use `swiper/react`. Marcos has not
   decided this yet (project memory, 2026-12-02). If Marcos decides to drop Swiper, the slider in this task changes with it: stop and ask him first.

Hub sets `Status: open` when tasks 014 and 016 merge and the Swiper decision is written down. Do not start before that.

## Files (React today, vanilla in core/ after this task)

| React file | What it renders | Vanilla file to write |
|---|---|---|
| `components/theme/editor.js` | `ThemeEditor({scope})`: a 6-column collage: intro tile (2x2), palette cards (4x2), design cards (4x2), Mode, Glass, Start over tiles | `core/theme-editor.js` |
| `components/theme/mini-editor.js` | `MiniThemeEditor({scope})`: one row: design select, mode, glass, palette squares (slider), reset | `core/mini-theme-editor.js` |
| `components/theme/toggles.js` | `RainbowToggle`, `ModeToggle`, `GlassToggle`, `ThemeReset` | `core/theme-toggles.js` |
| `components/theme/palette-cards.js` | `PaletteCards({scope})`: carousel of palette cards and an "Add palette" tile that opens a modal form (two color fields) | `core/palette-cards.js` |
| `components/theme/palette-swatches.js` | `PaletteSwatches({scope, slider?, bare?})`: one square per palette; slider variant with pager; under 400px a panel button | `core/palette-swatches.js` |
| `components/theme/designs.js` | `DesignSelect({scope})` (expand button + select) and `DesignCards({scope})` (carousel of design-style cards with a Use button) | `core/design-cards.js` |
| `components/theme/hoc.js` | `withTheme` (the scope's theme, update, reset, notify). Not a component: it becomes a shared helper. `withCanvas` in this file is task 019, not this task. | `core/theme-access.js` (see task 018a, #449) |
| `components/theme/core.js` | `SiteTheme`, `ScopeThemes`, `Body`. Already plain functions: `applySiteTheme` and `watchScopes` (`core/apply.js`), `watchPointer` (`core/pointer.js`). | Step 1 only: confirm `core/` wires them and say so in the PR. Write nothing new. |

Read each React file before writing its twin. The comments at the top of each file state the intent.

## Exact steps

1. Read `core/components.js` (the `define()` pattern), `core/apply.js`, `core/pointer.js`, and the merged vanilla tasks 014 and 015 for the pattern. Confirm `core/` covers `core.js`. Write that in the PR body.
2. For each row of the table, one PR per small group (the sub-issues say which group). Order: toggles, then theme-access helper, then palette swatches, then palette cards, then design cards, then the two editor layouts (`theme-editor`, `mini-theme-editor`) last, because they call the rest.
3. Toggles (`theme-toggles.js`):
   - `data-name="rainbow"`, `"mode"`, `"glass"`, `"theme-reset"`. Keep the icons (`wand-magic`, `moon`/`sun`, `glass-water`/`glass-water-droplet`, `rotate-left`) and labels.
   - Mode: `isDark` read from the scope (`theme.value('isDark')`); flips with `update({ isDark })`. Text "Dark", active label "Light".
   - Glass: `disabled` when `--theme-glass` is `1` on the scope's element (or `<html>` when no element). Read it in a `requestAnimationFrame` after the design style changes, and cancel the frame on teardown. Keep the GLASS inline style object exactly (copy its values from `components/theme/toggles.js` lines 22-31).
   - Reset: title "Put the whole site back to the default theme" for the site, "Put this section back to the site theme" otherwise. Click calls `reset()`, which shows the toast.
4. Theme access (`core/theme-access.js`): one helper that gives the scope's view (`theme.scoped(scope, path)`), `update(obj)` (toast "Theme updated" or "Section updated"), `reset()` (toast "Theme reset to the defaults" or "Section reset to the site theme", type success), and `notify`. Its toasts go through the site's toast module (`core/toasts.js`). Use the same messages as `components/theme/hoc.js`.
5. Palette swatches (`core/palette-swatches.js`): one `<button data-component="button" data-name="{id}">` per palette, `aria-pressed` on the one in use, `aria-label` "Use palette {id}: {primary} and {secondary}", background gradient (primary top, secondary bottom), the ring on the one in use. Plain group: `data-component="palette-swatches"`, `role="group"`, `aria-label="Theme colors"`. The slider variant: the same squares in a horizontally scrolling row with the pager (task 016 `slider-pager`). The slider moves to the palette in use when it is out of view. Under 400px (`matchMedia('(width < 400px)')`) the slider variant is a toggle button that opens the squares in a panel.
6. Palette cards (`core/palette-cards.js`): `data-component="palette-cards"`, heading "Palette: {current id}", carousel labelled "Palettes" with first an "Add palette" button (`data-name="add"`, icon `circle-plus`), then one card per palette (`data-component="palette-card"`): gradient band, two color lines (dot + hex), a "use" ToggleButton (`fill-drip`, class `success`, `open` when active) and a delete Button (`trash-can`, class `outline-danger`). Delete of the palette in use shows the danger toast "The palette in use can't be deleted" and does nothing. Delete stops the click from reaching the card. Add opens the modal "Add New Theme" with a form (`submitLabel` "Create Theme", icon `circle-plus`) with two color fields "Primary color" and "Secondary color", defaults from the current palette, required, and the note "Pick the same color twice for a single-color theme." On submit: close the modal, `theme.add({primary, secondary})`, toast "Palette created" (success). Delete: `theme.remove(id)`, toast "Palette deleted" (success).
7. Design cards (`core/design-cards.js`): `data-component="design-cards"`, heading "Design style: {title}", carousel labelled "Design styles" with one card per style plus "Plain" (`id: 'none'`, description "No design style: the theme on its own."). Each card: `data-component="design-card"`, `data-design="{id}"`, an `<article data-theme="dark|light">` (from `isDark`), its heading, two-line clamped description (full text in `title`), and a Use ToggleButton (`swatchbook`, active `check`, label "Use" / "In use", class `success w-100` or `primary w-100`). Design select: `data-name="design-style"`, ExpandButton with icon `swatchbook`, label "Design Style", containing `<select aria-label="Design Style">` with the same options.
8. Layouts (`core/theme-editor.js`, `core/mini-theme-editor.js`): reproduce the grid styles in the React files exactly (`--cols`, `--min`, `gridAutoRows`, `gridAutoFlow`, `span-*`, `gridRow`). The site editor is the one in the footer; `scope` "site" or an element id. The mini editor's `mark` ring (`inset 0 0 0 3px var(--primary)`) on pointer enter and leave, only for a scoped (non-site) editor.
9. Register every new setup with `define()` in `core/components.js` under the names in the markup: `theme-editor`, `mini-theme-editor`, `palette-cards`, `palette-swatches`, `design-cards`, and the toggle names that the markup uses. Check the names against `markup/reference.json` and `markup/settings.json`. If the markup has no name for one, stop and say so in the PR. Do not invent one.
10. Do not remove anything under `components/`. Do not change `lib/singleton.js`.
11. Run `npm run markup`, `npm run build`, `npm test`. Paste the last lines of each. Do not hand-edit `dist/`, `markup/reference.json` or `markup/settings.json`; the scripts write them.

## Checks

- `npm test` passes (markup, conformance, typeset, patterns, public coverage).
- `npm run build`, then `git diff --exit-code -- dist` is empty after a second build.
- Cases: every component above has its case on the cases page (`npm run cases`) and each case works at 375, 768 and 1280 px, light and dark (docs/TESTING.md, tier 1). Playwright and axe (serious and critical) pass for each case. Unit tests for `core/theme-access.js` pass.
- The PR body lists each component: done, skipped (with the reason), or left (with the reason).

## Done when

- Each React file in the table has a plain-JS setup in `core/` and that setup is in `dist/marccent.js`.
- The PR body lists each component and how it was checked, and says `Refs #313, #336, #221`.
- The React files still exist (task 021 deletes them). The PR says so.

## What not to touch

- `components/theme/hoc.js` `withCanvas` and `withThemeRead` (task 019).
- `components/ui/*` and `components/widgets/*` (tasks 014, 016 and the carousel twin from 017).
- `lib/singleton.js`, `core/apply.js`, `core/pointer.js` (only read them).
- Visual design, colors, spacing and copy. Only what the React code does today.

## Notes

- Issues #446 (018c, swatches) and #447 (018d, toggles) overlap #453 (swatches) and #451 (toggles). Marcos decides which set stays. Until he does, the PR names the issue it closes.
- Task 018 was written before its sub-issues. Its earlier "Parallel start" note (Hub, 2026-12-01) said this task does not need 014 or 015. That was wrong: the imports above need 014, 016 and 017. The order in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) (blocked until 016, with 017 done) is the one that holds.
- Code reports in its PR body: this task's path, `Give to: Hub`, and each check with its output.
- withTheme is removed with these components, not before (Marcos, 2026-12-06). The palette cards, palette swatches and toggles cases on the markup reference show a loading spinner until this task merges (issue #366, closed as superseded by this task). Those cases need PR #306 merged first, because the cases are defined there; this task checks them only after #306 is on master.
