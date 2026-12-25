# Task 022: APG keyboard tests for radialMenu and tagInput
Status: open (unblocked 2026-12-24: task 021 is done on master)
Repo: marccent-theme
Issue: marccent-theme#339
Blocked by: task 021 (merged)
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Task 006 requires an APG keyboard test for each component type in `markup/cases.json` that has an APG pattern (`docs/TESTING.md` section 3a, source 3). Two types have no agreed pattern, so their tests cannot be written yet: `radialMenu` and `tagInput`. This task writes their tests once Marcos has chosen the pattern for each.

## Decided (Marcos, 2026-11-29)

- `radialMenu`: Menu Button (`menu-button`). Recorded in PRODUCT-LINE.md section 9, Decisions.
- `tagInput`: Combobox (`combobox`). Recorded in PRODUCT-LINE.md section 9, Decisions.

Start this task after task 006 (PR #183) has merged, because it uses the harness that 006 builds. The options below are kept for the record.

## Options (as written before the decision)

- `radialMenu`: (a) Menu Button (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/): Enter or Space opens, arrow keys move, Escape closes and returns focus to the button. Hub recommends (a), because a radial menu is a set of actions opened from one button.
- `tagInput`: (a) Combobox with a listbox of suggestions (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/): arrow keys move through suggestions, Enter adds a tag, Backspace removes the last tag. Hub recommends (a) when the field offers suggestions. (b) Plain input with no pattern: the PR body must say so, and the test covers only Enter and Backspace.

## Steps (after the decision)

1. Write one test per pattern (menu-button for radialMenu, combobox for tagInput), named in its title, for example `apg menu-button: arrow keys move between items` in `tests/e2e/radial-menu.spec.mjs` and `tests/e2e/tag-input.spec.mjs`.
2. Each test runs on the cases page at all three widths and both colour schemes, through `checkComponent` as the other spec files do, and adds the keyboard steps.
3. Remove both types from the "not done" list in the PR body of task 006 and list the pattern used for each.

## Checks

- `npm run e2e -- --trace off` passes for both spec files, with the counts in the PR body.
- `npm test` passes.

## Done when

- Both types have the APG tests named in their pattern, and the PR body says which pattern each follows.
- Task 006's carve-out (its Done-when list) is closed, with the link to this task's PR.

## Queue note (Hub, 2026-12-01)

Queued behind the vanilla JS migration (Marcos, 2026-12-01: "give vanilla js priority"). Resume only after task 021 merges. Hub changes this Status line. Task 022: the tagInput test also waits for the tagInput vanilla twin (see the issue on unassigned React components); the radialMenu part can run after 021.
