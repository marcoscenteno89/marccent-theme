# Task 230: Build the calendar's month grid, rows and weekday labels from generics

Status: open
Repo: marccent-theme
Issue: marccent-theme#1352
Branch base: master
Give to: Code in marccent-theme
Blocked by: none (task 228 is merged)
Needs Marcos: none
Decision: Marcos, 2026-12-24: "calendar needs to be rebuilt as grid system"; "we stay as generic as possible"; "replace what you can with the classes we already have". Marcos, 2026-12-24 (after the first draft): "you are completely bypassing the original rule to say generic and to not create one time off classes". So this task adds ONE generic header class, which is step 1, and nothing else new.

## Goal

The calendar's month grid, its rows and its weekday labels are built from generic classes. The header cell is one generic class, `.head-cell`, that any grid of labels can use. The rules `.calendar-month`, `.calendar-row`, `.calendar-head` are deleted. Nothing renders differently.

## Element for the labels (rule 13, native first)

Today each weekday label is a `<small>`. In HTML, `small` means side print (fine print, a legal note), so it is the wrong element. A table header would be `<th scope="col">`, but `th` is valid only inside a `<table>`, and this calendar is a grid of divs with ARIA roles. So the label is a `<div>` with its ARIA role (`columnheader` or `rowheader`). The role carries the meaning. MDN checked: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/columnheader_role (a column header belongs in a row inside a grid or table); https://developer.mozilla.org/en-US/docs/Web/HTML/Element/heading_elements (headings are section headings and must not be used to size text, so an `h5` is not a column label).

## Step 1: add the generic class `.head-cell`

Add ONE rule to `styles/layout.css`, directly after the `.grid` and `.cols-*` rules (about line 50). It is built from the five declarations of the old `.calendar-head`:

```css
.head-cell { display: grid; place-items: center; padding-block: var(--space-sm); font-weight: var(--weight-bold); opacity: .75; }
```

Notes for Code:
- `font-weight` uses `var(--weight-bold)` (700, styles/tokens/defaults.css:60). It is the same value as `.fw-bold`.
- `.head-cell` is not in use on master (checked: `git grep -n "head-cell"` on master 83b9361 finds nothing), so there is no name clash.
- Name it after what it is (a header cell), not after the calendar. Do not add a second class for rows or columns.
- Run `npm test`. Expected: exit 0.

## Step 2: the calendar uses the generics

File `core/calendar.js`:
- line 113: `make('div', 'calendar-month', { role: 'grid' })` becomes `make('div', 'grid', { role: 'grid' })`.
- lines 114 and 160: `grid.style.setProperty('--cols', weekNumbers ? 8 : 7);` becomes a column class. Use `cols-8` when week numbers show, `cols-7` otherwise. First check whether `weekNumbers` can change after the calendar is built. If it cannot, set the class once at line 114 and drop line 160. Report which.
- lines 162 and 170: `make('div', 'calendar-row', { role: 'row' })` becomes `make('div', 'd-contents', { role: 'row' })` (`.d-contents`, styles/utilities.css:229, is `display: contents`, the same as the old rule).
- lines 163, 165 and 173: `make('small', 'calendar-head', ...)` becomes `make('div', 'head-cell', ...)`, with the same attributes and text as before.

## Step 3: delete the old rules

File `styles/components/calendar.css`:
- line 23: delete `.calendar-month { ... }`.
- line 24: delete `.calendar-row { display: contents; }`.
- line 25: delete `.calendar-head { ... }`.

## Other components with a header row

Checked on master (ded7ba0 and origin/master): no other JS builds a header row. The data table's header is native `<th scope="col">` (scripts/markup-renderers/data.mjs:194, core/data-table.js:212), so it stays. Board has no header support (styles/components/board.css:7 is columns plus overflow scroll). Board and data table are NOT changed by this task. If either needs `.head-cell` later, that is its own task.

Radar (checked on master ded7ba0; read both sides, not by name): `.radar-label` in styles/components/radar.css:18 is `{ fill: var(--body-color); font-size: 5px; font-weight: 700; }` on an SVG `<text>` (data.mjs:118), placed by core/radar.js. It is not a header cell and does NOT adopt `.head-cell`: `.head-cell` sets `display: grid`, which does nothing on SVG text, and the radar has no grid. Its only declaration that matches a generic is `font-weight: 700`, which `.fw-bold` already covers. Radar is not changed by this task. Gauge is the one other label with a repeated declaration: `.gauge-unit, .gauge-label { opacity: .75; }` (styles/components/gauge.css:21), which matches `.opacity-75`. It is a separate task, not part of 230.

## Evidence to print (before and after)

- Before: `git grep -n -E "calendar-(month|row|head)\b" -- core lib scripts markup tests docs styles`. Expected: only core/calendar.js (113, 162, 163, 165, 170, 173) and styles/components/calendar.css (23 to 25). Stop if others appear.
- After: the same command. Expected: no output.
- `git grep -n "head-cell"`. Expected: the rule in styles/layout.css, and the three uses in core/calendar.js.
- `npm test`. Expected: exit 0.
- `npm run e2e -- --trace off` on the calendar spec at 375, 768 and 1280, light and dark. Expected: pass. Keep before and after screenshots of the weekday labels; they must look the same.

## Done when

- Steps 1 to 3 are made, the evidence commands print what is expected, and the PR body names each command and its output.
- The PR body says whether `weekNumbers` can change, and gives the before and after screenshots.
- The PR body says "Closes #1352".
