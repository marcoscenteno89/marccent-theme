# Task 231: Lay out the calendar's day buttons with the grid generics, and keep only the button reset in the rule
Status: open
Repo: marccent-theme
Issue: marccent-theme#1353
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 228 (merged in #1340), and task 230 (same file)
Needs Marcos: none
Decision: Marcos, 2026-12-24: "this is ultimately a grid with buttons"; existing generics only.

## Goal

Each day is a grid cell that is a button. Its layout (grid, centered content, square shape, no padding) comes from the grid generics. The rule `.calendar-day` keeps only what no generic gives: the button reset (transparent border, radius, no background, inherit color and font, pointer) and the day's states. Nothing renders differently.

## Files

- `core/calendar.js` (line 210): `button.className = cx('calendar-day', end && 'is-end', day.month() !== cursor.month() && 'is-outside');` becomes `button.className = cx('calendar-day d-grid justify-center content-center ratio-square pad-0', end && 'is-end', day.month() !== cursor.month() && 'is-outside');`.
- `styles/components/calendar.css`
  - in the rule at line 26 (`.calendar-day, .calendar-cell {`, or `.calendar-day {` after task 228): delete `display: grid;`, `place-items: center;` and `align-content: center;`.
  - in `.calendar-day { aspect-ratio: 1; padding: 0; }` (line 33 on master): delete the whole rule.

## Evidence (checked on master 83b9361)

- `.d-grid`, `.justify-center` (layout.css:116), `.content-center` (layout.css:110), `.ratio-square` (utilities.css:96) and `.pad-0` (utilities.css:168) exist.
- Declarations with no generic stay in the rule on purpose: `border` with a transparent color, `border-radius`, `background: none`, `color: inherit`, `font: inherit`, `cursor: pointer`. No task adds a class for them (Marcos, 2026-12-24: no new generic classes for now).
- The reason `place-items: center` is split: `.justify-center` sets `justify-items: center` and `.content-center` sets `align-content: center`. The vertical `align-items: center` of `place-items` is not needed for one-line content, so verify it in step 4.

## Exact steps

1. Print the references: `git grep -n -E "calendar-day\b" -- core lib scripts markup tests docs styles`. Note every use. Stop if a use outside calendar.js or calendar.css appears.
2. Make the two edits above.
3. Run `npm test`. Expected: exit 0.
4. Run the calendar e2e spec (`npm run e2e -- --trace off tests/e2e/calendar*.spec.mjs`). Expected: pass at 375, 768 and 1280, light and dark. Check in the screenshots that the day numbers are centered, and report if a day shifts.
5. Run `git grep -n "calendar-day" -- styles`. Expected: only the rule and its states.

## Done when

- The edits are made, steps 3 to 5 pass, and the PR body names each command and its output, and says whether the day numbers moved in any screenshot.
- The PR body says "Closes #1353".
