# Task 201: remove the duplicate utility rules and component classes that repeat a utility

Status: open
Repo: marccent-theme
Issue: none (Hub writes the issue after this docs PR merges)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal
Remove duplicate CSS that changes nothing. Two kinds are in the current `npm run css-duplicates` output:
1. The same rule twice in `styles/utilities.css` (`.pe-none` at lines 233 and 274; `.pe-auto` at lines 234 and 275).
2. Component classes whose declarations match a utility (`class-duplicates-utility`): `.calendar` = `.content-start`, `.menu-dropdown` = `.position-relative`, `.menu-link-text` = `.d-grid`, `.menu-vertical` = `.content-start`, `.orbit-hub` = `.w-50`.

## REMOVAL PROCESS (docs/AGENTS.md, PR #869)
Before deleting any class, list every use: markup (`markup/reference.json`, the renderers in `markup/`), components (`components/`, `core/`), cases (`scripts/cases.mjs`, `tests/e2e`), CSS (`styles/`), docs and tasks.
For each class: read both rules side by side first (2026-12-09 rule). Delete the component class only if its declarations are the same as the utility AND the markup can use the utility class with the same result. If the class is used in a way the utility does not cover (a different selector, a state), do not delete it: report it.

## Files
- styles/utilities.css (delete the second `.pe-none` and second `.pe-auto` rule; keep the one whose comment explains the use)
- the component CSS file for each class in item 2 (find it with `grep -rn "\.calendar\b" styles/`)
- markup/ renderers and components only where the class name appears in their output

## Exact steps
1. Create branch `claude/201-duplicate-utility-rules` from master.
2. Run `npm run css-duplicates > before.txt` and paste the relevant lines in the PR body.
3. Delete the duplicate `.pe-none` and `.pe-auto` rule (keep one).
4. For each class in item 2, list every use with grep and paste the list in the PR body. Delete only the ones that pass the removal check.
5. Run `npm test` and `npm run css-duplicates`. Paste both outputs.
6. Open the PR. Body starts with `Closes #N` once the issue exists.

## Checks
- `npm run css-duplicates` shows none of the listed `class-duplicates-utility` or duplicate `.pe-*` findings.
- `npm test` passes.
- e2e for calendar, menu and orbit passes at 375, 768 and 1280.

## Done when
The duplicates are gone, every removed class is listed with its uses in the PR, and the PR is open.

## Notes
If one of the five classes in item 2 has a use the utility does not cover, keep that class and write the reason in the PR. Do not guess. Found by the 2026-12-17 optimization audit; task 009 owns the script.
