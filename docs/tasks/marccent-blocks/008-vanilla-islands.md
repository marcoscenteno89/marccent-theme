# Task 008: marccent-blocks: the islands and editor previews use the theme's plain-JS core, not React components
Status: blocked
Repo: marccent-blocks
Issue: marccent-blocks#39 (opened with this task; replaces #17)
Branch base: the repo's default branch
Give to: Code in marccent-blocks
Blocked by: theme tasks 131 (Dock and RadialMenu setups), 146 (rating stars), 148, 150, 161, 164 and 021 (open on master as of 2026-12-24). Tasks 005 and 006 and the parallax block removal own three islands (see "Owned elsewhere"). Do not start before the theme work is done (AGENTS.md: core first).
Needs Marcos: none for the plan. One choice is in "Decisions for the PR" below; Code takes the recommended option and says so in the PR body.

## Goal

Marccent Blocks draws its interactive parts with the theme's plain-JS core (`marccent-theme/core/*`, `define()` setups from `core/components.js`) and with server-written markup (PHP, `inc/`), not with React components from the theme. The theme deleted its `components/` folder on master (commit 6d0cb63, PR #1215). So every import of `marccent-theme/components/...` in Blocks points at a file that no longer exists, and Blocks cannot move to any theme tag that has the vanilla core.

React stays in one place only: the block editor. WordPress's block editor (Gutenberg) runs on React itself (`@wordpress/element`), so Blocks cannot remove React from the editor. This task removes React from the front end and from the theme imports.

## Why React was there

The islands were React only because they called React components of the theme. Nothing in an island needs React: each island is a server-rendered element with `data-island` and its props in `data-props` (`inc/islands.php`), and the theme's core already turns the same markup into behavior (`core/enhance.js`, `core/components.js`).

## Rules for this task

- Each island keeps its settings (`npm run test:settings` must pass with no change to `tools/settings-map.json` or `markup/settings.json`).
- A block whose output is static (no state, no timer, no input) gets PHP markup and no island. Do not add JavaScript for it.
- Use the theme's native HTML first (PRODUCT-LINE.md section 4 rule 13): a `<details>`, `<dialog>`, `<time>`, `<progress>`, `<table>` or `<a>` where the browser already does the job.
- No CSS or JS copied from the theme into Blocks. If the theme lacks a setup, stop that island, write its name in the PR body, and open a `ticket` in marccent-theme (labelled `project: marccent-blocks`). Never work around it.
- One goal per PR: this task is one PR (or one PR per group in "Steps" if it gets large, each saying "Refs #39").

## Map: each React island today, and its replacement on master

Read this table as: the Blocks file, the theme React component it imports today (gone on master), and what it becomes. "core" means `marccent-theme/core/<file>`; "define" means the name in `core/components.js`.

