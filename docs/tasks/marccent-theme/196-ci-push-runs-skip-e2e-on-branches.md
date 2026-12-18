# Task 196: Stop branch pushes from running e2e twice (CI trigger fix after #1050)

Status: open
Issue: see the issue linked from this file's PR (Code label)
Relates to: PR #441 (closed as superseded by #1050, merged as bff838c), task 177
Owner: Code (marccent-theme)

## Why
Hub read the runs on 2026-12-16. The docs-only skip works for pull requests: the `pull_request` run of a docs-only PR skips e2e (for example run 49928418279 on PR #1067, head 4b407aa: e2e skipped).
But `.github/workflows/ci.yml` has `on: push:` with no branch filter, so every branch push also starts a `push` run. In that run the `changes` job sets code=true for any event that is not `pull_request`, so e2e runs in full (about 15 to 25 minutes). Example: run 49928406192 (push, head 4b407aa): e2e success. Runs 49928754663 (head 6517e74) and 49931712915 (head e83de73) show e2e still running for the same reason. The PR looks blocked because of those duplicate runs.

## Steps
1. In .github/workflows/ci.yml, change the trigger block so that:
   - `pull_request:` stays as it is (all branches; the docs-only rule applies here);
   - `push:` runs only on master: `push:` with `branches: [master]`.
   Keep the `changes` job and the e2e `if` as they are.
2. Do not change the `check` job, the `changes` filter, or any test.
3. Verify on a branch: a docs-only PR shows one e2e run as skipped and no push-run e2e for branch pushes. A code PR still runs e2e. A push to master runs e2e.
4. Run `npm test`. Open a PR with `Closes` for the issue.

## Pass / Fail
- PASS: after the change, a branch push with only .md changes starts no e2e job; the pull_request run of a docs-only PR shows e2e skipped; a master push starts e2e; a code PR runs e2e in its pull_request run.
- FAIL: a branch push still runs e2e, or master pushes stop running e2e. Stop and report the run IDs.

## Give to
Give to: Code in marccent-theme (queue). Hub merges the PR under the gate once green.
