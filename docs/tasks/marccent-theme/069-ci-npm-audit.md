# Task 069: CI runs npm audit at high severity
Status: open
Repo: marccent-theme
Issue: marccent-theme#743
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Goal

Stop a known high-severity advisory in a production dependency from shipping unseen. No dependency audit runs in CI today, and there is no Dependabot config. Add a step that fails the build on a high-severity finding. Decided by Marcos on 2026-12-11 (`docs/THREATS.md`, decision S2, option A).

## Files

- `.github/workflows/ci.yml` (the only file to change).

## Exact steps

1. From master: `git checkout -b issue-743-ci-npm-audit origin/master`.
2. Run the audit on master first, and paste its output into your notes: `npm audit --omit=dev --audit-level=high; echo "exit $?"`.
3. Open `.github/workflows/ci.yml`. In the job `check`, after the step `- run: npm ci`, add a new step:
   `- run: npm audit --omit=dev --audit-level=high`
4. Change nothing else. Do not add an ignore list, an `audit-ci` config, or any `continue-on-error`.
5. Commit with the message `CI runs npm audit at high severity`. Push: `git push -u origin issue-743-ci-npm-audit`.
6. Open a PR into master. Its body starts with the attribution lines the session gives, then `Closes #743`.

## Checks

- The command in step 2, its output and its exit code, pasted into the PR body.
- In the PR, CI check `check` is green on the head commit. If it is red because of an advisory, that is the result this task exists to show: do not fix it in this PR.

## Done when

- The `check` job runs `npm audit --omit=dev --audit-level=high` after `npm ci`.
- The PR says `Closes #743`.

## Notes

- If step 2 finds a high-severity advisory on master, the new step will fail CI on master too. Stop after step 2, do not push, and write the advisory name and the output in your report. Hub decides whether to update the dependency or accept the risk.
- Do not edit `package.json` or `package-lock.json` in this task.
