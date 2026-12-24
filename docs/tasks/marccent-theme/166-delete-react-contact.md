# Task 166: delete components/ui/contact.js (the plain-JS twin is already on master)
Status: done (2026-12-24, checked on master eeeb2b8: components/ui/contact.js and core/contact.js are gone; task 197 removed watchContact)
Repo: marccent-theme
Issue: none yet (Hub opens one with label `code`, `project: marccent-theme`, when this file merges)
Blocked by: none for the contact row. Task 144 (Icon) waits for this task, not the other way round.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme
Refs #221

## Why
`components/ui/contact.js` (React, exports `Contact`) had no owning task: task 154 did not list it, and task 165 wrongly said it would be removed by "the removal tasks in 154". Its plain-JS twin is already on master: `core/contact.js`, registered with `define('contact', watchContact)` in `core/components.js` (line 230). So this task only deletes the React file.

## Removal process (AGENTS.md, PR #869)
1. List every use: `git grep -n -E "ui/contact|from '\./contact'" -- components lib core scripts tests markup docs` (exclude CHANGELOG). Write each hit in the PR body. Known hits on master at 2026-12-15: `core/components.js` imports `./contact` (the twin, keep), `core/contact.js` names the React file in a comment (keep, or reword the comment to say the React file is deleted), the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) and `docs/tasks/marccent-theme/030-vanilla-leftovers.md` name it (keep; they are records).
2. Check that the markup case for `contact` on the cases page renders with `core/contact.js` only (`npm run cases`, then the contact case).
3. `git rm components/ui/contact.js`. Name the file in the PR body.
4. Orphan scan: run the grep from step 1 again. Clean when the only hits are `core/components.js`, `core/contact.js` and docs.
5. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`. Paste the last 20 lines of each into the PR body.

Done only when the scan is clean and the PR is merged.
