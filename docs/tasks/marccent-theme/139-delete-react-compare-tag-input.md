# Task 139: delete the React compare.js and tag-input.js (the vanilla twins are on master)
Status: open
Repo: marccent-theme
Issue: #262 and #264 (both closed by this task's round, with comments naming it); PR #440 closed as superseded
Branch base: master
Give to: Code in marccent-theme
Blocked by: none (core/compare.js and core/tag-input.js are on master; tag-input's define is in core/components.js from PR #870)
Needs Marcos: none

## Why

Both React files still exist on master and no removal task names them (task 125 and 126 list other leaf files). Removing React goes before 1.0 (AGENTS.md, 2026-12-14). Their plain-JS twins are already on master:
- `core/compare.js` (Compare)
- `core/tag-input.js` (TagInput), registered as `define('tag-input')` in `core/components.js`

## Removal process (AGENTS.md) applies

1. Before delete: list every use. Run `git grep -n -i "compare"` and `git grep -n -i "tag-input\|TagInput"` over the repo (code, markup, styles, scripts, tests, docs, tasks, todo), and search open issues and PRs with `gh api`. Paste the list into the PR body. Anything not on the list is not removed.
2. Removal names every file: `components/ui/compare.js`, `components/ui/tag-input.js`. Shared files (`core/components.js`, `scripts/markup.mjs`, `markup/*.json`, `styles/`, `tests/`) are edited, with the lines given in the PR body. A React import of either file is replaced by the twin, or the line is removed when it is only the old export.
3. After delete: orphan scan. `git grep -n "components/ui/compare\|components/ui/tag-input"` must print nothing. Close or scope each related ticket with a comment that names the removal.
4. Done only when the scan is clean and the PR is merged.

## Steps

1. Branch `claude/139-delete-react-compare-tag-input` from master.
2. Run the before-delete list (step 1 above) and paste it.
3. Make the edits named in the list. For each import of the React file, use the vanilla twin on master. If a use has no twin, stop and write it in the PR body; do not guess.
4. Delete the two files. Run the orphan scan and paste its output.
5. Run `npm test`, `npm run conformance`, `npm run build`. Paste the last line of each.
6. Playwright at 375, 768 and 1280 px for the compare and tag-input cases (no login), light and dark, axe serious and critical. Record in the PR body.
7. Open the PR with `Closes #262` and `Closes #264` in the body. Do not merge.

## Done when

- Both React files are deleted, the orphan scan is clean, and the tests pass, with the output in the PR body.
