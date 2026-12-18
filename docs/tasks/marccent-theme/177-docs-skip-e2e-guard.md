# Task 177: Skip e2e for docs-only PRs, but never on master pushes or for scripts that read docs

Status: open
Issue: see the issue linked from this file's PR (Code label)
Relates to: PR #441 (CI: skip e2e for docs-only changes), task 177 is its fix
Owner: Code (marccent-theme)

## Why
PR #441 adds a `changes` job to .github/workflows/ci.yml. It sets code=false when every changed file is under docs/ or ends in .md, and then skips the e2e job. Marcos approved the idea on 2026-12-16, with three conditions:
1. e2e still runs on every push to master, so a bad docs change is caught within minutes;
2. no test, script or build step reads a docs/ file, or if one does, e2e runs for that change;
3. a PR that changes code and a docs file still runs e2e.

Hub's read of #441 found two problems: (a) the changes job uses github.event.before on push events, so a docs-only push to master skips e2e (fails condition 1); (b) scripts that read docs/ at runtime were not covered by the skip (condition 2 not yet cleared).

## What reads docs/ at runtime (Hub's scan, 2026-12-16)
- scripts/affected.mjs: reads docs/projects.json (the list of projects).
- scripts/status.mjs: reads docs/projects.json.
- scripts/patterns.mjs: named as docs/PATTERNS.md; check whether it reads that file or only names it.
- scripts/conformance.mjs: names docs/ in comments only; no read found by the scan. Re-check.
- scripts/css-duplicates.mjs: WRITES docs/tasks/marccent-theme/009-findings.txt when run with --findings; it is not part of npm test. Re-check.
- tests/e2e/support/check-component.mjs: names docs/TESTING.md in comments only.
- scripts/public-coverage.mjs, scripts/build.mjs: comments only.
Step 2 of this task confirms each line by reading the file, not by this list alone.

## Steps
1. Fresh clone: `git fetch origin && git checkout -b claude/177-docs-skip-guard origin/master`.
2. Read each script named above in full. Write the list of paths it reads (and whether it writes docs/) in the PR body.
3. In .github/workflows/ci.yml, change the e2e job's `if` so e2e ALWAYS runs on a push to master:
   `if: github.event_name == 'push' && github.ref == 'refs/heads/master' || needs.changes.outputs.code == 'true'`
   (or an equivalent expression). Do not change the check job.
4. In the changes job, treat as code=true any change that is a script or test file reading docs/ (from step 2's list). Keep docs-only detection as in #441.
5. Merge master into the #441 branch (agentq/... branch for PR #441) to clear the ci.yml conflict, or cherry-pick the #441 change onto master. Do not force-push. Do not rebase a branch another agent uses.
6. Verify: open a PR that touches only docs/ (no code): the e2e job is skipped. Open a PR that touches docs/ and one file under scripts/: e2e runs. Push to master (after merge): e2e runs.
7. Run `npm test`. Push and open a PR with `Closes #441` (or the #441 branch updated) with the step-2 list in the body.

## Pass / Fail
- PASS: e2e runs on master pushes; docs-only PR skips e2e; code-plus-docs PR runs e2e; the scripts' read lists are in the PR body; check green.
- FAIL: any script that reads docs/ is not covered by step 4, or e2e does not run on master. Stop and report.

## Give to
Give to: Code in marccent-theme (queue). Hub merges under the gate once green and once Marcos's conditions hold.
