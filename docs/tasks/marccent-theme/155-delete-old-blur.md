# Task 155: delete the old Blur component (first of the Blur and Goo steps)
Status: open
Repo: marccent-theme
Issue: none yet (create one, label `code`, `project: marccent-theme`, 1.0 milestone; it is a removal)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none. Runs first; task 156 and 157 wait for this one.
Needs Marcos: none (decided by Marcos, typed 2026-12-13 and 2026-12-14: delete the old Blur, rename Goo to blur)

## Why

Marcos decided: delete the old Blur component, then rename Goo to `blur` (task 156) and goo-digit to `blur-digit` (task 157). The old Blur's React file `components/ui/blur.js` is already deleted (PR #934, task 125). What remains of it is the vanilla setup and its markup, cases, tests and docs.

## Removal process (AGENTS.md) applies

Step 1 list (before delete), checked on master 2026-12-14. Every use of the old Blur:

1. `core/components.js` lines 220 to 230: the comment and `define('blur', ...)`. Delete those lines.
2. `markup/settings.json` line 6: the `"Blur"` entry. Delete the line (keep the JSON valid, watch the trailing comma).
3. `markup/cases.json` line 672: the `"blur": [ ... ]` key with its cases. Delete the key.
4. `markup/reference.json` line 716: the `"blur": [ ... ]` key. Regenerate it with `npm run markup` after the edits; do not hand-edit.
5. `scripts/markup-renderers/motion.mjs`: the `blur` renderer (lines around 40 to 50) and the comment on line 3 that names `ui/blur.js`. Delete the renderer and edit the comment.
6. `scripts/markup-renderers/README.md` line 25: the word `blur` in the list of keys. Remove it.
7. `tests/e2e/blur.spec.mjs`: delete the file (it checks the old Blur case).
8. Docs that name the old Blur as present (update the line, do not delete the doc): `docs/PARALLEL.md` line 50; `docs/VANILLA-HANDOUTS.md` line 27; `docs/PRODUCT-LINE.md` line 503 (historical demo list: leave it and note the change in the PR body); `docs/tasks/marccent-theme/015-vanilla-counters.md` lines 22 and 31 (say the Blur part is dropped by task 155).
9. Tickets tied to the old Blur (Hub closes them in the same round, after this PR is merged): #462 (PR), #392 (case circles), #294 (blur defect). #362 and #382 move to task 156 (the renamed goo case), not closed.

NOT the component (excluded by review, do not touch): `.overlay-blur`, `--glass-blur`, `--overlay-blur` (CSS names), `core/tag-input.js` (`'blur'` event), `lib/theme-scope.js` (`--glass-blur`), and the `blur` word in `docs/CHANGELOG.md`.

## Steps

1. Branch `claude/155-delete-old-blur` from master.
2. Do the edits in items 1 to 8 above. Paste the diff stat.
3. Run `git grep -n -w "Blur\|ui/blur\|define('blur'\|data-component=\"blur\"" -- ':!CHANGELOG.md'` and paste the output. It must print only the lines in the "NOT the component" list.
4. Run `npm run markup`, `npm run build`, `npm test`, `npm run conformance`. Paste the last line of each.
5. Open the PR with `Closes #<the issue for this task>` and `Refs #392, #294, #462`. Do not merge; Hub merges under the gate.

## Done when

- Step 3's grep is clean, the four commands pass, and the PR body lists every removed file.
