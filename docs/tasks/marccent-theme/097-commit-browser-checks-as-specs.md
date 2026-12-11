# Task 097: Commit the no-login browser checks as Playwright specs in tests/e2e so CI runs them
Status: open
Repo: marccent-theme
Issue: #802
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme

## Goal
The browser checks in tasks 080 to 096 run by hand today. Commit them as Playwright specs under `tests/e2e/`, so CI runs them on every PR and the queue agents only need to read the result.

## Steps
1. Add one spec per cases-page check: `tests/e2e/browser-checks/<name>.spec.mjs`. Each spec opens the cases page, sets the width (375, 768, 1280) and the colour scheme (light, dark), runs axe, and fails on any axe violation or console error.
2. Start with the calendar (task 096 is the master check): its spec is the first one.
3. Add the new specs to the existing e2e script in `package.json`. Do not remove or skip existing tests.
4. Run `npm test` and the new specs; record the output in the PR body.

## Pass when
The new specs pass on master and on one open PR head, and `npm test` is green.

## Fail when
Any existing test is skipped or changed to pass. Any new spec that fails on master without a tracked issue.

## Report to
Marcos (in the PR body).
