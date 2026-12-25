# Task 241: split `analyze` in scripts/css-duplicates.mjs into named helpers
Status: open
Repo: marccent-theme
Issue: marccent-theme#1383
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

`analyze(opts)` (scripts/css-duplicates.mjs, starts at line 314) is 110 lines long. Split it into named top-level helpers, one per stage it runs. The script's output must not change.

## Read first

- Check the length: `awk 'NR>=314 && /^}/ {print NR; exit}' scripts/css-duplicates.mjs` prints 421, so the function is lines 314-421.
- Task 240 edits the same file (lines 198-282). The two regions do not overlap; if 240 merges first, rebase.

## Exact steps

1. `git checkout -b claude/241-split-analyze master`
2. Before any edit, record the output: `npm run css-duplicates > /tmp/cd-before.txt 2>&1`.
3. Read `analyze` from line 314 to 421. Mark each stage (a read of the files, a parse, a comparison, building the findings, applying the allowlist). Each stage that is more than about 15 lines becomes a top-level function with an explicit parameter list. Keep the names of variables.
4. `analyze(opts)` keeps its signature and return value. Its body becomes the calls in order.
5. Each new function is under 60 lines.
6. Run the checks. Commit, push, open the PR (body starts with `Closes #1383`), stop.

## Checks

- `npm run css-duplicates > /tmp/cd-after.txt 2>&1; diff /tmp/cd-before.txt /tmp/cd-after.txt` prints nothing (paste the empty diff).
- `npm run css-duplicates:selftest` output is the same as on master.
- `npm test` passes.

## Done when

`analyze` is under 60 lines, its stages are top-level functions, and the diff is empty.

## Notes

- MDN is not needed: no browser API is used.