| Blocks file | Imports today | Replacement on master | Result |
|---|---|---|---|
| `src/runtime/islands/clock.js` | `Clock` from `ui/clock` | core `clock.js` (`setupClock`) | vanilla island |
| `src/runtime/islands/countdown.js` | `Countdown` from `visuals/effects` | core `countdown.js` (`watchCountdown`) | vanilla island |
| `src/runtime/islands/stopwatch.js` | `Counter` from `ui/counter` | core `counter.js` (`setupStopwatch`, `setupCounter`) | vanilla island |
| `src/runtime/islands/data-table.js` | `DataTable` from `ui/data-table` | core `data-table.js` (`dataTable`) | vanilla island |
| `src/runtime/islands/date.js` | `DateTime` from `ui/date-time` | define `date-time` (core `date-time.js`) | vanilla island; the server writes `<time>` |
| `src/runtime/islands/code.js` and `src/shared/code-field.js` | `Code` from `ui/code` | define `code` (`components.js`, core `code-view.js`, `code-tabs.js`) | vanilla island; the editor field: see Decisions, D1 |
| `src/runtime/islands/compare.js` | `Compare` from `ui/compare` | core `compare.js` (`compare`) | vanilla island |
| `src/runtime/islands/carousel.js` | `Carousel` from `widgets/carousel` | define `carousel` and `slider-pager` (`components.js`) | vanilla island; slides stay server HTML |
| `src/runtime/islands/tabs.js` | `TabBar`, `Tab` from `widgets/nav` | define `tab-bar` (`components.js`) | vanilla island; tabs stay server HTML |
| `src/runtime/islands/step-bar.js` | `StepBar`, `StepBarStep` from `widgets/nav` | core `step-bar.js` | vanilla island |
| `src/runtime/islands/form-tags.js` | `TagInput` from `ui/tag-input` | core `tag-input.js` (`tagInput`) | vanilla island |
| `src/runtime/islands/orbit.js` and `src/shared/orbit.js` | `Orbit`, `OrbitItem`, `OrbitClock`, `SolarSystem` from `visuals/effects` | core `orbit.js` (`setupOrbit`, `setupOrbitItem`) for Orbit only | vanilla island for Orbit. OrbitClock and SolarSystem are not in the theme any more: task 003 moves them to patterns. Do not add a path for them here. |
| `src/runtime/islands/theme-button.js` | `ToggleButton` from `ui/toggle-button`, `lazy`/`Suspense` from `react` | define `toggle-button` (`components.js`) and core `toasts.js` (`setupToast`) | vanilla; the `react` import goes |
| `src/runtime/islands/theme-controls.js` | `ModeToggle`, `GlassToggle` from `theme/toggles`; `PaletteSwatches` from `theme/palette-swatches`; `DesignSelect` from `theme/designs` | core `theme-toggles.js` (`setupModeToggle`, `setupGlassToggle`), core `palette-swatches.js` (`setupPaletteSwatches`), core `design-cards.js` (`setupDesignSelect`) | vanilla island |
| `src/runtime/islands/mini-theme-editor.js` | `MiniThemeEditor` from `theme/mini-editor` | core `theme-editor.js` (`setupMiniThemeEditor`) | vanilla island |
| `src/runtime/islands/theme-editor.js` | `ThemeEditor` from `theme/editor` | none on master yet (core `theme-editor.js` exports only the mini editor) | BLOCKED: theme tasks 098 and 018b to 018d. Do not start this island until they are merged. |
| `src/runtime/islands/radial-menu.js` | `RadialMenu`, `RadialMenuItem` from `widgets/nav` | core `radial.js` exists; the define `radial-menu` is not on master | BLOCKED: theme task 131 |
| `src/runtime/islands/dock.js` | `Dock`, `DockItem` from `widgets/nav` | none on master (`components.js` has no `dock` define) | BLOCKED: theme task 131 |
| `src/runtime/islands/rating-stars.js` | `Stars` from `ui/rating` | none on master | BLOCKED: theme task 146 |
| `src/runtime/islands/hex-grid.js` | `HexGrid`, `HexFlip` from `widgets/layout` | none on master, and none needed: the markup in `markup/reference.json` is static HTML and CSS | no island. PHP writes the markup (see Step 4). Theme task 149 says these need plain-JS setups; see theme issue #1273. |
| `src/runtime/islands/timeline.js` | `Timeline`, `TimelineItem` from `widgets/layout` | same as hex-grid: static markup | no island. PHP writes the markup. |
| `src/runtime/islands/parallax.js` | `Parallax` from `visuals/effects` | core `parallax.js` | owned by the parallax block removal (see "Owned elsewhere") |
| `src/runtime/islands/scenery.js` | `Scenery` from `visuals/scenery` | none (Scenery is gone from the theme) | owned by task 005 |
| `src/runtime/islands/stat-card.js` | `StatCard` from `widgets/layout` | none (the StatCard becomes a pattern) | owned by task 006 |

Runtime (`src/runtime/index.js`, the one React root): every piece it imports from the theme has a plain-JS twin on master:

| Today (React root) | Replacement on master |
|---|---|
| `ThemeProvider` from `lib/context` | none needed: the theme's `core/` reads the page's theme from `<html>` |
| `SiteTheme`, `ScopeThemes` from `components/theme/core` | core `apply.js` (`applySiteTheme`), core `lib/theme-scope.js` (`watchScopes` in `apply.js`) |
| `Goo` from `components/ui/goo` | none: the hover blur filter is added by `core/browser.js` for `.hover-blur`, `.hover-goo` and `[data-hover]` |
| `PauseOffscreen` from `components/pause-offscreen` | core `offscreen.js` (`watchOffscreen`) |
| `CanvasScanner` from `components/visuals/canvas-scanner` | core `canvas-background.js` (`watchCanvases`) |
| `Toast` from `components/ui/toast` | core `toasts.js` (`setupToast`) |
| `enhance` from `core/enhance` | unchanged (already plain JS) |
| `import 'marccent-theme/core/components'` | unchanged |
| `enhanceForms` from `./forms` | unchanged (already plain JS) |
| `createRoot`, `createPortal`, `lazy`, `Suspense` (react, react-dom) | removed. The runtime starts the setups directly, one per island, on its element. |

Editor previews (the block `index.js` files that import theme components): `src/blocks/{button,clock,code,compare,contact,data-table,date,html,icon,price,rating-stars,section,stopwatch,countdown}/index.js`, plus `src/shared/orbit.js`, `src/shared/code-field.js` and `src/shared/island.js` (its `Boundary` class and `islandBlock` preview). Replace the React preview with `ServerSideRender` (already in `devDependencies`: `@wordpress/server-side-render`) pointing at the block's `render.php`. The preview is then the server's markup, which is what the page shows. The imports `marccent-theme/lib/inverse-mode` (in `src/blocks/html/index.js`) become `marccent-theme/core/inverse-mode.js`; `marccent-theme/components/ui/code-tabs` becomes `marccent-theme/core/code-tabs.js`.

