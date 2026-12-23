# Task 002: remove the `npm run todos` step from CLAUDE.md
Status: open
Repo: django-marccent
Issue: none
Branch base: master
Give to: Code in django-marccent
Blocked by: none
Needs Marcos: none

## Goal

`CLAUDE.md` in django-marccent names a command that does not exist. Marcos decided on 2026-12-13 (decision card, option "Remove the todos step") that this step is removed. This task removes it from `CLAUDE.md` and changes nothing else.

## Files

- `CLAUDE.md` (repo root). One line changes (line 17).

## Exact steps

1. Open `CLAUDE.md` and find line 17. It reads:
   `   \`npm run todos\` and \`npm run conformance\` (both are in \`npm test\`).`
2. Change that line so it reads:
   `   \`npm run conformance\` (it is in \`npm test\`).`
   Keep the leading three spaces and the rest of the paragraph exactly as it is.
3. Run `git diff` and confirm that only that one line changed.
4. Run `npm test` in this repo. Paste the last 5 lines of its output in the PR body.

## Checks

- `git diff --stat` shows exactly one file changed with one line changed.
- `grep -n "npm run todos" CLAUDE.md` prints nothing.
- `npm test` exits 0.

## PR body requirements

- Say the task path: `docs/tasks/django-marccent/002-remove-todos-step-claude-md.md`.
- Line: `Rule change: Marcos's decision 2026-12-13 (remove the todos step).`
- Paste the `grep` output and the last 5 lines of `npm test`.
- Do not write `Closes`. There is no issue.

## Done when

- `CLAUDE.md` no longer names `npm run todos`.
- The PR is open with the checks above, and nothing else changed.

## Notes

- This is a rule change in an inactive project. Marcos approved it by decision card, so no further OK is needed.
- Do not change `docs/` in this repo. The docs are a symlink to marccent-theme; the file that names the step there is `docs/REORGANIZATION-PLAN.md`, a historical note, which is left alone.
