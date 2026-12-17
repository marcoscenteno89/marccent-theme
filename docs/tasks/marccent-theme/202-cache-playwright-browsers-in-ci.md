# Task 202: cache the Playwright Chromium download in the CI e2e job

Status: open
Repo: marccent-theme
Issue: none (Hub writes the issue after this docs PR merges)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal
The `e2e` job in `.github/workflows/ci.yml` runs `npx playwright install --with-deps chromium` on every run, with no cache. Cache the browser download so later runs skip it. Test behavior must not change.

## Files
- .github/workflows/ci.yml (the `e2e` job only)

## Exact steps
1. Create branch `claude/202-cache-playwright` from master.
2. In the `e2e` job, add a step before `npx playwright install`:
   - `actions/cache@v4` with `path: ~/.cache/ms-playwright`, and `key: playwright-${{ runner.os }}-${{ hashFiles('package-lock.json') }}`.
3. Make the install step run only when the cache missed: add `if: steps.cache-playwright.outputs.cache-hit != 'true'` to the install step, and give the cache step `id: cache-playwright`.
   Note: `--with-deps` installs OS packages too; keep `--with-deps` in the install step so a cache hit still has OS deps on a fresh runner (if a cache hit fails on a missing system library, report the run and stop).
4. Do not change the `check` job, the trigger, or any test.
5. Run `npm test`. Paste the last lines.
6. Open the PR. Body starts with `Closes #N` once the issue exists.

## Checks
- In CI: the first run shows the install step running; a second run on the same lockfile shows `cache-hit` true and the install step skipped.
- The e2e job passes on both runs.

## Done when
Two CI runs on the same lockfile show the cache hit and the install skipped, and both e2e runs pass.

## Notes
Task 196 owns the duplicate branch-push runs and is separate. Measured locally: the full e2e suite took about 55 minutes on a 4-core box, so CI time matters. Found by the 2026-12-17 audit.
