# Task 230: Build the calendar's month grid, rows and headers from the grid generics
Status: open
Repo: marccent-theme
Issue: marccent-theme#1352
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 228 (PR #1340, removes the dead calendar selectors in the same file)
Needs Marcos: none
Decision: Marcos, 2026-12-24: "calendar needs to be rebuilt as grid system"; use existing generics only.

## Goal

The calendar's month grid is a plain CSS grid built from its own classes. Replace those classes with the existing grid generics: `.grid` with `.cols-7` or `.cols-8`, `.d-contents` for each row, and `.d-grid`, `.justify-center`, `.items-center`, `.pad-y-sm`, `.fw-bold` and `.opacity-75` for each header. Delete the three rules that become unused. Nothing renders differently.

## Files

- `core/calendar.js`
  - line 113: `make('div', 'calendar-month', { role: 'grid' })` becomes `make('div', 'grid', { role: 'grid' })`. Then add the column class (see next item) to that element.
  - line 114 and line 160: `grid.style.setProperty('--cols', weekNumbers ? 8 : 7);`. Replace with a class: `grid.classList.add(weekNumbers ? 'cols-8' : 'cols-7');` at line 114, and at line 160 keep the class in step (`grid.classList.toggle('cols-8', !!weekNumbers); grid.classList.toggle('cols-7', !weekNumbers);`). First check whether `weekNumbers` can change after the calendar is built. If it cannot, drop the line-160 call; if it can, keep the toggle. Report which.
  - lines 162 and 170: `make('div', 'calendar-row', ...)` becomes `make('div', 'd-contents', ...)`.
  - lines 163, 165 and 173: `make('small', 'calendar-head', ...)` becomes `make('small', 'd-grid justify-center items-center pad-y-sm fw-bold opacity-75', ...)`.
- `styles/components/calendar.css`
  - line 23: delete `.calendar-month { display: grid; grid-template-columns: repeat(var(--cols, 7), minmax(0, 1fr)); }`.
  - line 24: delete `.calendar-row { display: contents; }`.
  - line 25: delete `.calendar-head { ... }` (the whole rule, one line).

## Evidence (checked on master 83b9361)

- `git grep -n -E "calendar-(month|row|head)\b"` finds only `core/calendar.js` (lines 113, 162, 163, 165, 170, 173) and `styles/components/calendar.css` (lines 23 to 25). No test, markup, docs or cases file uses them.
- Each generic exists: `.grid` (styles/layout.css:5), `.cols-7` and `.cols-8` (layout.css:49-50), `.d-contents` (utilities.css:229), `.d-grid`, `.justify-center` (layout.css:116), `.items-center` (layout.css:112), `.pad-y-sm` (utilities.css:191), `.fw-bold` (utilities.css:29, `--weight-bold` = 700 per defaults.css:60), `.opacity-75` (utilities.css:49).

## Exact steps

1. Print the references: `git grep -n -E "calendar-(month|row|head)\b" -- core lib scripts markup tests docs styles`. Expected: only the lines above. Stop if others appear.
2. Make the edits above.
3. Run `npm test`. Expected: exit 0.
4. Run `npm run e2e -- --trace off tests/e2e/calendar*.spec.mjs`, or the calendar spec file name on master. Expected: pass at 375, 768 and 1280, light and dark. Keep the screenshots.
5. Run `git grep -n -E "calendar-(month|row|head)\b"`. Expected: no output.

## Done when

- The edits are made, steps 3 to 5 pass, and the PR body names each command and its output, plus the answer on whether `weekNumbers` can change.
- The PR body says "Closes #1352".
