# Task 167: restack PR #989 on master (merge master in, then e2e)
Status: open
Repo: marccent-theme
Issue: #1002 (labels `code`, `project: marccent-theme`)
Branch: PR #989's own head branch (claude/043-toast-effects-cases). Work on that branch; do not create a new one.
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme

## Why
PR #986 (task 043, toast cases) was merged to master by squash on 2026-12-15 (commit 7bef5af). PR #989 (task 043's toast chain, head 99fb75f) was then retargeted to master, and it is now dirty: its branch still carries #986's original commits, so the two histories conflict. Its base on GitHub is master now.

## Steps
1. In your marccent-theme checkout: `git fetch origin && git checkout claude/043-toast-effects-cases` (confirm the name first with `gh api repos/marcoscenteno89/marccent-theme/pulls/989 --jq .head.ref`).
2. `git fetch origin master && git merge --no-edit origin/master`. Resolve conflicts by keeping the master side for the files #986 already changed (`core/components.js`, `core/toasts.js`, `markup/cases.json`, `markup/reference.json`, `markup/coverage-gaps.json`, `scripts/markup-renderers/overlays.mjs`, `tests/e2e/toast.spec.mjs`) and keeping only what #989 adds on top. If a conflict is not obvious, stop and say so in the PR body.
3. Never force-push and never rebase this branch.
4. `npm ci && npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.
5. Push `git push origin HEAD` and wait for e2e on the new head. Report the new head SHA on #989 and to the coordinator.

## Pass when
- #989 is mergeable clean on the new head and every check run is success (e2e included).
- The PR's diff against master is only what #989 adds (`components/ui/toast.js` deleted and its toast setup kept, per the PR body).

## Report to
The PR body of #989 (under a heading `Restack on master`) and the coordinator.
