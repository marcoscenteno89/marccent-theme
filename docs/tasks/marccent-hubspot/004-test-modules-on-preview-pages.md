# Task 004: Test generated modules on preview pages
Status: blocked
Repo: marccent-hubspot
Issue: none
Branch base: master
Give to: Code in marccent-hubspot
Blocked by: none (blocked by task 002 and task 003 of this repo)
Needs Marcos: H4 in docs/adapters/hubspot.md section 5 (demo domain)

## Goal
Render each generated module on a local preview page, and check it at three widths, light and dark, with axe, following marccent-theme's docs/TESTING.md.

## Files
- Create: tests/modules.spec.mjs in marccent-hubspot.
- Read: markup/cases.json of the pinned marccent-theme tag.

## Exact steps
1. For each case in markup/cases.json of the pinned tag, render its module with the values from the case (a static HTML page, no HubSpot account needed).
2. Write a Playwright test that loads each page at 375, 768 and 1280 widths, in light and dark. Run axe-core. Fail on any serious or critical violation.
3. Also check the page with JavaScript disabled: every text and link is visible.
4. Run `npx playwright test --trace off`. Commit, push, open a PR.

## Checks
- `npx playwright test --trace off` exits 0.
- The PR body lists the test count and the axe result for each width.

## Done when
All module cases pass the checks above on the PR's head commit. Chrome or Playwright PASS is recorded in the PR body (WORKING.md, "Browser verifier").

## Notes
Browser verification of HubSpot's own preview is not part of this task; it needs a HubSpot login and is a separate Chrome step (task file to be written then).
