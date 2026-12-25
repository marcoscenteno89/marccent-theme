# Task 242: measure, then split `selectorsOf` in scripts/conformance.mjs if it is over 60 lines
Status: open
Repo: marccent-theme
Issue: marccent-theme#1384
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

The baseline measured `selectorsOf` at 114 lines, but its brace counter failed on this function (it reported 1 line by brace matching). Measure it first. Only if it is over 60 lines, split it. If it is 60 lines or less, change nothing and report the real length in the PR body.

## Exact steps

1. `git checkout -b claude/242-split-selectors-of master`
2. Measure: find the line `function selectorsOf` or `const selectorsOf` in `scripts/conformance.mjs` (`grep -n "selectorsOf" scripts/conformance.mjs`). Its start is the line with the name; its end is the first line after it that is exactly `}` or `};` at the same indentation. Use `awk` to print the first and last line and count them. Paste the result in the PR body.
3. If the count is 60 or less: stop. Open no PR. Write the count in the reply for Hub and close the work with that result.
4. If the count is over 60: split the function. Each block that handles one selector form (for example a pseudo-class, an attribute selector, a combinator) becomes a top-level helper in the same file. The helper takes the text it needs as a parameter. `selectorsOf` keeps its signature and its return value.
5. Run the checks. Commit, push, open the PR (body starts with `Closes #1384`), stop.

## Checks

- `npm run conformance` passes before and after (paste the last 5 lines).
- `npm test` passes.
- The output of `node scripts/conformance.mjs` is the same before and after (save both to /tmp and diff).

## Done when

Either the function is measured at 60 lines or less and the PR says so, or it is split and every function in the file is under 60 lines.

## Notes

- Tasks 003, 007, 008, 009, 064, 106 and 177 edit `scripts/conformance.mjs`. Rebase on master before opening the PR.
- MDN is not needed: no browser API is used.
