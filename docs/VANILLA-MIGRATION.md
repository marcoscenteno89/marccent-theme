# Vanilla JS migration: order and inventory

Set by Marcos on 2026-12-01: the theme is vanilla JS only (PRODUCT-LINE section 4, rule 11), so the React components are
moved to vanilla JS first. Testing a React component is testing the wrong language, so new test work on those components
waits until its vanilla twin exists.

## Order

Code takes the lowest-numbered task with `Status: open`. This is the order the tasks are in now:

| Order | Task | Status | What it does |
|---|---|---|---|
| 1 | 012 | open | Orbit in vanilla JS (`core/`, `dist/`) |
| 2 | 010 | blocked until 012 merges | Orbit's static inline styles to classes (#195) |
| 3 | 014 | done | Form controls (#310) |
| 4 | 015 | blocked until 014 | Counters, clock, blur, toast |
| 5 | 016 | blocked until 015 | Accordion, expand button, nav, slider pager |
| 6 | 017 | blocked until 016 | Carousel, card fan, scenery, price, typeset |
| 7 | 018 | blocked until 017 | Theme editors |
| 8 | 019 | blocked until 018 | Visuals: canvas, scanner, animations, off-screen pause |
| 9 | 020 | blocked until 019 | Countdown, parallax, atom, solar system |
| 10 | 021 | blocked until 020 | Delete React from the theme |
| 11 | 022 | blocked until 021 | APG keyboard tests (radialMenu, tagInput) |
| queued | 003, 007, 008, 009 | blocked | Behind the migration (Marcos, 2026-12-01) |
| done | 023 | done once PR #257 merges | Site template move |

Hub changes a task to `open` when the task before it merges. Tasks 007 to 009 can wait: none of them blocks a vanilla task.
Task 010 can read the case instead of 009's scan (its step 1 allows that).

## Components still on React

Scan: every file under `components/` and `lib/` that imports `react` (`grep -rl "from 'react'" components lib`, run on
master on 2026-12-01). Column "Task" is the task that writes the vanilla twin. "Core twin" means `core/` already has a
`define()` for it; the React file is still deleted by 021.

| React file | Task | Note |
|---|---|---|
| components/visuals/effects.js (Orbit) | 012 | |
| components/ui/form.js, field.js, file-drop.js, toggle-button.js, rating.js | 014 | file-drop and toggle-button have a core twin. Rating is assigned here by Hub; check it. |
| components/ui/counter.js, count-up.js, clock.js, blur.js, toast.js | 015 | count-up has a core twin |
| components/ui/accordion.js, expand-button.js | 016 | |
| components/widgets/nav.js, slider-pager.js | 016 | |
| components/widgets/carousel.js, card-fan.js | 017 | carousel has a core twin |
| components/visuals/scenery.js, ui/price.js, ui/typeset.js | 017 | typeset has a core twin |
| components/theme/core.js, hoc.js, palette-cards.js, palette-swatches.js, toggles.js | 018 | |
| components/visuals/canvas.js, canvas-scanner.js, animations.js | 019 | core/canvas-background.js exists: check |
| components/pause-offscreen.js | 019 | core/offscreen.js exists: check |
| components/visuals/effects.js (Countdown, Parallax) | 020 | |
| components/ui/code.js, consent.js, modal.js, popover.js | 021 | core twin exists (define). Check and delete. |
| components/widgets/divider.js, map.js, sidebar.js | 021 | core twin exists. Check and delete. |
| lib/store.js, context.js, close-menus.js, scrolled.js, in-view.js, media.js, link.js, inverse-mode.js | 021 | shared helpers that import React. Rewrite as plain JS or delete with their last user. |
| components/ui/calendar.js | issue | no task |
| components/ui/compare.js | issue | no task |
| components/ui/data-table.js | issue | no task |
| components/ui/tag-input.js | issue | no task; task 022 writes only its tests |
| components/widgets/layout.js | issue | no task; also #201 (no case, no test file) |

## Behavior tag (Marcos, 2026-12-06)

Every component under `components/` has a **Behavior** mark: `yes` or `none`, with a reason. Behavior tasks and issues
(a vanilla twin, "move to vanilla JS", "work on behavior") skip every `none` component.

How the mark is decided, for each file, in this order (first match wins):

1. `yes` if `core/` has a `define()` for the component's name, or a file `core/<name>.js`.
2. `yes` if the React file uses state (`useState`, `useReducer`, `useContext`), effects or timers (`useEffect`, `setTimeout`,
   `setInterval`), observers, event handlers that run code (`onChange`, `onClick`, `onToggle`, `onPointerEnter`, …), or
   computes or formats a value in JS (`Intl`, `toFixed`, `Date` formatting, `.replace()` on a value).
3. `none` otherwise: the file is static markup or CSS (native elements such as `<details>`, `<input>`, `<svg>`; a `.map()`
   that only lists items does not count).
4. Exception: `rating` is `none` because task 014 says its inputs are native radios.

Method (Code or Hub can repeat it): `grep -cE "useState|useEffect|useRef|useMemo|useCallback|useReducer|useContext|on[A-Z][A-Za-z]+=|addEventListener|setInterval|setTimeout|Observer|requestAnimationFrame|dispatch|Intl\.|toFixed|new Date|Date\." <file>`
counts the signals; the `define()` check is `grep -rhoE "define\(['\"][a-z0-9-]+['\"]" core`. Checked on master on 2026-12-06.
Only the React files are marked here; `none` does not mean the component is deleted (task 021 deletes React files).

| File | Behavior | Reason |
|---|---|---|
| theme/core.js | yes | state and effects |
| theme/designs.js | yes | select's onChange sets the design |
| theme/editor.js | none | no state, effects or handlers in the file |
| theme/hoc.js | yes | state and effects |
| theme/mini-editor.js | yes | pointer handlers |
| theme/palette-cards.js | yes | state and handlers |
| theme/palette-swatches.js | yes | state and handlers |
| theme/toggles.js | yes | state and handlers |
| ui/accordion.js | none | native details and summary |
| ui/alert.js | none | static markup |
| ui/blur.js | yes | core define('blur') |
| ui/board.js | none | list of markup, no state |
| ui/button.js | none | link or button markup, no state |
| ui/calendar.js | yes | state |
| ui/clock.js | yes | core define('clock'), timer |
| ui/code-tabs.js | yes | onChange handlers |
| ui/code.js | yes | core define('code') |
| ui/compare.js | yes | core/compare.js |
| ui/consent.js | yes | core define('consent') |
| ui/contact.js | yes | formats the tel or mailto value (replace) |
| ui/count-up.js | yes | core define('count-up') |
| ui/counter.js | yes | core define('counter') |
| ui/data-table.js | yes | core/data-table.js |
| ui/date-time.js | yes | formats dates (Intl, Date) |
| ui/expand-button.js | yes | core define('expand-button') |
| ui/field.js | none | native input markup (task 014) |
| ui/file-drop.js | yes | core define('file-drop') |
| ui/form.js | yes | core define('form') |
| ui/gauge.js | yes | computes the value (clamp, toFixed) |
| ui/goo.js | none | SVG filter markup, no state (file says so) |
| ui/icon.js | none | static markup |
| ui/loading.js | none | static markup |
| ui/menu.js | yes | core define('menu') |
| ui/modal.js | yes | core define('modal') |
| ui/pagination.js | yes | onClick sets the page |
| ui/popover.js | yes | core define('popover') |
| ui/price.js | yes | formats the amount (Intl). OPEN: see the note below the table |
| ui/radar.js | yes | computes values (toFixed rounding) |
| ui/rating.js | none | native radio inputs (task 014) |
| ui/tag-input.js | yes | core/tag-input.js |
| ui/toast.js | yes | useEffect timer |
| ui/toggle-button.js | yes | core define('toggle-button') |
| ui/trace.js | none | static markup |
| ui/typeset.js | yes | core define('typeset') |
| visuals/animations.js | yes | state |
| visuals/canvas-scanner.js | yes | state, effects |
| visuals/canvas.js | yes | core/canvas.js |
| visuals/effects.js | yes | state and effects |
| visuals/graph.js | yes | formats day labels (Date) |
| visuals/scenery-paths.js | none | path data, no logic |
| visuals/scenery.js | yes | computes style values (toFixed) |
| widgets/card-button.js | none | static markup |
| widgets/card-fan.js | none | markup and CSS only (file says so) |
| widgets/carousel.js | yes | core define('carousel') |
| widgets/divider.js | yes | core define('divider') |
| widgets/layout.js | yes | state (hex flip) |
| widgets/map.js | yes | core define('map') |
| widgets/marquee.js | none | static markup, no state |
| widgets/nav.js | yes | state and handlers |
| widgets/section.js | none | container markup |
| widgets/sidebar.js | yes | core define('sidebar') |
| widgets/slider-pager.js | yes | state and handlers |
| pause-offscreen.js | yes | useEffect and context |

**Open for Marcos: Price.** Marcos said price has no behavior. But `docs/PRODUCT-LINE.md` section 5, rule 1, names Price as a
component because it has formatting ("formatting, data turned into markup"), and `ui/price.js` formats with `Intl.NumberFormat`.
This table follows the rule, so Price is `yes`. If Marcos wants Price to be `none`, the rule in PRODUCT-LINE.md section 5 changes
first (a rule change, Marcos's OK). Until then Price is `yes`.

## Tasks that will be redone

- **006 harness specs** run against the rendered DOM. Markup stays the same, so the specs stay, unless a component's
  behavior is rewritten (e.g. modal and drawer focus, #227).
- **022 tagInput keyboard test** is written against the React markup. Once tag-input has a vanilla twin, re-check it.
- **#227** (modal and drawer focus) is fixed in the React code today. The vanilla modal (`core/`, define 'modal') replaces it, so
  #227 closes with task 021, not before.
- **Any test added now** for a React component (for example a new spec for layout, calendar or data-table) is redone
  when the component moves. Write those tests after the vanilla twin exists.

Give to: Code in marccent-theme (tasks 012 onward, in the order above). Marcos: the decision to block 003 and 007 to 009 is his
to confirm.
