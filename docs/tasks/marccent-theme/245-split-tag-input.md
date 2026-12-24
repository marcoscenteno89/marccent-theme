# Task 245: split `tagInput` in core/tag-input.js into named helpers
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1387
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 139 (delete the React compare.js and tag-input.js; its issues #262 and #264 are closed, the task is open) and task 185 (native-HTML audit of TagInput, no issue yet)
Needs Marcos: none
Decision: none

## Goal

`tagInput` (core/tag-input.js, starts at line 64) is 62 lines long, just over the limit of 60. Split it into named helpers in the same file. Behavior must not change. Because it is only 2 lines over, one helper of about 5 lines or more is enough, but split it where the code has a clear separate job.

## Read first

- Measure as described in the template: the start line is 64; the end is the first `}` or `};` at the same indentation after it.
- Tasks 139 and 185 both change this file. Do not start until both have merged.
- MDN is not needed unless a browser API is added or changed.

## Exact steps

1. `git checkout -b claude/245-split-tag-input master`
2. Save the file: `cp core/tag-input.js /tmp/tag-input-before.js`.
3. Read `tagInput`. Find one separate job (for example, adding a tag from the input, or rendering the tag list). Move it to a helper in the same file with explicit parameters.
4. `tagInput` keeps its signature and return value.
5. Checks below. Commit, push, open the PR (body starts with `Closes #1387`), stop.

## Checks

- `npm test` passes; `node --test tests/unit/*.test.mjs` passes.
- `npm run cases` builds; the Tag input case renders the same markup as on master (save and diff the page HTML).
- `npx playwright test -g "tag" --trace off`: paste the summary line.

## Done when

Every function in core/tag-input.js is under 60 lines, and the checks pass.

## Notes

- Task 036 (unit tests for helpers) also lists this file; no conflict expected.