## Owned elsewhere (do not change these in this task)

- `scenery` (island, block, `src/blocks/scenery/`): task 005, `docs/tasks/marccent-blocks/005-remove-scenery-block.md`, issue #20.
- `stat-card` (island, block): task 006, `docs/tasks/marccent-blocks/006-rebuild-stat-card-block-on-pattern.md`, issue #21.
- `parallax` (island, block): the parallax block removal, `docs/tasks/marccent-blocks/006-remove-parallax-block.md`, issue #38.
- Orbit's OrbitClock and SolarSystem: task 003, `docs/tasks/marccent-blocks/003-orbit-clock-solar-to-patterns.md`.
- The pin: task 004 (`004-pin-rc28-after-tag.md`) and issue #22 (settings that go red on a pin bump). Step 0 below says which tag to pin.

## Steps (when unblocked)

0. Pin. The theme pin in `package.json` must be a tag that has every core file in the map above. Check each path with `git -C node_modules/marccent-theme ls-tree -r --name-only HEAD core lib` after `npm install`. If a file is missing, stop and report which one; do not write a copy of it. Marcos cuts the tag (RELEASES.md).
1. `git checkout -b claude/blocks-vanilla-islands` from the default branch.
2. Runtime: rewrite `src/runtime/index.js` with no `react` or `react-dom` import. It runs the setups listed in the runtime table on the page: `applySiteTheme`, `watchScopes`, `watchOffscreen`, `watchCanvases` (only where the page has a canvas), `setupToast` (only with the theme button), `enhance`, `enhanceForms`. Keep the URL checks in `cleanProps` (the safe-scheme rule) unchanged.
3. Islands: for each island row marked "vanilla island", rewrite `src/runtime/islands/<name>.js` as a plain module that exports one function `(el, props) => void`. It reads `props` (the same keys as today's component) and calls the core setup on `el`, which already holds the server markup. Do not change `inc/islands.php` names or the `data-island` values.
4. Static parts: for hex-grid and timeline (and for any island row that says "no island"), change the PHP renderer to write the markup from `markup/reference.json` (its `hex-grid`, `hex-flip`, `timeline`, `timeline-item` cases). Their props come from the block's settings, as the React file read them. Add a PHP test in `tools/markup-render.php` only if `npm run test:markup` does not already cover it.
5. Editor previews: replace the React preview in each block listed under "Editor previews" with `ServerSideRender` of its `render.php`. Keep the block's Inspector controls as they are. Remove the `marccent-theme/components/...` import from each.
6. `src/shared/code-field.js`: see Decision D1.
7. Remove the React-only code the steps above leave behind: `Boundary` and `islandBlock`'s React preview in `src/shared/island.js` (keep the settings and `Field` functions, which are WordPress components). Do not remove `@wordpress/element` usage the editor needs.
8. Checks, paste the output of each into the PR body:
   - `grep -rn "from 'react\|from \"react\|react-dom\|marccent-theme/components\|marccent-theme/react\|marccent-theme/lib/context" src tools webpack.config.js` must print nothing.
   - `npm run test:settings`, `npm run test:markup`, `npm run test:blocks`, `npm test`.
   - `npm run build` (the build must still emit `build/runtime/index.js`).
9. Open the PR. Body starts with the attribution lines from the session context. It says "Refs #39" and lists each file changed. Do not say "Closes" unless every row of the map is done.

## Decisions for the PR (Code takes the recommended option and says so)

- D1, the code field in the editor (`src/shared/code-field.js`, the Code block's editor field). Options: (a) recommended: a plain `<textarea>` with the WordPress `TextareaControl`, same value, same save; the editor preview shows the server output. Pro: no theme code, no React. Con: no syntax colors in the field. (b) keep the current CodeMirror in the block's chunk, without the theme's React. Pro: keeps the colors. Con: a second editor library in Blocks.
- D2, if a core setup is missing for an island that is not blocked above: stop that island, name it in the PR body, and open a ticket in marccent-theme (`project: marccent-blocks`, `ticket`). Do not guess.

## Checks

- The grep in Step 8 prints nothing.
- Every island in the map is either a vanilla island with a core setup, static PHP markup, or listed as owned or blocked. Nothing is left unlisted.
- Browser checks on a page with each island (wp.localhost front end) go to Chrome as a separate task file in `docs/tasks/chrome/`. Code does not claim them.

## Done when

- The map has no row left as "vanilla island" that still imports React; every row's status is done or named as blocked.
- The grep is empty; the four npm checks pass; the output is in the PR body.
- The PR body lists every file changed, and the blocked rows and their tickets.
