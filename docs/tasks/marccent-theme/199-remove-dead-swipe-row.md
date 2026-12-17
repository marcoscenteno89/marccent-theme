# Task 199: delete core/swipe-row.js (no importer left)

Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1092
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 098 (the vanilla mini theme editor, core/mini-theme-editor.js, which is the first planned user of swipeRow)
Needs Marcos: none
Decision: none

## WITHDRAWN (2026-12-17 correction): do not delete
The first version of this task was wrong. Checked on origin/master (git show, log and grep):
- The React mini editor (components/theme/mini-editor.js) never imported core/swipe-row.js. Its imports were ModeToggle, GlassToggle, ThemeReset, PaletteSwatches and DesignSelect.
- The file's own header says swipeRow is for the palette squares in the mini editor, a vanilla version that task 098 still plans. It is the planned helper for that component, not a leftover.
- The React mini editor itself was deleted in be03508 (task 161). No vanilla mini editor exists yet (core/mini-theme-editor.js is absent).
So the file is an unused helper waiting for its consumer. Keep it. Re-check this task after task 098 lands; if 098 drops the palette squares, delete the file then.

## Original goal (withdrawn)
Delete `core/swipe-row.js`, which nothing imports any more. Its only user, the mini editor, was removed by task 161 (PR #980). This is removal only: no behavior changes.

## REMOVAL PROCESS (docs/AGENTS.md, PR #869)
Before deleting, list every use. Hub's scan on master at 9dc23d4 (2026-12-17):
1. `core/swipe-row.js`: the whole file (exports `swipeRow`). DELETE.
2. `grep -rn "swipe-row\|swipeRow" --exclude-dir=node_modules --exclude-dir=dist .` returns only the file itself. No import, no markup, no case, no test, no doc.
3. `core/index.js` and `package.json` exports do not name it.
Re-run the grep in your branch. If it finds any use other than the file itself, stop and report it: do not delete.

## Files
- DELETE: core/swipe-row.js

## Exact steps
1. Create branch `claude/199-remove-swipe-row` from master.
2. Re-run the grep above. Paste its output in the PR body.
3. `git rm core/swipe-row.js`.
4. Run `npm test`. Paste the last lines of its output in the PR body.
5. Open the PR. Body starts with `Closes #N` once the issue exists.

## Checks
- `grep -rn "swipe-row\|swipeRow" --exclude-dir=node_modules --exclude-dir=dist .` prints nothing after the delete.
- `npm test` passes.

## Done when
The file is gone from master, the grep is empty, and the PR is open with the output pasted.

## Notes
Found by the 2026-12-17 optimization audit, then withdrawn after the correction above. The first finding wrongly said the mini editor was its only user.
