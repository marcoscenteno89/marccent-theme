# Behavior tag: which components need JavaScript

Moved from docs/tasks/marccent-theme/ (the migration order file was removed 2026-12-24) on 2026-12-24 (Marcos chose "Move tag table to its own file"). The rest of that file (the order, the labels and the React list) is stale: the task files' Status lines are the current status.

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
