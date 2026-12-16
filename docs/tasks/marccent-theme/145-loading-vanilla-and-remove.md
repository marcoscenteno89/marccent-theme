# Task 145: Loading to plain JS, delete loading.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 163 (hoc.js, which imports Loading from ui/loading.js, is deleted there; or remove that one import from hoc.js first). Loading has no other importer on master. Task 073 is done (#956). Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Loading is React-only (kinds: spinner, ring, dots, bars, pulse, orbit, bar, flip; content). Write `define('loading', ...)` and delete components/ui/loading.js. Keep the same kinds and classes.

## Steps
1. Read components/ui/loading.js. Port its markup and the `kind` choices (markup/settings.json has the full list).
2. Add a case per kind to markup/cases.json.
3. Add tests/e2e/loading.spec.mjs: each kind renders its class; unknown kind falls back to spinner.
4. Removal scan: `grep -rn "loading\|Loading" components lib core scripts tests markup docs`. List every hit. Only the file being deleted, its test and docs may remain.
5. Delete components/ui/loading.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/ui/loading.js`: `git grep -n -E "ui/loading\.js|from '\./loading'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/ui/loading.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/ui/loading.js`. Done only when the scan is clean and the PR is merged.
