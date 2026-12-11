# Task 070: Playwright runs Firefox and WebKit as well as Chromium
Status: open
Repo: marccent-theme
Issue: marccent-theme#744
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Goal

Marccent cannot promise Firefox or Safari support until CI runs the cases page in those browsers. Today `playwright.config.mjs` runs Chromium only. Add Firefox and WebKit (the Safari engine), at the same three widths, and have CI install both. Decided by Marcos on 2026-12-11 (`docs/SUPPORT-MATRIX.md`, question Q1, option B).

## Files

- `playwright.config.mjs`
- `.github/workflows/ci.yml` (the `e2e` job only)

## Exact steps

1. From master: `git checkout -b issue-744-playwright-firefox-webkit origin/master`.
2. In `playwright.config.mjs`, keep the three existing projects `phone`, `tablet` and `desktop` exactly as they are (they use Chromium).
3. Add six projects after them: `firefox-phone`, `firefox-tablet`, `firefox-desktop`, `webkit-phone`, `webkit-tablet`, `webkit-desktop`. Each has `use: { browserName: 'firefox' }` (or `'webkit'`) and the same viewport as its Chromium project (375 × 812, 768 × 1024, 1280 × 800).
4. In `.github/workflows/ci.yml`, in the job `e2e`, change `- run: npx playwright install --with-deps chromium` to `- run: npx playwright install --with-deps chromium firefox webkit`.
5. Change nothing else. Do not change any test file. Do not add `test.skip`, `fixme` or `test.fail` to any test.
6. Commit with the message `Playwright runs Firefox and WebKit as well as Chromium`. Push: `git push -u origin issue-744-playwright-firefox-webkit`.
7. Open a PR into master. Its body starts with the attribution lines the session gives, then `Closes #744`.

## Checks

- Run `npx playwright test --list | tail -3` and paste the total test count per browser project.
- Run `npm run e2e -- --trace off` and paste the final summary (passed, failed, skipped counts) and every failing test name.
- In the PR, CI check `e2e` runs and its result is pasted.

## Done when

- Nine projects exist: the three Chromium projects and the six new ones.
- CI installs Chromium, Firefox and WebKit.
- The PR says `Closes #744`.

## Notes

- Known before this task: master's `e2e` is red on the calendar contrast tests (issue #732), in Chromium. The new Firefox and WebKit runs will also show those failures if the calendar is not fixed. Do not fix the calendar here. Report which failures are calendar and which are new.
- If Firefox or WebKit fail on a test that passes in Chromium, do not skip it. Paste the failure and stop. Hub decides.
- Playwright's WebKit build runs on Linux in CI only through `--with-deps`. If the install step fails, paste its error.
