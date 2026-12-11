# Task 071: package.json declares Node 22 in engines
Status: open
Repo: marccent-theme
Issue: marccent-theme#745
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Goal

The CI jobs run Node 22, but `package.json` does not say so, so an install on an older Node does not fail early. Add an `engines` field that says `>=22`. Decided by Marcos on 2026-12-11 (`docs/SUPPORT-MATRIX.md`, question Q4, option A).

## Files

- `package.json` (the only file to change)

## Exact steps

1. From master: `git checkout -b issue-745-package-engines-node-22 origin/master`.
2. Open `package.json`. Find the line `"license": "ISC",`. On the line after it, add:
   `  "engines": { "node": ">=22" },`
   Keep the same two-space indent. Keep the comma, because the next key follows.
3. Check the file still parses: `node -e "console.log(require('./package.json').engines)"`. Paste the output.
4. Do not change `package-lock.json`. Do not run `npm install`.
5. Commit with the message `package.json declares engines node 22`. Push: `git push -u origin issue-745-package-engines-node-22`.
6. Open a PR into master. Its body starts with the attribution lines the session gives, then `Closes #745`.

## Checks

- The command in step 3. Expected output: `{ node: '>=22' }`.
- `npm test`. Paste the last 5 lines and the exit code. Expected: exit 0.
- `git diff --stat origin/master` shows one file, `package.json`.
- In the PR, CI check `check` is green on the head commit.

## Done when

- `package.json` has `"engines": { "node": ">=22" }` at the top level.
- The diff changes one file.
- The PR says `Closes #745` and CI is green.

## Notes

- Do not change any dependency version in this task.
- Known: master's `e2e` job is red on the calendar contrast tests (issue #732). That is not a reason to skip the check in this PR; report it as it is.
