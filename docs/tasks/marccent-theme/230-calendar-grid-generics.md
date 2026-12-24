# Task 230: Build the calendar's month grid, rows and weekday labels from existing generics
Status: open
Repo: marccent-theme
Issue: marccent-theme#1352
Branch base: master
Give to: Code in marccent-theme
Blocked by: none (task 228 is merged)
Needs Marcos: none
Decision: Marcos, 2026-12-24: "calendar needs to be rebuilt as grid system"; use existing generics only, no new class (his answer on the header card: compose the header cell from the existing generics).

## Goal

The calendar's month grid, its rows and its weekday labels are built from the existing generic classes. Nothing new is added to the CSS. The rules \`.calendar-month\`, \`.calendar-row\` and \`.calendar-head\` are deleted. Nothing renders differently.

## Element for the weekday labels (rule 13, native first)

Today each weekday label is a \`<small>\`. In HTML, \`small\` means side print (fine print, a legal note), so it is the wrong element for a label. A table header would be \`<th scope="col">\`, but \`th\` is only valid inside a \`<table>\`, and this calendar is a grid of divs with ARIA roles. So the label is a \`<div>\`, the neutral block element, with its ARIA role (\`columnheader\` or \`rowheader\`). The role carries the meaning; the element carries no style.

## The five declarations, and the existing class for each

The label's old rule was \`display: grid; place-items: center; padding-block: var(--space-sm); font-weight: 700; opacity: .75;\`. Each one has an existing class (checked on master 83b9361):

| declaration | existing class | where it is |
|---|---|---|
| \`display: grid\` | \`.d-grid\` | styles/layout.css:33 |
| \`place-items: center\` | \`.justify-center\` + \`.items-center\` (two classes; together they are \`place-items: center\`) | styles/layout.css:116 and :112 |
| \`padding-block: var(--space-sm)\` | \`.pad-y-sm\` | styles/utilities.css:191 |
| \`font-weight: 700\` | \`.fw-bold\` (\`font-weight: var(--weight-bold)\`, and \`--weight-bold\` is 700 in styles/tokens/defaults.css:60) | styles/utilities.css:29 |
| \`opacity: .75\` | \`.opacity-75\` | styles/utilities.css:49 |

No declaration lacks an existing class. The label's class list is therefore: \`d-grid justify-center items-center pad-y-sm fw-bold opacity-75\`.

## Files

- \`core/calendar.js\`
  - line 113: \`make('div', 'calendar-month', { role: 'grid' })\` becomes \`make('div', 'grid', { role: 'grid' })\`. The column count is set by one of two classes, \`cols-7\` or \`cols-8\` (week numbers); see the next item.
  - line 114 and line 160: \`grid.style.setProperty('--cols', weekNumbers ? 8 : 7);\`. Replace it with the class: \`grid.classList.add(weekNumbers ? 'cols-8' : 'cols-7');\` at line 114. At line 160, keep the class in step with \`grid.classList.toggle('cols-8', !!weekNumbers); grid.classList.toggle('cols-7', !weekNumbers);\`. First check whether \`weekNumbers\` can change after the calendar is built. If it cannot, drop the line-160 call. Report which.
  - lines 162 and 170: \`make('div', 'calendar-row', ...)\` becomes \`make('div', 'd-contents', ...)\` (\`.d-contents\` is styles/utilities.css:229, the same \`display: contents\`).
  - lines 163, 165 and 173: \`make('small', 'calendar-head', ...)\` becomes \`make('div', 'd-grid justify-center items-center pad-y-sm fw-bold opacity-75', ...)\`, with the same attributes and text as before.
- \`styles/components/calendar.css\`
  - line 23: delete \`.calendar-month { ... }\`.
  - line 24: delete \`.calendar-row { display: contents; }\`.
  - line 25: delete \`.calendar-head { ... }\` (the whole rule, one line).

## Evidence (checked on master 83b9361)

- \`git grep -n -E "calendar-(month|row|head)\b"\` finds only \`core/calendar.js\` (lines 113, 162, 163, 165, 170, 173) and \`styles/components/calendar.css\` (lines 23 to 25). No other file uses them, so deleting the three rules leaves nothing without a rule.
- \`small\` as a label element: \`git grep -n "'small'" core/calendar.js\` shows the three lines above; no other use of \`calendar-head\`.

## Exact steps

1. Print the references: \`git grep -n -E "calendar-(month|row|head)\b" -- core lib scripts markup tests docs styles\`. Expected: only the lines above. Stop if others appear.
2. Make the edits above.
3. Run \`git grep -n -E "calendar-(month|row|head)\b"\`. Expected: no output.
4. Run \`npm test\`. Expected: exit 0.
5. Run \`npm run e2e -- --trace off tests/e2e/calendar*.spec.mjs\`, or the calendar spec's name on master. Expected: pass at 375, 768 and 1280, light and dark. Keep the screenshots; the weekday labels should look the same as before.

## Done when

- The edits are made, steps 3 to 5 pass, and the PR body names each command and its output, says whether \`weekNumbers\` can change, and shows one before and one after screenshot of the labels.
- The PR body says "Closes #1352".
