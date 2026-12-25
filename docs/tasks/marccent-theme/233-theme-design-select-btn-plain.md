# Task 233: Give the theme design select the existing .btn-plain reset
Status: open
Repo: marccent-theme
Issue: marccent-theme#1366
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: Marcos, 2026-12-24, typed: "yes add .btn-plain" (answer A). The screenshot check is in /mnt/project-files/audit/btn-plain-2026-12-24/: on master the select has the same computed padding, background, border and font with and without .btn-plain, so the look does not change.
MDN page checked: not needed for this question (CSS reset only); Code will check the select's padding in MDN before the change if Marcos says yes.

## Goal

Approved by Marcos (answer A). The screenshots show no look change on the select, so the class is added for consistency with the other generic resets, not to fix anything.

The design select's own rule repeats five declarations of `.btn-plain`: `background: none`, `border: 0`, `color: inherit`, `font: inherit`, `cursor: pointer`. Replace the rule with the existing generic on the element, if Marcos approves. Nothing renders differently.

## Files

- `core/design-cards.js` (line 84): the `<select ... class="theme-design-select" ...>` gets `btn-plain` added: `class="btn-plain theme-design-select"`. Change nothing else on that line.
- `styles/components/theme-editor.css` (lines 28-34): delete the rule `.theme-design-select { background: none; border: 0; color: inherit; font: inherit; cursor: pointer; }`. Keep `.theme-design-select option` (line 21).

## Evidence (checked on master 9df8124)

- `git grep -n "theme-design-select" -- core lib scripts markup tests styles docs` finds `core/design-cards.js:84`, `styles/components/theme-editor.css:21` and `:28`.
- `.btn-plain` (base/base.css:117-128) is the generic reset for buttons. It is not written for `<select>`; its `padding: 0` and `text-align: inherit` are the two lines that can change the look.

## Exact steps (only after Marcos answers A)

1. Print the references (above). Expected: the three lines. Stop if others print.
2. Take a screenshot of the design select at 375, 768 and 1280 px, light and dark, before the change.
3. Make the two edits above.
4. Take the same screenshots after the change. Compare them. If any pixel differs in the select, stop and report it; do not change the screenshots' expected result.
5. Run `npm test`. Expected: exit 0.
6. Run `git grep -n "theme-design-select"`. Expected: the two `core/design-cards.js` and `theme-editor.css` option lines only.

## Done when

- Marcos answered A, the screenshots match, `npm test` passes, and the PR body names each command, its output and says "Closes #1366".
- If Marcos answers B: close this task and issue #1366 without a PR.
