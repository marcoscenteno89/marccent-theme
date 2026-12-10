# Task 064: delete Graph (the React component, its canvas Chart and its CSS)
Status: open
Repo: marccent-theme
Issue: none (a decision, not a bug). Decision: Marcos, 2026-12-10, "get rid of it". Logged in docs/PRODUCT-LINE.md section 9, Decisions.
Blocked by: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Graph is gone from the theme. Delete the React Graph, the vanilla `Chart` class it is the only user of, and the CSS and lists that name Graph. Nothing else changes. The old code stays in git history: the last commit that still has it is the parent of this PR's merge commit, and that is the way back if Graph is ever wanted again (see docs/wishlist-components.md).

Do not touch PR #301 or PR #303 (task 055 and the Chrome task handle #301; #303 is closed by Hub).

## Steps

1. Show what uses Graph before you delete anything. Run from the repo root and paste the output into the PR body:
   `git grep -n -E "Graph|graph|Chart" -- components core styles scripts markup tests`
   Expected on master: the lines named in steps 2 to 8. Anything else that shows up is a reason to stop and write it in the PR body before you delete it.
2. Delete `components/visuals/graph.js`.
3. `components/visuals/canvas.js`:
   a. Remove `Chart` from the import list at the top (line 5).
   b. Remove the `Graph` function (the comment `// Graph: a Chart on a withThemeCanvas canvas...` and the function, about lines 41 to 59).
   c. Remove the line `const GraphCanvas = withThemeCanvas(Graph, ...)` (about line 61).
   d. Remove `GraphCanvas` and `Chart` from the export list (about line 77).
   e. In the file's header comment (about line 11), remove the words "wrapper (Graph) since it also takes a ticker" and keep the rest of that sentence correct. Re-read the comment and make it true for what is left.
4. `core/canvas.js`:
   a. Remove the `Chart` class and its doc comment (the comment starting `Chart: the stock chart` at about line 726, through the closing brace of `class Chart extends Animation`, about line 783).
   b. Remove `Chart` from the export on about line 784.
   c. In the header comment (about line 12), remove the sentence "The stock chart is one too (Chart)."
   d. Before you delete any helper constant or function, check it: remove it only if `git grep` shows that nothing else in the repo uses it. Keep `Animation` and everything it needs, because the other backgrounds use them.
5. Delete `styles/components/graph.css`. In `styles/components.css`, remove the line `@import "./components/graph.css";` (about line 22).
6. `scripts/conformance.mjs`: remove `'graph'` from the `block` list in `ROOTS` (about line 244).
7. `markup/coverage-gaps.json`: remove the object whose `"component": "graph"` (about lines 39 to 43). Keep the JSON valid.
8. `components/theme/hoc.js`, about line 61: the `opts.name` example reads `"blob", "graph"…`. Change it to `"blob", "fire"…`.
9. Run `git grep -n -i "graph" -- components core styles scripts markup tests` again. The only allowed hits are the words "graph" in unrelated text (for example `SourceGraphic` in SVG filters in goo.js and blur.js). Paste the output into the PR body.
10. Run `npm test`. Paste the summary line. No Chrome check is needed: master has no Graph case, so no page changes. If `npm test` fails on something you did not touch, check whether master fails too before you change anything.

## Not in this task

- The Graph part of PR #301 (`core/graph.js`, `tests/e2e/graph.spec.mjs`, the Graph cases). PR #301 is rebased by task 055, which removes those parts there.
- PR #303 (closed by Hub).
- Historical task files (035, 019 and others) keep their text. Only the lines named in this task are changed.

## Done when

- Steps 1 to 10 are done, with the outputs pasted into the PR body.
- The PR body says "Closes nothing" (there is no issue). Its title is `Remove Graph (task 064)`.
- The PR is open and CI is green. Hub merges it after reading the diff. Code does not merge.
