# Task 123: remove the stock-chart wording from the withCanvas doc comment (left by task 064)
Status: open
Repo: marccent-theme
Issue: (Hub opens it; see the PR body)
Branch base: master (after PR #874 merges, which removes Graph)
Blocked by: #874 (task 064: Graph removal). Do not start until #874 is merged.
Needs Marcos: none
Give to: queue (Code in marccent-theme)

## Why this task exists
Task 064 removed the Graph (the stock chart). One doc comment still names it. The removal rule's orphan scan found it: components/theme/hoc.js line 59 reads "false for a canvas people read (the stock chart), which keeps full sharpness and keeps updating." The sentence is still true for a canvas people read, but the example no longer exists. PR #879 (a duplicate of #874) made this change; #874 does not.

## Steps
1. `git grep -n -i "stock chart" -- components core styles scripts markup tests docs/PRODUCT-LINE.md` and paste the output in the PR body. Expected: only docs history lines (not the code). Anything in components, core, styles, scripts, markup or tests is a stop-and-report.
2. In components/theme/hoc.js, change "false for a canvas people read (the stock chart), which keeps" to "false for a canvas people read, which keeps". Keep the line wrapping of the comment.
3. `npm test`. Paste the summary line.
4. Re-run step 1. Paste the output (expected: no code hits).

## Done when
- The step 4 grep shows no code hits, `npm test` passes, and the PR body says "Closes nothing" (no issue beyond the one Hub opens).
- CI is green. Hub reads the diff and merges. Code does not merge.
