# Task 146: Rating and Stars to plain JS, delete rating.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: none on task 073 (done, #956). Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Rating.js exports Rating and Stars (Stars is part of Rating; settings has no Stars entry of its own, so check the markup first). Write `define('rating', ...)` and delete components/ui/rating.js.

## Steps
1. Read components/ui/rating.js and the Rating entry in markup/settings.json.
2. Port the behavior: the value is shown as stars, the reader hears the value, and a click or key sets it (if the React file does that). Keep the same classes.
3. Add a Rating case to markup/cases.json and tests/e2e/rating.spec.mjs.
4. Removal scan: `grep -rn "rating\|Rating\|Stars" components lib core scripts tests markup docs` and list every hit.
5. Delete components/ui/rating.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/ui/rating.js`: `git grep -n -E "ui/rating\.js|from '\./rating'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/ui/rating.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/ui/rating.js`. Done only when the scan is clean and the PR is merged.

## Status (moved 2026-12-24)

Status moved from the removed VANILLA-MIGRATION.md (2026-12-24): components/ui/rating.js is gone. No core setup for rating exists (only the server renderer in scripts/markup-renderers/data.mjs). Code decides whether a define('rating') is needed (native radios may be enough, task 014). Stays open until decided.
