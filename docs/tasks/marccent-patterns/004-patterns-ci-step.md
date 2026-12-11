# Task 004: run the patterns check in CI

Status: open
Repo: marccent-patterns
Issue: marccent-patterns#7
Branch base: claude/orbit-patterns
Give to: Code in marccent-patterns
Blocked by: #6 (task 003 must be done first on this branch, or the check fails on the stale pin)
Needs Marcos: none

## Goal

This repo has no CI workflow that runs its patterns test. The only check on PR #4 is GitGuardian. Add one workflow that runs `npm ci` and `npm test` on every push and pull request.

## Files

- `.github/workflows/ci.yml` (new file).

## Exact steps

1. Check out the branch:
   `git fetch origin && git checkout claude/orbit-patterns && git pull --ff-only origin claude/orbit-patterns`
2. Confirm there is no workflow yet. Run:
   `ls .github/workflows 2>/dev/null; echo "exit=$?"`
   If a `ci.yml` already exists, stop and report its contents. Do not overwrite it.
3. Create the file `.github/workflows/ci.yml` with exactly this content:

```
name: CI
on:
  push:
  pull_request:
jobs:
  patterns:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test
```

4. Check the YAML parses. Run:
   `node -e "require('fs').readFileSync('.github/workflows/ci.yml','utf8'); console.log('read ok')"`
   Expected: `read ok`.
5. Run the same command the workflow runs. Run:
   `npm ci && npm test`
   Expected: exit 0, and an `ok` line for each pattern. Paste the output.
6. Commit and push to the same branch. Do not open a new PR:
   `git add .github/workflows/ci.yml && git commit -m "Add CI workflow for the patterns check (refs #7)" && git push origin claude/orbit-patterns`

## Checks

- Step 5 exits 0. Paste the output.
- After the push, wait for the Actions run on PR #4's new head to finish. Then paste the run's conclusion (`success` or `failure`) and the `npm test` step's log lines.

## Done when

- The commit is pushed to `claude/orbit-patterns`.
- The Actions run on PR #4's head is `success`.
- PR #4's body has a section `Task 004` with the step 5 output, the run's conclusion and the commit SHA.
- The report ends with `Give to: Hub`.

## Notes

- Do not skip, disable or change the `npm test` step to make it pass. If it fails, report the log.
- Do after tasks 002 and 003 on the same branch.
