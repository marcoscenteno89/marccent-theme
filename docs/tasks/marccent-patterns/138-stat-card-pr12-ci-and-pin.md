# Task 138: CI and pin fix for patterns PR 12 (StatCard pattern)

Status: open
Repo: marccent-patterns
Issue: none
Branch base: claude/stat-card-pattern (PR 12, head fec607b)
Give to: Code in marccent-patterns
Blocked by: none
Needs Marcos: none (decided 2026-12-14 on a card: "Add CI, then merge")

## Goal

PR 12 cannot merge: no CI workflow runs on its head, so the merge gate has no passing check. Add one workflow, and fix the pin named in the PR body.

## Files

- `.github/workflows/ci.yml` (new file).
- The PR 12 body (GitHub only, not a file).

## Exact steps

1. `git fetch origin && git checkout claude/stat-card-pattern && git pull --ff-only origin claude/stat-card-pattern`
2. Confirm there is no workflow yet: `ls .github/workflows 2>/dev/null; echo "exit=$?"`. If a `ci.yml` exists, stop and report its contents. Do not overwrite it.
3. Create `.github/workflows/ci.yml` with exactly this content:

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

4. Run the same commands the workflow runs: `npm ci && npm test`. Expected: exit 0 and an `ok` line for each pattern, including `ok   patterns/stat-card.html: the reference markup`. Paste the output.
5. Commit and push to the same branch. Do not open a new PR and do not force-push:
   `git add .github/workflows/ci.yml && git commit -m "Add CI workflow for the patterns check" && git push origin claude/stat-card-pattern`
6. Edit the PR 12 body: in the line that names the pinned theme, change `83cd3c10` to `94d3db82`. That is the commit `package.json` pins. Keep the attribution lines at the top of the body.

## Checks

- Step 4 exits 0. Paste the output.
- After the push, the Actions run on PR 12's new head completes. Paste its conclusion (`success` or `failure`) and the `npm test` step's log lines.

## Done when

- The commit is pushed to `claude/stat-card-pattern`.
- The Actions run on the new head is `success`.
- PR 12's body names `94d3db82`.
- The report ends with `Give to: Hub`.

## Notes

- Do not skip, disable or change `npm test` to make it pass. If it fails, report the log.
- Do not merge. Hub merges under the gate.
