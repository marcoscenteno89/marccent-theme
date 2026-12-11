# Task 068: the release workflow runs the tests before it packs dist/
Status: open
Repo: marccent-theme
Issue: marccent-theme#742
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Goal

A tag must not ship a red build. Today `.github/workflows/release.yml` runs `npm ci` and `npm run build`, then packs `dist/` and attaches it to the release, and it never runs `npm test`. Change the workflow so it runs `npm test` before it packs. Decided by Marcos on 2026-12-11 (`docs/RELEASES.md`, decision D1, option B).

## Files

- `.github/workflows/release.yml` (the only file to change).

## Exact steps

1. From master: `git checkout -b issue-742-release-runs-tests origin/master`.
2. Open `.github/workflows/release.yml`. In the job `dist`, find the step that reads `- run: npm run build` (after `npm ci`).
3. Replace that one step with `- run: npm test`. `npm test` starts with `npm run build`, so `dist/` is still built before the tests run and before the pack step.
4. Change nothing else in the file. Do not touch `ci.yml`. Do not commit `dist/`.
5. Commit with the message `Release workflow runs npm test before it packs dist/`. Push: `git push -u origin issue-742-release-runs-tests`.
6. Open a PR into master. Its body starts with the attribution lines the session gives, then `Closes #742`.

## Checks

- Run `npm test` locally. Paste the last 5 lines of its output and its exit code. Expected: exit code 0.
- Run `git diff --stat origin/master -- .github`. Expected: one file, `.github/workflows/release.yml`.
- In the PR, CI check `check` is green on the head commit.

## Done when

- `release.yml` runs `npm test` before the pack step, and has no `npm run build` step left in the `dist` job.
- The diff changes one file.
- The PR says `Closes #742` and CI is green.

## Notes

- Do not skip, disable or edit any test to make this pass. If `npm test` fails, stop, paste the failing output into the PR body, and say which check failed. Hub decides what happens next.
- Known: master's `e2e` job is red on the calendar contrast tests (issue #732). That job is not part of `release.yml`, so it does not block this change.
