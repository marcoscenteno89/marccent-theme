# Task 199: delete core/swipe-row.js (no importer left)

Status: open
Repo: marccent-theme
Issue: marccent-theme#1092
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: Marcos, 2026-12-17 (typed, then the card "Delete core/swipe-row.js, or wire it in to replace Swiper?" closed as "Delete the file"): "i think we can get rid of it, i plan on using full swipper functionality". Keep Swiper.

## Facts (checked on origin/master, 2026-12-17)
- core/swipe-row.js has no importer anywhere in core, components, lib, scripts, tests or markup.
- Its header says the palette squares in the mini editor are its first use. That is not the case now: the palette squares use Swiper through core/slider-pager.js (connectPager reads Swiper's snapIndex and snapGrid).
- The React mini editor (components/theme/mini-editor.js) never imported it. Its vanilla root is setupMiniThemeEditor in core/theme-editor.js (ring only).
- The file is therefore an unused helper that replaces Swiper for the palette squares, if Marcos chooses that.

## Options (Marcos decides)
- Delete: removal process below, then delete. Recommended.
- Wire in: rewrite connectPager and the palette squares to use it, and reverse the 2026-12-06 decision to keep Swiper.
- Keep: no change.

## Original goal (delete option)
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
