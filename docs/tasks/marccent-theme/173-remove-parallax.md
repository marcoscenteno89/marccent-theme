# Task 173: remove the vanilla Parallax component (core/parallax.js) and everything that names it
Status: cancelled (Marcos, 2026-12-17)
Repo: marccent-theme
Issue: #1031 (labels `code`, `project: marccent-theme`)
Blocked by: none. Checked on master 5a4deec (2026-12-18): components/visuals/effects.js is already gone (GitHub returns 404), so the old PR #937 block is stale. Do not wait for PR #937; it is a stale PR for Marcos to decide (see task 127).
Needs Marcos: none (Marcos chose removal on 2026-12-16; PRODUCT-LINE.md section 9 has the decision line)
Branch base: master
Give to: Code in marccent-theme

## Cancelled
Marcos decided on 2026-12-17 that Orbit, Countdown and Parallax functionality must stay. Parallax is not removed. Keep the vanilla core/parallax.js and everything in the table above. Issue #1031 is to be closed as cancelled by Marcos (he types the close). Removal process (AGENTS.md, PR #869): this task removes nothing, so the scan is not needed. If a Parallax removal is wanted later, a new task must be written, and it must start from a fresh scan.

## Goal
Parallax (the plain-JS component `data-component="parallax"`) is removed. Nothing else is removed. Scenery is already gone (PR #920).

## What stays (do NOT remove)
- The divider's parallax scroll mode: `data-scroll="parallax"` on dividers (core/divider.js, lib/divider-shapes.js, styles/components/divider.css lines 21 to 22, markup/dividers.json, scripts/markup-renderers/layout.mjs lines 168 to 178). It is a divider setting, not the Parallax component.
- core/motion.js (`reducedMotion`), used by core/orbit.js.

## Removal process (AGENTS.md, PR #869)
Before deleting, list every use. Hits on master at 2026-12-16 (`git grep -n -i parallax -- components lib core scripts tests markup styles`):

| File | Lines | Action |
|---|---|---|
| core/parallax.js | whole file | `git rm` (it also exports `reducedMotion`, which is re-exported from motion.js; no other importer) |
| core/components.js | 26 (`import { watchParallax } from './parallax';`), 248 (comment), 249 (`define('parallax', ...)`) | delete all three lines |
| core/motion.js | 2 (comment names "Orbit, Parallax") | reword the comment to name Orbit only; no code change |
| markup/settings.json | the "Parallax" entry (line 48) | delete the entry; keep the file valid JSON |
| markup/cases.json | the `"parallax": [` block (line 1482) | delete the block |
| markup/reference.json | the `"parallax": [` block (line 1582) | do NOT edit by hand: run `npm run markup` after the removal |
| scripts/markup-renderers/motion.mjs | line 4 (comment), lines 67 to 68 (the comment and the `parallax:` renderer) | delete both lines |
| scripts/markup-renderers/README.md | line 28 (list that names `parallax`) | remove the word |
| styles/base/animations.css | lines 166 to 167 (`/* PARALLAX ... */` comment and `.parallax` rule) | delete both lines |
| tests/e2e/parallax.spec.mjs | whole file | `git rm` |

Line numbers above were re-checked on master 5a4deec (2026-12-18). Older numbers (27, 251, 252, 1363, 1535, 66 to 67) were stale.

Other repos (scan 2026-12-18, code search on each repo's default branch; the search index may miss files, so re-grep before you rely on it):
- marccent-blocks: `src/blocks/parallax/` (block.json, index.js, render.php) and `src/runtime/islands/parallax.js` use the theme's Parallax (render.php calls the island `parallax`). These are NOT removed by this task. They are a downstream dependent: marccent-blocks needs its own issue after this removal (core first, rule 7). Hub files it when this task merges.
- marccent-wp, marccent-content, marccent-patterns, marccent-kits, django-marccent: no hit in code search.

Docs that name it are updated by the docs PR, not here.

## Steps
1. Run the scan: `git grep -n -i "parallax" -- components lib core scripts tests markup styles`. Write every hit in the PR body. Every hit must be in the table above or in "What stays". Any other hit: stop and say so in the PR body.
2. Make the edits in the table. Use `git rm` for the two deleted files.
3. Run `npm run markup` (this regenerates markup/reference.json without the `parallax` key). Then `npm run markup -- --check`.
4. Orphan scan: run the grep from step 1 again. Clean when the only hits are the "What stays" files and docs.
5. `npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.
6. Push. Wait for every check (e2e included) to be success on the new head.

## Pass when
- The orphan scan shows only the "What stays" files.
- `npm test` and `npm run markup -- --check` pass.
- The divider cases still render (their cases are in markup/dividers.json and on the cases page).

## Report to
The PR body (heading `Removal scan`) and issue #1031.
