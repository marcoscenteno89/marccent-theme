# Task 176: Build dist/ before the cases page starts (stale-dist guard)

Status: open
Carries over from: closed duplicate PRs #1025, #1027, #1028 (tickets #1015, #1016, #1017), closed 2026-12-16 as duplicates of #645 (task 172 / task 175)
Owner: Code (marccent-theme)

## Why
The cases page runs the built CSS and engine in dist/. A dist/ built from older source leaves the engine's setups out, so components show spinners (the cause in issue #1015 and #1017). The closed PRs each added a build step to `npm run cases`. That guard is not in PR #645, so it is carried over as its own task. It is separate from the spinner fix in task 175.

## Steps
1. From a fresh clone: `git fetch origin && git checkout -b claude/176-cases-build-guard origin/master`.
2. Open scripts/cases.mjs. Find where the server starts (`npm run cases`).
3. Before the server starts, add a build step using scripts/build.mjs, as PR #1027 did:
   - import `spawnSync` from 'node:child_process' (if not already imported);
   - run `spawnSync('node', ['scripts/build.mjs'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'inherit', 'inherit'] })`;
   - if `status !== 0`, print `npm run cases: the build failed, so the page would show old code. Fix the build (npm run build) and run this again.` and exit with that status (or 1).
4. Do not change any other file. Do not change scripts/build.mjs.
5. Run `npm run cases` once and confirm the build runs before the server starts. Stop the server.
6. Run `npm test`.
7. Push `git push -u origin claude/176-cases-build-guard`. Open a PR to master. Body: `Refs #1015` and `Refs #1017` (not Closes: the spinner fix is task 175).

## Pass / Fail
- PASS: `git diff origin/master...HEAD --stat` lists only scripts/cases.mjs. `npm run cases` builds first and then serves. `npm test` green.
- FAIL: a second file in the diff, or a build error that the guard does not report. Stop and report.

## Give to
Give to: Code in marccent-theme (queue). Hub merges the PR under the gate once green.
