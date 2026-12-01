# Vanilla JS migration: order and inventory

Set by Marcos on 2026-12-01: the theme is vanilla JS only (PRODUCT-LINE section 4, rule 11), so the React components are moved to vanilla JS first. Testing a React component is testing the wrong language, so new test work on those components waits until its vanilla twin exists.

This file was regenerated from the task headers on master (commit of this PR). The table below is the header of each task file. A task with an open PR is marked `in progress` in its header, and the PR is named here.

## Order

Code takes the lowest-numbered task with `Status: open`. Tasks in order (the number is the step in the plan, not the task number):

| Task | Header status (master) | Issue | Open PR | Title | Plan step |
|---|---|---|---|---|---|
| 009 | in progress (PR #328, refs #198) | marccent-theme#198 | #328 | a script that finds duplicate CSS, inline styles and classes that duplicate a utility, in component source and in rendered markup |  |
| 010 | done (PR #295, merge 9058884; refs #195) | #195 (decided: "fix all existing violations", from task 009) |  | Orbit's static inline styles to classes (#195) | merged (#295) |
| 012 | done (PR #268, merge f6262fe; refs #192, #194) | #194 (Orbit and OrbitClock not in dist: Fixes #194); refs #192 (center slot: its design is parked, not in this task) |  | Orbit's behavior in plain JS, in core and dist, to today's markup | merged (#268) |
| 014 | in progress (PR #278) | marccent-theme#334 | #278 | vanilla JS for form controls | 1 |
| 015 | in progress (PR #283) | marccent-theme#335 | #283 | vanilla JS for counters, clocks and toasts | 2 |
| 016 | done (PR #286, merge 4c064ec; follow-ups in tasks 024 and 025) | none (part of #221) |  | vanilla JS for disclosure and nav | merged (#286) |
| 017 | done (no code needed, Hub 2026-12-01) | none (part of #221) |  | vanilla JS for carousel, card fan and scenery | no code needed |
| 018 | in progress (PR #306) | marccent-theme#336 | #306 | vanilla JS for the theme editors | 3 |
| 019 | in progress (PR #301, #303; audit PR #305) | marccent-theme#337 | #301, #303, audit #305 | vanilla JS for the canvas and off-screen visuals | 4 |
| 020 | open | marccent-theme#338 |  | vanilla JS for Countdown, Parallax and the rest of effects.js | 5 (4 of 5 items merged, #300) |
| 021 | blocked | #221 (tracking: vanilla JS only, no React in the theme) |  | remove React from the theme (react/, ./react, components/ React files) | 10 (blocked on 027 to 030 and the OrbitClock carve-out) |
| 022 | blocked | marccent-theme#339 |  | APG keyboard tests for radialMenu and tagInput | 11 |
| 023 | done (PR #257, merge fb9eceb; Issue #241) | #241 |  | move the site template into marccent-theme docs, for every adapter |  |
| 024 | in progress (PR #297) | #288 (opened with this task) | #297 | vanilla JS for the Expand button (narrow-screen swap) | after 016 |
| 025 | blocked | #289 (opened with this task) | #323 (header fix pending) | vanilla JS for the Radial menu ring (positions from inline styles) | after 016 (merged #296) |
| 027 | blocked | marccent-theme#262 (also #263 for data-table and #264 for tag-input) |  | plain-JS setup for Compare, DataTable and TagInput | 6 |
| 028 | blocked | marccent-theme#261 |  | plain-JS Calendar in core | 7 |
| 029 | blocked | marccent-theme#265 (also #201: layout has no case and no test file) |  | layout widgets without React state (HexGrid, HexFlip, Timeline, StatCard) | 8 |
| 030 | blocked | marccent-theme#266 |  | delete the React wrappers in lib/ | 9 |

The old table here listed 012 as open, 010 and 016 as blocked, and 017 as blocked. The headers said otherwise on the merged tasks. Those headers are fixed in this PR: 010 and 016 are done (merged), 017 is done. 020 is partly merged (#300): its header says open, and its Notes say what is left.

Hub changes a task to `open` when the task before it merges. Tasks 003, 007, 008 and 009 are queued behind the migration (Marcos, 2026-12-01); 009 has an open PR (#328).

## Components still on React

Scan: every file under `components/` and `lib/` that imports `react` (`grep -rl "from 'react'" components lib`, run on master on 2026-12-01). That is 46 files. Column "Task" is the task that writes the vanilla twin. "Core twin" means `core/` already has a plain-JS setup for it; the React file is still deleted by task 021.

| React file | Task | Issue | Note |
|---|---|---|---|
| components/visuals/effects.js (Orbit) | 012 | #194 | done (#268); Orbit's sync and OrbitClock are not ported (#270) |
| components/visuals/effects.js (OrbitClock) | none | #270 | stays React until Marcos finishes the Orbit-with-children work (decided 2026-12-01) |
| components/ui/form.js, field.js, file-drop.js, toggle-button.js, rating.js | 014 | #278 (form) | file-drop and toggle-button have a core twin. Rating is assigned here by Hub; check it. |
| components/ui/counter.js, count-up.js, clock.js, blur.js, toast.js | 015 | #283 | count-up has a core twin |
| components/ui/accordion.js, expand-button.js | 016 (done) and 024 | #286, #297 | 016 merged; the narrow swap is 024 |
| components/widgets/nav.js, slider-pager.js | 016 (done); radial ring 025 | #296 | 025 merged |
| components/widgets/carousel.js, card-fan.js | 017 (done) |  | carousel has a core twin |
| components/visuals/scenery.js, ui/price.js, ui/typeset.js | 017 (done) |  | typeset has a core twin; scenery parallax is a question (todo) |
| components/theme/core.js, hoc.js, palette-cards.js, palette-swatches.js, toggles.js | 018 | #336 | core.js and palette-cards.js import no React file directly; they render inside the theme's editors |
| components/visuals/canvas.js, canvas-scanner.js, animations.js | 019 | #337 | core/canvas-background.js exists: check |
| components/pause-offscreen.js | 019 | #337 | core/offscreen.js exists: check |
| components/visuals/effects.js (Countdown, Parallax, Atom, SolarSystem) | 020 (merged #300) | #338 | check the header of 020 for what is left |
| components/ui/code.js, consent.js, modal.js, popover.js | 021 | #227 closes with 021 | core twin exists (define). Check and delete. |
| components/widgets/divider.js, map.js, sidebar.js | 021 |  | core twin exists. Check and delete. |
| components/ui/calendar.js | 028 | #261 | dayjs is already in core/ (core/toasts.js) |
| components/ui/compare.js, data-table.js, tag-input.js | 027 | #262, #263, #264 | core modules exist; only the define() is missing |
| components/widgets/layout.js | 029 | #265, #201 | HexFlip and Timeline state move to CSS |
| lib/store.js, context.js, close-menus.js, scrolled.js, in-view.js, media.js, link.js, inverse-mode.js | 030 | #266 | shared helpers; delete with their last user. lib/link.js depends on the link decision (todo). lib/store.js and lib/in-view.js are used by OrbitClock. |

## Files that use JSX without importing React (not in the scan above)

The scan above misses these. They are written with JSX and rendered by React (the JSX runtime and `scripts/markup.mjs`), but they never import `react`, so the grep in task 021 does not find them. There are 32 of them on master (checked 2026-12-01 with `grep -rlE '<[A-Za-z][A-Za-z0-9]*[ />]' components lib` minus the files that import `react`):

- `components/theme/core.js`
- `components/theme/designs.js`
- `components/theme/editor.js`
- `components/theme/mini-editor.js`
- `components/theme/palette-cards.js`
- `components/ui/alert.js`
- `components/ui/board.js`
- `components/ui/button.js`
- `components/ui/code-tabs.js`
- `components/ui/contact.js`
- `components/ui/date-time.js`
- `components/ui/gauge.js`
- `components/ui/goo.js`
- `components/ui/icon.js`
- `components/ui/loading.js`
- `components/ui/menu.js`
- `components/ui/pagination.js`
- `components/ui/radar.js`
- `components/ui/trace.js`
- `components/visuals/canvas.js`
- `components/visuals/graph.js`
- `components/widgets/card-button.js`
- `components/widgets/marquee.js`
- `components/widgets/section.js`
- `lib/css-color.js`
- `lib/defaults.js`
- `lib/design.js`
- `lib/dialog-focus.js`
- `lib/divider-shapes.js`
- `lib/fonts.js`
- `lib/singleton.js`
- `lib/theme-scope.js`

What to do with them is question 1 in `docs/todo/review-for-marcos.md`. It is not decided. No task writes them yet.

## How the markup is generated (why 021 is not just a deletion)

`scripts/markup.mjs` imports `react` and `react-dom/server` and calls `renderToStaticMarkup` on each component to write `markup/reference.json`. `npm test` runs it with `--check`. Deleting the React files therefore breaks `npm run markup` and `npm test`, unless the generator changes first. Decision: question 1 in `docs/todo/review-for-marcos.md`.

## Tasks that will be redone

- **006 harness specs** run against the rendered DOM. Markup stays the same, so the specs stay, unless a component's behavior is rewritten (e.g. modal and drawer focus, #227).
- **022 tagInput keyboard test** is written against the React markup. Once tag-input has a vanilla twin (task 027), re-check it.
- **#227** (modal and drawer focus) is fixed in the React code today. The vanilla modal (`core/`, define 'modal') replaces it, so #227 closes with task 021, not before.
- **Any test added now** for a React component is redone when the component moves. Write those tests after the vanilla twin exists.

Give to: Code in marccent-theme (tasks in the order above). Marcos: the decisions in `docs/todo/review-for-marcos.md`.
