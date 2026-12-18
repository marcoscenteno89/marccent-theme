# Task 168: PR #990 (accordion removal) carries only the accordion change
Status: open
Repo: marccent-theme
Issue: #1018 (labels `code`, `project: marccent-theme`)
Branch: claude/141-accordion-vanilla-remove (PR #990's own head branch)
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme

## Why
PR #990 is based on master now. Its head still carries the toast commits from PR #989 (closed), and master already has the toast change from #986 and #1004. So the PR's diff against master also re-applies toast files: `core/toasts.js`, `core/components.js`, `markup/cases.json`, `markup/coverage-gaps.json`, `markup/reference.json`, `tests/e2e/toast.spec.mjs`, `lib/context.js`, `scripts/markup-renderers/overlays.mjs`.

## Steps
1. `git fetch origin && git checkout claude/141-accordion-vanilla-remove`.
2. `git merge --no-edit origin/master`. Never force-push and never rebase this branch.
3. Remove every toast change that master already has. Keep only the accordion removal: `components/ui/accordion.js` deleted, plus any markup line that names the React Accordion. Check the result with `git diff --stat origin/master...HEAD`: the only files left should be `components/ui/accordion.js` and the accordion lines in `scripts/markup-renderers/overlays.mjs` (if any).
4. Run the removal scan from task 141 (`git grep -n -E "ui/accordion|from '\./accordion'" -- components lib core scripts tests markup docs`), list every hit in the PR body.
5. `npm ci && npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.
6. `git push origin HEAD`. Wait for e2e on the new head.

## Pass when
- `git diff --stat origin/master...HEAD` shows only the accordion files.
- Every check on the new head is success, and the PR is mergeable clean.

## Report to
The PR body of #990 (heading `Restack on master`) and issue #1018.
