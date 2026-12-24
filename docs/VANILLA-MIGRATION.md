# Vanilla JS migration: order and inventory

Set by Marcos on 2026-12-01: the theme is vanilla JS only (PRODUCT-LINE section 4, rule 11), so the React components are moved to vanilla JS first. Testing a React component is testing the wrong language, so new test work on those components waits until its vanilla twin exists.

This file was regenerated from the task headers on master (commit of this PR). The table below is the header of each task file. A task with an open PR is marked `in progress` in its header, and the PR is named here.

## Orbit and SolarSystem: released to the queue

Marcos claimed Orbit and SolarSystem on 2026-12-01 (#192, #270, #341). He released Orbit on 2026-12-14 (decision card "Decision card on Orbit"; task 127 and task 138 say so in their headers). On 2026-12-24 he tapped "Released, queue owns Orbit" on a card: the agent queue owns Orbit now. The queue merged #1154; #1157 and #1172 are open. Orbit tasks and PRs go through the queue like any other task. Hub does not change the queue loop.

## Order

Code takes the lowest-numbered task with `Status: open`. Tasks in order (the number is the step in the plan, not the task number):

Status as of 2026-12-06, read from master (`docs/tasks/marccent-theme/*.md`). This table replaces the 2026-12-01 table,
which still said 012 was open. Task 012 is done (PR #268, merge f6262fe).

**Stale as of 2026-12-24.** The rows below are a snapshot from 2026-12-06 and are no longer the current status. The current status is the `Status:` line in each task file on master. Orbit is released to the queue (see the Orbit section above), so the Orbit rows here are not an instruction to Code.

| Order | Task | Status on master | What it does |
|---|---|---|---|
| done | 012 | done (PR #268) | Orbit in vanilla JS |
| done | 017 | done (no code needed) | Carousel, card fan, scenery, price, typeset |
| done | 023 | done (PR #257) | Site template move |
| 1 | 010 | open, startable now | Orbit's static inline styles to classes (#195). Its PR base (#268) has merged. |
| 2 | 014 | open; PR #489 marks it done | Form controls. Merge #489. |
| 3 | 015 | blocked until 014 merges | Counters, clock, blur, toast |
| 4 | 016 | blocked until 015 | Expand button, nav, slider pager (slider pager in PR #321 via task 026). Accordion is not migrated: native details, Marcos 2026-12-06 |
| 5 | 024 | blocked until 016 | Expand button, narrow case (#288) |
| 6 | 018 | blocked until 016 | Theme editors. See the scope gap below. |
| 7 | 019 | blocked until 018 | Visuals: canvas, scanner, animations, off-screen pause. Swiper decision (#301). |
| 8 | 020 | blocked until 019 | Countdown, parallax, atom, solar system (PR #459 in flight) |
| 9 | 027 | open | DataTable (#263). New 2026-12-06. Can run in parallel with 010 (different files). |
| 10 | 028 | open | TagInput (#264). New 2026-12-06. Run after 027 (both add a `define()` line). |
| 11 | 029 | blocked until PR #381 and PR #482 merge | Layout (#265). New 2026-12-06. |
| 11b | 030 | open (prefer after 020; rebase if not merged) | Leftovers with Needs migration: yes: gauge, radar, code-tabs, contact, date-time, pagination |
| 11c | 073 | open, before 021 | scripts/markup.mjs without React (the only React the build still needs). |
| 12 | 021 | blocked until 073 and 010 to 020, 027 to 029 | Delete React from the theme. Closes #221. Includes lib/ helpers (#266). |
| 13 | 022 | blocked until 021 | APG keyboard tests (radialMenu, tagInput) |
| queued | 003, 007, 008, 009 | blocked | Behind the migration (Marcos, 2026-12-01). Not vanilla work. |

Also 025 (radial menu ring) is done in PR #323, which is open and not merged. 026 (slider pager) is in PR #320 (task file)
and PR #321 (code, waiting on the Chrome PASS). Master does not show them yet.

The old table here listed 012 as open, 010 and 016 as blocked, and 017 as blocked. The headers said otherwise on the merged tasks. Those headers are fixed in this PR: 010 and 016 are done (merged), 017 is done. 020 is partly merged (#300): its header says open, and its Notes say what is left.

Hub changes a task to `open` when the task before it merges. Tasks 003, 007, 008 and 009 are queued behind the migration (Marcos, 2026-12-01); 009 has an open PR (#328).

### Work that is already in flight (not a new task)

| Item | Open PR | Owner |
|---|---|---|
| Clock vanilla port (#348) and tick fix (#373) | #460, #461 | queue |
| Blur case circles (#392, follow-up to #382) | #462 | queue |
| Calendar month view (#434; subtasks #435 to #438 stacked after it) | #469 | queue |
| Compare (#262) | #440 | queue (issue assigned to Marcos) |
| Effects rest (task 020) | #459 | queue |
| Palette cards, swatches and toggle cases (#215 to #217) | #306 | queue |
| Plain-JS setup for AnimPlayer (task 019 part B) | #303 (draft, on #301) | queue. Waits on the Swiper decision. |
| Markup case for AnimPlayer (task 019 part A) | #301 | queue. Swiper decision open. |
| Slider pager (task 026) | #321 | queue. Chrome PASS needed on its head. |
| Theme-view helper for 018a (#449) | #472 | queue |
| Warnings: inline styles in components/theme and visuals (#421) | #471 | queue. Edits editor.js, mini-editor.js and designs.js, which task 021 deletes. Merge only if the warning fix is still wanted. |
| Carousel swipe row (#470) | #474 (closed) | Removed: core/swipe-row.js deleted by task 199 (#1092, PR #1099). Nothing left to do. |
| Layout markup cases (#201) | #381 | Marcos's branch |
| HexFlip hover and focus (#391) | #482 | queue |

### Scope gap in task 018 (found 2026-12-06)

Task 018 lists `theme/core.js, hoc.js, palette-cards.js, palette-swatches.js, toggles.js`. It does not list
`components/theme/editor.js`, `components/theme/mini-editor.js`, `components/theme/designs.js` or `lib/design.js`. Those
import React through the theme's other files (`designs.js` imports `ui/toggle-button` and `ui/expand-button`, which are
React). A separate thread is writing the theme-editor task; it must add these four files. Do not add them here.

### Why `grep` is not enough for task 021

The scan above (`grep -rl "from 'react'"`) finds the files that import React directly. A file can also need React
through an import of another file (`editor.js` above, and `ui/button.js` through `lib/store.js`). Task 021's check must
follow the imports (every file that imports one that imports React), not only grep. Otherwise 021 can pass the grep and
still leave React in the bundle.

### Parallel safety

Tasks that touch only their own files can run at the same time. All the core tasks add `define()` lines to
`core/components.js`, so they conflict with each other at that line. Run them one at a time in the order above, or rebase
after each merge.

- Safe in parallel now: 010 (Orbit classes), 027 (DataTable), and the in-flight queue PRs listed above, if their files do not overlap.
- Must wait: 015 (after 014), 016 (after 015), 018 (after 016), 019 (after 018), 020 (after 019), 028 (after 027), 029 (after #381 and #482), 021 (after all of them), 022 (after 021).

### Decisions for Marcos (with the default the queue uses until he answers)

Marcos said not to stall on him. Each default below is written into the task. Change the task if he decides otherwise.

| Question | Default used | Where |
|---|---|---|
| Swiper (#301): keep it in the vanilla setup or drop it | keep the library; no change in 019 | 019 |
| Price: behavior tag none or split | none (task 017 found no code needed) | #489 |
| Theme editor (components/theme/editor.js and children) port | port to vanilla under 018 scope gap; separate thread writes the task | 018 |
| Success prop (#279) and toast props (#284) | keep current props | 015 |
| Layout center slot (#192) | parked, not in 029 | 029 |

Hub reads these defaults each time the queue reports. Marcos's answer replaces the default in the task file.

## Labels

- #263, #264, #265 had the label `needs-input`. They now have task 027, 028 and 029, with defaults written in. The label
  is replaced with `code`, so the queue can take them.
- #266 (lib helpers) is covered by task 021 and has no task of its own.
- #261 (calendar) and #262 (compare) have no task file. Their PRs (#469, #440) are in flight, so they are not given a new task.

## Components still on React

Scan: every file under `components/` and `lib/` that imports `react` (`grep -rl "from 'react'" components lib`, run on master on 2026-12-01). That is 46 files. Column "Task" is the task that writes the vanilla twin. "Core twin" means `core/` already has a plain-JS setup for it; the React file is still deleted by task 021.

| React file | Task | Note |
|---|---|---|
| components/visuals/effects.js (Orbit) | 012 | |
| components/ui/form.js, field.js, file-drop.js, toggle-button.js, rating.js | 014 | file-drop and toggle-button have a core twin. Rating is assigned here by Hub; check it. |
| components/ui/counter.js, count-up.js, clock.js, blur.js, toast.js | 015 | count-up has a core twin |
| components/ui/expand-button.js | 016 | accordion.js is not migrated (native details, Marcos 2026-12-06); the file is deleted in PR #990 |
| components/widgets/nav.js, slider-pager.js | 016 | |
| components/widgets/carousel.js, card-fan.js | 017 | carousel has a core twin |
| components/visuals/scenery.js, ui/price.js, ui/typeset.js | 017 | typeset has a core twin |
| components/theme/core.js, hoc.js, palette-cards.js, palette-swatches.js, toggles.js, editor.js, designs.js, mini-editor.js | 018 | |
| components/visuals/canvas.js, canvas-scanner.js, animations.js | 019 | core/canvas-background.js exists: check |
| components/pause-offscreen.js | 019 | core/offscreen.js exists: check |
| components/visuals/effects.js (Countdown, Parallax) | 020 | Parallax removed by task 173 (2026-12-16); Countdown done |
| components/ui/code.js, consent.js, modal.js, popover.js | 021 | core twin exists (define). Check and delete. |
| components/widgets/divider.js, map.js, sidebar.js | 021 | core twin exists. Check and delete. |
| lib/store.js, context.js, close-menus.js, scrolled.js, in-view.js, media.js, link.js, inverse-mode.js | 021 | shared helpers that import React. Rewrite as plain JS or delete with their last user. |
| components/ui/data-table.js | 027 | task 027 (2026-12-06), issue #263 |
| components/ui/tag-input.js | 028 | task 028 (2026-12-06), issue #264; task 022 writes only its tests |
| components/widgets/layout.js | 029 | task 029 (2026-12-06), issue #265; also #201 (no case, no test file) |
| components/ui/calendar.js | in flight | PR #469 (issue #434); no task file |
| components/ui/compare.js | in flight | PR #440 (issue #262); no task file |
| components/ui/gauge.js, radar.js, code-tabs.js, date-time.js, pagination.js | 030 | found by the Behavior tag (2026-12-06). contact.js is task 166 (twin already on master) |

## Behavior tag (Marcos, 2026-12-06)

Each file under `components/` has two marks, `Has JS` and `Needs migration`, with a reason.

**Has JS** (`yes` or `none`) means the component needs JavaScript at runtime. Decided in this order, first match wins:

1. `yes` if `core/` has a `define()` for the component's name, or a file `core/<name>.js`.
2. `yes` if the React file uses state (`useState`, `useReducer`, `useContext`), effects or timers (`useEffect`, `setTimeout`,
   `setInterval`), observers, event handlers that run code (`onChange`, `onClick`, `onToggle`, `onPointerEnter`, …), or
   computes or formats a value in JS (`Intl`, `toFixed`, `Date` formatting, `.replace()` on a value).
3. `none` otherwise: static markup or CSS (native elements such as `<details>`, `<input>`, `<svg>`; a `.map()` that only lists
   items does not count).
4. Exception: `rating` is `none` because task 014 says its inputs are native radios.

**Needs migration** (`yes` or `none`) means the component still has React JS to port to `core/`:

- `yes` if `Has JS` is `yes` and no core twin exists (no `define()`, no `core/<name>.js`).
- `none` otherwise.
- Marcos's decisions of 2026-12-06 override the rule: `theme/editor` is `yes` (its React port is task 018); `ui/accordion` is `none` (native
  `<details>`, no vanilla twin in task 016).

Method (Code or Hub can repeat it): `grep -cE "useState|useEffect|useRef|useMemo|useCallback|useReducer|useContext|on[A-Z][A-Za-z]+=|addEventListener|setInterval|setTimeout|Observer|requestAnimationFrame|dispatch|Intl\.|toFixed|new Date|Date\." <file>`
counts the signals; the twin check is `grep -rhoE "define\(['\"][a-z0-9-]+['\"]" core` and `ls core/<name>.js`. Checked on master on 2026-12-06.
A mark does not delete anything: `components/` files are still deleted by task 021.

| File | Has JS | Needs migration | Reason |
|---|---|---|---|
| theme/core.js | yes | yes | state and effects |
| theme/designs.js | yes | yes | select's onChange sets the design |
| theme/editor.js | none | yes | this file adds no behavior of its own; its children carry it. Port in task 018 (Marcos, 2026-12-06) |
| theme/hoc.js | yes | yes | state and effects |
| theme/mini-editor.js | yes | yes | pointer handlers |
| theme/palette-cards.js | yes | yes | state and handlers |
| theme/palette-swatches.js | yes | yes | state and handlers |
| theme/toggles.js | yes | yes | state and handlers |
| ui/accordion.js | none | none | deleted in PR #990: native details and summary (Marcos, 2026-12-06: skip, no twin in 016) |
| ui/alert.js | none | none | static markup |
| ui/blur.js | yes | none | core define('blur') | Deleted in PR #934 (2026-12-14, task 125).
| ui/board.js | none | none | list of markup, no state |
| ui/button.js | none | none | link or button markup, no state |
| ui/calendar.js | yes | yes | state | Deleted in PR #934 (2026-12-14, task 125).
| ui/clock.js | yes | none | core define('clock') | Deleted in PR #934 (2026-12-14, task 125).
| ui/code-tabs.js | yes | yes | onChange handlers |
| ui/code.js | yes | none | core define('code') |
| ui/compare.js | yes | none | core/compare.js |
| ui/consent.js | yes | none | core define('consent') | Deleted in PR #934 (2026-12-14, task 125).
| ui/contact.js | yes | yes | formats the tel or mailto value (replace). Done: twin `core/contact.js` on master; React file deleted by task 166 (PR #999) |
| ui/count-up.js | yes | none | core define('count-up') | Deleted in PR #934 (2026-12-14, task 125).
| ui/counter.js | yes | none | core define('counter') | Deleted in PR #934 (2026-12-14, task 125).
| ui/data-table.js | yes | none | core/data-table.js | Deleted in PR #934 (2026-12-14, task 125).
| ui/date-time.js | yes | yes | formats dates (Intl, Date) |
| ui/expand-button.js | yes | none | core define('expand-button') |
| ui/field.js | none | none | native input markup (task 014) |
| ui/file-drop.js | yes | none | core define('file-drop') | Deleted in PR #934 (2026-12-14, task 125).
| ui/form.js | yes | none | core define('form') |
| ui/gauge.js | yes | yes | computes the value (clamp, toFixed) |
| ui/goo.js | none | none | SVG filter markup, no state (file says so) |
| ui/icon.js | none | none | static markup |
| ui/loading.js | none | none | static markup |
| ui/menu.js | yes | none | core define('menu') | Deleted in PR #934 (2026-12-14, task 125).
| ui/modal.js | yes | none | core define('modal') |
| ui/pagination.js | yes | yes | onClick sets the page |
| ui/popover.js | yes | none | core define('popover') |
| ui/price.js | yes | yes | formats the amount (Intl). OPEN: Marcos's decision says `no`; see the note below the table |
| ui/radar.js | yes | yes | computes values (toFixed rounding) |
| ui/rating.js | none | none | native radio inputs (task 014) |
| ui/tag-input.js | yes | none | core/tag-input.js |
| ui/toast.js | yes | yes | useEffect timer |
| ui/toggle-button.js | yes | none | core define('toggle-button') |
| ui/trace.js | none | none | static markup |
| ui/typeset.js | yes | none | core define('typeset') | Deleted in PR #934 (2026-12-14, task 125).
| visuals/animations.js | yes | yes | state |
| visuals/canvas-scanner.js | yes | yes | state, effects |
| visuals/canvas.js | yes | none | core/canvas.js |
| visuals/effects.js | yes | yes | state and effects |
| visuals/scenery-paths.js | none | none | path data, no logic |
| visuals/scenery.js | yes | yes | computes style values (toFixed) |
| widgets/card-button.js | none | none | static markup |
| widgets/card-fan.js | none | none | markup and CSS only (file says so) |
| widgets/carousel.js | yes | none | core define('carousel') |
| widgets/divider.js | yes | none | core define('divider') |
| widgets/layout.js | yes | yes | state (hex flip) |
| widgets/map.js | yes | none | core define('map') |
| widgets/marquee.js | none | none | static markup, no state |
| widgets/nav.js | yes | yes | state and handlers |
| widgets/section.js | none | none | container markup |
| widgets/sidebar.js | yes | none | core define('sidebar') | Deleted in PR #934 (2026-12-14, task 125).
| widgets/slider-pager.js | yes | yes | state and handlers |
| pause-offscreen.js | yes | yes | useEffect and context. Check core/offscreen.js (task 019) |

**Open for Marcos: Price.** Marcos's decision of 2026-12-06 was "Needs migration: no, its JS is already vanilla." The file does not
support that: `components/ui/price.js` imports React and uses `Intl.NumberFormat`, and no `core/` file for price exists. So the
table keeps Price at `yes`. Marcos decides: keep `yes`, or mark `no` and say where its JS lives.

**Every `Needs migration: yes` row is in a task or an open PR.** Designs and mini-editor are in task 018. Calendar is in PR #469 (issue #434). Layout is task 029. Gauge, radar, code-tabs, date-time and pagination are in task 030. Contact is done (twin `core/contact.js`; React file deleted by task 166). Hub writes the tasks; Code does them in order.

## Tasks that will be redone

- **006 harness specs** run against the rendered DOM. Markup stays the same, so the specs stay, unless a component's behavior is rewritten (e.g. modal and drawer focus, #227).
- **022 tagInput keyboard test** is written against the React markup. Once tag-input has a vanilla twin (task 027), re-check it.
- **#227** (modal and drawer focus) is fixed in the React code today. The vanilla modal (`core/`, define 'modal') replaces it, so #227 closes with task 021, not before.
- **Any test added now** for a React component is redone when the component moves. Write those tests after the vanilla twin exists.

Give to: Code in marccent-theme (tasks in the order above). Marcos: the decisions in `docs/todo/review-for-marcos.md`.
