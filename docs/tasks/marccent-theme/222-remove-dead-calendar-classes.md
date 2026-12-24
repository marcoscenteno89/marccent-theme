# Task 222: Remove the dead calendar-cell, calendar-cells and calendar-title selectors
Status: open
Repo: marccent-theme
Issue: marccent-theme#1339
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

Delete CSS selectors for three classes that no element gets. Nothing renders differently afterward.

## Files

All in `styles/components/calendar.css` (lines as on master 83b9361):

- Line 8 and line 22: `.calendar-title` rules. Delete both, the rule block at line 8 and the `:disabled` rule at line 22. Check the lines around them first; a block may run over several lines.
- Line 26: `.calendar-day, .calendar-cell {` becomes `.calendar-day {`. Keep the body.
- Lines 39, 40, 41, 43: remove the `.calendar-cell` selector from each selector list. Keep `.calendar-day`. Example: `.calendar-day[aria-current="date"], .calendar-cell[aria-current="date"] {` becomes `.calendar-day[aria-current="date"] {`.
- Line 47: delete the rule `.calendar-cells { ... }`.
- Lines 48 and 49: delete `.calendar-cell { ... }` and `.calendar-cell small { ... }`.

## Evidence (checked on master 83b9361)

- An exact-token search for `calendar-cell`, `calendar-cells` and `calendar-title` in core, lib, scripts, markup, tests and docs finds no reference.
- No builder makes a class starting `calendar-` from a variable. (The calendar's own classes such as `calendar-dot` and `calendar-day` are used and stay.)

## Exact steps

1. Print the references: `git grep -n -E "(^|[\"' ])calendar-(cell|cells|title)([\"' ]|$)" -- core lib scripts markup tests docs`. Expected: no output. If anything prints, stop and report it.
2. Make the edits above. Keep `.calendar-day` rules and every other rule untouched.
3. Run `npm test`. Expected: exit 0.
4. Run `git grep -n -E "calendar-(cell|cells|title)" -- styles`. Expected: no output.

## Done when

- The edits are made, `npm test` passes, and the grep in step 4 prints nothing.
- The PR body says "Closes #1339" and names the commands and their output.
