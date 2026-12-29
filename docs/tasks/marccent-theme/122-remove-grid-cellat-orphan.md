# Task 122: remove the orphan Grid.cellAt (left behind by task 064, Graph removal)
Status: open
Repo: marccent-theme
Issue: (Hub opens it; see the PR body)
Branch base: master (after PR #874 merges, which removes Graph)
Blocked by: #874 (task 064: Graph removal). Do not start until #874 is merged.
Needs Marcos: none
Decision: task spec files stay as history and are not reworded (2026-12-29, marccent-theme#1710). Dropped items keep their names in task files, as Graph does in 064. The step 4 grep is read as code, tests and markup only; this file and 251 are its only docs hits.
Give to: queue (Code in marccent-theme)

## Why this task exists
The removal rule (docs/AGENTS.md, "Removal process") asks for an orphan scan after every removal. The scan found one orphan that Graph left: `Grid.cellAt` in lib/grid_helper.js (line 102). Its only user was the Chart class in core/canvas.js, which task 064 removes. The only other reference is its own test in tests/unit/grid_helper.test.mjs (two tests, around lines 131 to 140).

## Not in this task
- `Grid.floodFill`, `Grid.sample` and `Grid.neighbors` have no product user. Their only users are tests. They were orphans before Graph, so they are not part of this task. Hub lists them in a follow-up for Marcos to decide (keep as a helper, or remove).
- `Grid` itself stays: components/ui/board.js uses it.

## Steps
1. `git grep -n "cellAt" -- components core lib scripts markup tests docs` and paste the output in the PR body. Expected: lib/grid_helper.js and tests/unit/grid_helper.test.mjs only. Anything else means stop and report.
2. Delete the `cellAt(x, y, width, height)` method in lib/grid_helper.js and its doc comment.
3. Delete the two tests `Grid.cellAt: ...` in tests/unit/grid_helper.test.mjs.
4. `git grep -n "cellAt"` again. Paste the output (expected: nothing).
5. `npm test`. Paste the summary line.

## Done when
- The grep in step 4 is empty, `npm test` passes, and the PR body says "Closes #<the task 122 issue>".
- CI is green. Hub reads the diff and merges. Code does not merge.
