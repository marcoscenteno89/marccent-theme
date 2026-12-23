# Task 096: Queue run: calendar contrast check on master (replaces Chrome task 045)
Status: open
Repo: marccent-theme
Issue: #801
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme
Replaces: docs/tasks/chrome/045-calendar-contrast-after-752.md (superseded; Chrome does not take it)

## Goal
Run the calendar contrast check on master, after PR #752, and record the result. Playwright replaces the Chrome task.

## Steps
1. Check out the current master head (`git fetch origin && git checkout origin/master`). Record its SHA in the PR body.
2. `npm ci && npm run build && npm run cases`.
3. Playwright (Chrome channel) on http://localhost:4321/, the calendar, at widths 375, 768 and 1280, light and dark: screenshot at deviceScaleFactor 2, axe on the calendar, console errors.

## Pass when
Six of six: zero axe color-contrast violations on the calendar, zero console errors, today and the range end readable.

## Fail when
Any color-contrast violation, any console error, or unreadable calendar text: FAIL, with the detail.

## Report to
Marcos (in the PR body).
