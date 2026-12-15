# Task 169: PR #425 merged with master, then its browser check is re-run
Status: open
Repo: marccent-theme
Issue: #1019 (labels `code`, `project: marccent-theme`)
Branch: agentq/issue-212 (PR #425's own head branch, head dd73920)
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme

## Why
PR #425 is dirty against master. The check on PR #425 found a color-contrast violation at 768 (`#stars > h2 .opacity-75`), light and dark. The question is whether this PR caused it, so the PR must be checked again on top of current master. The `.menu-fold` violation is a separate ticket (#1014), not part of this task.

## Steps
1. `git fetch origin && git checkout agentq/issue-212`.
2. `git merge --no-edit origin/master`. Never force-push and never rebase.
3. Push: `git push origin HEAD`. Record the new head SHA.
4. `npm ci && npm run build && npm run cases` (the cases server runs on port 4321).
5. Playwright, no login, at 375, 768 and 1280, light and dark: screenshot at deviceScaleFactor 2, axe on the page, count violations per impact, record console errors.
6. Run the same check on `origin/master` at the same widths, so both are compared.

## Pass when
- Zero `serious` and zero `critical` axe violations on the new head at all six combinations, and zero console errors.
- The `#stars > h2 .opacity-75` violation is either gone, or present on master too (then it is not this PR's).

## Report to
The PR body of #425 (heading `Browser check, after master merge`): the new head SHA, PASS or FAIL per combination, axe counts by impact, the master comparison, screenshot names.
