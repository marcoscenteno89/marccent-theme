# Task 230: Build the calendar's month grid, rows and weekday labels from generics

Status: done
Repo: marccent-theme
Issue: marccent-theme#1352
Branch base: master
Give to: Code in marccent-theme
Blocked by: none (task 228 is merged)
Needs Marcos: none
Decision: Marcos, 2026-12-24: "Yes, use h5" (tap on the card, relayed by the coordinator; he accepts losing the column-header role on the weekday labels); "calendar needs to be rebuilt as grid system"; "we stay as generic as possible"; "replace what you can with the classes we already have"; "just use an h5" (weekday labels). No new class is added by this task.

Decision (Marcos, 2026-12-24, card "Rebuild the calendar on Board, or on the plain grid?"): "Use Board". The month grid is `board grid fixed gap-0 pad-sm` (not the plain `grid cols-7` below), so it scrolls sideways on phones instead of dropping columns. `pad-sm` is added so a focus ring on an edge day is not cut off. The rows are `grid d-contents`, and the board sizes cells inside rows. Issue #1352 is the spec where it differs from this file.

## Goal

The calendar's month grid and its rows are built from existing generic classes. The weekday labels are `<h5>` elements. The rules `.calendar-month`, `.calendar-row` and `.calendar-head` are deleted. No new CSS class is added.

## Why h5 (MDN checked)

- Headings: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements. The h1 to h6 elements are section headings. The table of permitted ARIA roles for h1 to h6 reads `tab`, `presentation` or `none`.
- So `role="columnheader"` is NOT valid on an `h5`. The ARIA role for a column header is listed at https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/columnheader_role, which recommends `<th scope="col">`, and `th` is valid only inside a table. This calendar is a grid of divs.
- Result: the labels are `<h5>` with NO role. Their column-header meaning is lost in the accessibility tree. This is the trade-off Marcos must accept (see below).

## Accessibility trade-off (for Marcos)

- Today each label is `<small role="columnheader">` (or `rowheader` for week numbers). After this task each label is `<h5>` with no role.
- A screen reader then announces the weekday names as headings, not as column headers of the grid. The grid's rows keep `role="row"`, and their children are headings, which are not grid cells.
- Alternatives, for Marcos to choose: (a) h5 with no role (this task); (b) keep the `small` and its role (no change; not what Marcos asked); (c) a `div` with `role="columnheader"` (valid, but it is a div, not an h5, and needs no new class only if the five declarations are repeated on each label, which Marcos rejected).

## Element and styles for the labels

`<h5>` brings its own styles from master, which the old `<small>` did not have:
- `font-size: var(--h5)` (styles/base/base.css:53). The old label was `small`, with `font-size: var(--small-size)` (base.css:69). Use `fs-sm` (`font-size: var(--small-size)`, styles/utilities.css:19) on each label so the size stays the same.
- `margin-bottom: var(--space-sm)`, `font-family: var(--font-heading)`, `font-weight: var(--weight-heading)`, `line-height: var(--heading-line-height)` (base.css:41 to 48). The old label had none of these.
  - `fw-bold` gives weight 700 (the old value). Use it.
  - `margin-bottom` and `font-family`: the old label had neither. The existing margin rule for direct children of `.grid` (styles/layout.css:193) does not apply, because the labels' parent is the row, not `.grid`. Code must check whether an existing class resets the margin of a cell. If none exists, STOP at this point and report: the margin and font are a gap, and that is a question for Marcos, not a new class.

## Step 1: the calendar uses the generics

File `core/calendar.js`:
- line 113: `make('div', 'calendar-month', { role: 'grid' })` becomes `make('div', 'grid', { role: 'grid' })`.
- lines 114 and 160: `grid.style.setProperty('--cols', weekNumbers ? 8 : 7);` becomes a column class: `cols-8` when week numbers show, `cols-7` otherwise. First check whether `weekNumbers` can change after the calendar is built. If it cannot, set the class once at line 114 and drop line 160. Report which.
- lines 162 and 170: `make('div', 'calendar-row', { role: 'row' })` becomes `make('div', 'd-contents', { role: 'row' })` (`.d-contents`, styles/utilities.css:229, is `display: contents`, the same as the old rule).
- lines 163, 165 and 173: `make('small', 'calendar-head', ...)` becomes `make('h5', 'fs-sm fw-bold', ...)`, with the same text and the attributes that are still valid on an h5 (drop `role`; keep `aria-hidden` and `aria-label`).
  - The week-number label at line 173 keeps `aria-label` as it is.
  - Only after the margin and font question above is answered, add any further existing class for them.

## Step 2: delete the old rules

File `styles/components/calendar.css`:
- line 23: delete `.calendar-month { ... }`.
- line 24: delete `.calendar-row { display: contents; }`.
- line 25: delete `.calendar-head { ... }`.

## Other components with a header row

Checked on master (origin/master): no other JS builds a header row. The data table's header is native `<th scope="col">` (scripts/markup-renderers/data.mjs:194, core/data-table.js:212), so it stays. Board has no header support (styles/components/board.css:7 is columns plus overflow scroll). Neither is changed by this task.

Radar (read both sides, not by name): `.radar-label` (styles/components/radar.css:18) is `{ fill: var(--body-color); font-size: 5px; font-weight: 700; }` on an SVG `<text>` (data.mjs:118). It is not a header cell and is not changed by this task. Its only generic match is `font-weight: 700`, which `.fw-bold` covers. Gauge: `.gauge-unit, .gauge-label { opacity: .75; }` (styles/components/gauge.css:21) matches `.opacity-75`. It is a separate follow-up, not part of 230.

## Evidence to print (before and after)

- Before: `git grep -n -E "calendar-(month|row|head)\b" -- core lib scripts markup tests docs styles`. Expected: only core/calendar.js (113, 162, 163, 165, 170, 173) and styles/components/calendar.css (23 to 25). Stop if others appear.
- After: the same command. Expected: no output.
- `git grep -n "head-cell"`. Expected: no output (the class is not added).
- `git grep -n 'role' core/calendar.js` at lines 163, 165 and 173. Expected: `role` is gone from those three labels only.
- `npm test`. Expected: exit 0.
- `npm run e2e -- --trace off` on the calendar spec at 375, 768 and 1280, light and dark. Expected: pass. Before and after screenshots of the weekday labels: they must look the same. If they differ in size or spacing, Code stops and reports the difference.

## Done when

- Step 1 and step 2 are made, the evidence commands print what is expected, and the PR body names each command and its output.
- The PR body says whether `weekNumbers` can change, names the margin and font answer, and gives the before and after screenshots.
- The PR body states the lost column-header role, and says "Closes #1352" only after Marcos has accepted the trade-off.
