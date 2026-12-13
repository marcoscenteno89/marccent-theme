# Task 122: delete the React files that nothing else imports (12 files)
Status: open
Repo: marccent-theme
Issue: #221 (tracking: vanilla JS only); split from task 021 on 2026-12-13
Blocked by: task 073 (#759; PRs #769, #770, #771) merged first. scripts/markup.mjs imports these files today, so deleting them before 073 breaks the build.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Delete the React files of the components whose vanilla twin is already on master and that no other React file imports. One PR. No behavior change: the vanilla `core/` setups keep the same markup.

## Files to delete (each one: confirm its vanilla twin in core/ first)

| React file | Vanilla twin on master | Imported by (after 073) |
|---|---|---|
| components/ui/blur.js | core define `blur` | none |
| components/ui/calendar.js | core define `calendar` and core/calendar.js | none |
| components/ui/clock.js | core define `clock` | none. It imports effects.js (GooDigit); removing clock.js does not touch effects.js |
| components/ui/consent.js | core define `consent` | none |
| components/ui/count-up.js | core define `count-up` | none |
| components/ui/counter.js | core define `counter` and `stopwatch` | none |
| components/ui/data-table.js | core define `data-table` | none |
| components/ui/field.js | covered by core/forms.js (task 014) | data-table.js only (deleted in this PR). Re-check with grep before deleting. |
| components/ui/file-drop.js | core define `file-drop` | none |
| components/ui/menu.js | core define `menu` | sidebar.js only (deleted in this PR) |
| components/widgets/sidebar.js | core define `sidebar` | none |
| components/ui/typeset.js | core define `typeset` | scripts/typeset.mjs imports core/typeset.js, not this file. Re-check. |

Count: 12 files (the 10 named in the decision, plus field.js and menu.js, which only these files import).

## Steps

1. Confirm the blocker is merged: `git log origin/master --oneline | grep -i "073"` shows the markup generator without React.
2. Run `grep -rn "components/ui/<name>\|components/widgets/<name>\|from './<name>'" components lib core scripts tests server` for each file in the table. The only hits allowed are the files in this table (being deleted) and their own tests. Anything else: stop and report it, do not delete that file.
3. Delete the 12 files with `git rm`.
4. Remove any `import` of them left in `core/components.js`, `react/index.js` or `lib/` (only if the import is a dead re-export; otherwise leave it for task 021).
5. Run `npm run build` and `npm test`. Paste the last 20 lines of each into the PR body.
6. Report in the PR body: the 12 files, the grep output from step 2, and the test output.

## Not in this task

- effects.js (Countdown, Parallax, Orbit): task 124.
- code.js and code-tabs.js: task 123.
- section.js, divider.js: task 125.
- palette-cards and form: task 126.
- toggle-button, expand-button: task 127.
- nav.js and popover.js: task 128.
- react/index.js, the ./react export, lib/*: task 021 (last).
