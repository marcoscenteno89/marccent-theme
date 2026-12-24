# Task 240: split `scanSource` in scripts/css-duplicates.mjs into named helpers
Status: open
Repo: marccent-theme
Issue: marccent-theme#1382
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

`scanSource` (scripts/css-duplicates.mjs, lines 200-282, 83 lines) is over 60 lines and holds three closures: `lineAt`, `report` and `scanObjects`. Move each closure to a top-level function. The script's output must not change.

## Read first (measured on master 9e6000d)

- The baseline said this function is 301 lines long. That was wrong: the function-finder ran past the end. The real length is lines 200-282 (83 lines). Check with `awk 'NR>=200 && /^}/ {print NR; exit}' scripts/css-duplicates.mjs` (prints 282).
- `report` (starts at line 207) and `scanObjects` (starts at line 245) are NOT separate functions: they are closures inside `scanSource`. The baseline listed them as separate functions of 293 and 255 lines, which double-counted the same code. Do not compare them with each other. They are not duplicates.

## Files

Only `scripts/css-duplicates.mjs`, lines 198-282.

## Exact steps

1. `git checkout -b claude/240-split-scan-source master`
2. Before any edit, record the output: `npm run css-duplicates > /tmp/cd-before.txt 2>&1; npm run css-duplicates:selftest > /tmp/cd-self-before.txt 2>&1`.
3. Move `lineAt` out: a top-level `function lineAt(text, index)` with the same body (it reads `text` and `index`; add `text` as the first parameter and update its callers).
4. Move `report` out: a top-level function that takes the state it uses (`found`, `text` through `lineAt`, and whatever else it closes over) as explicit parameters. Read its body first and list every outer variable it uses; each one becomes a parameter. Keep the names.
5. Move `scanObjects` out the same way (parameters for every outer variable it uses, including `parseEntries` if that is also a closure; if it is, move it too, and say so in the PR body).
6. `scanSource(text)` keeps its signature and returns the same value. Its body is now the calls to the helpers and the `style=` loop.
7. Each new function is under 60 lines. Check with the same `awk` pattern (start line to the next line that is exactly `}`).
8. Run the checks below. Commit, push, open the PR (body starts with `Closes #1382`), stop.

## Checks

- `npm run css-duplicates > /tmp/cd-after.txt 2>&1; diff /tmp/cd-before.txt /tmp/cd-after.txt` prints nothing (paste the command and the empty diff).
- `npm run css-duplicates:selftest` output is the same as before (diff it too).
- `npm test` passes.
- The `css-duplicates` run prints the same counts as master (the baseline on master: 11 failing checks, 357 warnings; if master prints different numbers, compare with master's output, not with this list).

## Done when

`scanSource` is under 60 lines, its helpers are top-level, and both diffs are empty.

## Notes

- Task 177 (docs skip e2e guard) and task 009 touch this file. If one merges first, rebase.
- MDN is not needed: no browser API is used.
