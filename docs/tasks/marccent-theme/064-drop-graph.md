# Task 064: delete Graph, every part of it, in one PR
Status: open
Repo: marccent-theme
Issue: #754 (a decision, not a bug). Decision: Marcos, 2026-12-10, "get rid of it". Logged in docs/PRODUCT-LINE.md section 9, Decisions. Marcos has asked for this more than once; this task is the complete list.
Blocked by: none
Needs Marcos: none
Branch base: master
Give to: queue (Code in marccent-theme). Run first in the queue order.

## Goal
After this PR, no Graph code, CSS, markup, test or case exists on master. The only "graph" words left are unrelated ones (for example `SourceGraphic` in SVG filters). The old code stays in git history: the parent of this PR's merge commit is the way back (docs/wishlist-components.md says the same).

Do not touch PR #301 or PR #303. Task 055 handles #301's Graph parts; Hub closes #303.

## Every file that holds Graph on master (checked by Hub, 2026-12-13)
Delete these whole files:
- `components/visuals/graph.js` (React Graph)
- `core/graph.js` (vanilla setupGraph)
- `styles/components/graph.css`
- `tests/e2e/graph.spec.mjs`

Edit these files:
- `components/visuals/canvas.js`: remove the import of `Chart` only if nothing else in the file uses it; remove the `Graph` function (line 41 to 58, its comment included), `GraphCanvas` (line 61), and `GraphCanvas` and `Chart` from the export (line 77). Fix the header comment (line 11, "wrapper (Graph)") so it is true.
- `core/canvas.js`: remove the `Chart` class and its doc comment (about line 726 to 783) and `Chart` from the export (about line 784). Remove the header sentence "The stock chart is one too (Chart)." (about line 12). Keep `Animation` and everything the other backgrounds use. Before you delete any other helper, run `git grep -n <name>` and remove it only if nothing else uses it.
- `core/components.js`: remove line 3 (`import { setupGraph } from './graph';`), and lines 122 and 123 (the comment and `define('graph', setupGraph);`).
- `styles/components.css`: remove line 22 (`@import "./components/graph.css";`).
- `scripts/markup.mjs`: remove the `graph:` render entry and its comment (lines 163 to 174, through its closing `},`). Check the file still parses (`node --check scripts/markup.mjs`).
- `scripts/conformance.mjs`: remove `'graph'` from the list on about line 244.
- `markup/cases.json`: remove the top-level `"graph": [ ... ]` key (about line 1731). Keep the JSON valid.
- `markup/reference.json`: remove the top-level `"graph": [ ... ]` key (about line 1932). Keep the JSON valid.
- `markup/settings.json`: remove the `"Graph": {...}` entry (line 33). Keep the JSON valid.
- `markup/coverage-gaps.json`: remove the object whose `"component": "graph"` (about lines 39 to 43). Keep the JSON valid.
- `components/theme/hoc.js`, line 61: change `"blob", "graph"…` to `"blob", "fire"…`.

Docs that name Graph as live (update the row or sentence to say "dropped 2026-12-10, task 064"; do not rewrite history):
- `docs/REACT-CLASSIFICATION.md` lines 32, 74 and 76: the Graph row says "task 064 deletes it". Mark it deleted by task 064.
- the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) line 231: remove the phrase "graph was dropped 2026-12-10, task 064" if it reads as live. Keep it as a dated note.
- `docs/specs/scene-inventory.md` line 27: change "Graph, Radar, Gauge" to "Radar, Gauge (Graph deleted by task 064)".
- Historical task files (019, 035, 047, 055, 014 chrome) keep their text. Do not edit them.

## Steps
1. Before you delete anything, run `git grep -n -i "graph" -- components core styles scripts markup tests docs/REACT-CLASSIFICATION.md docs/specs` and paste the output into the PR body.
2. Make the edits above.
3. Run `git grep -n -i "graph" -- components core styles scripts markup tests` again. The only allowed hits are unrelated words. Paste the output in the PR body.
4. Run `npm run build && npm run cases` (cases server on port 4321) and open `/` in Playwright at 1280 wide. Confirm no `section[id="graph"]` exists and no console errors appear. Paste the result.
5. Run `npm test`. Paste the summary line. If something fails that you did not touch, check whether master fails too before you change anything.

## Done when
- Every file and key in this task is gone or edited, and the greps in steps 1 and 3 show only the allowed hits.
- `npm test` passes; the cases page has no graph section.
- The PR title is `Remove Graph (task 064)`. The PR body says "Closes #754".
- CI is green. Hub reads the diff and merges. Code does not merge.
