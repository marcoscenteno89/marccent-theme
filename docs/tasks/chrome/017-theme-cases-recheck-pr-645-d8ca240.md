# Task 017: Chrome recheck of PR #645 (theme-dependent cases render, not spinners) on head d8ca240c736a016de66245286ab3a01d37bbea7c
Status: done
Repo: marccent-theme
Issue: #586 (task 037, the cases page renders theme-dependent components as loading spinners)
Install: the cases server from head commit d8ca240c736a016de66245286ab3a01d37bbea7c (PR #645, branch agentq/issue-586). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk645 d8ca240c736a016de66245286ab3a01d37bbea7c && cd ~/app/wt/chk645 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer and say the port (4321) is serving; the Install path assumes the clone is at ~/app/marccent-theme.

Replaces: task 016 (which passed on 993298c). This recheck is needed because PR #645 has a new head, d8ca240, with a changed scripts/markup.mjs, so the earlier PASS does not carry over.

Notes: The PR is 7 commits behind master. The check is about its own change (the theme-dependent cases), so the master merge does not change what this check tests. If Code merges master into #645 and the head moves again, this task is stale: Hub writes a new recheck task then.

## Goal

Check that the cases page shows the theme-dependent components with the theme loaded, and not as loading spinners, on the head named above.

## Where

- http://localhost:4321/ (the footer must read "Built from commit d8ca240" or later)
- http://localhost:4321/#themeEditor
- http://localhost:4321/#miniThemeEditor
- http://localhost:4321/#section
- http://localhost:4321/#loading

Who is logged in: nobody (this is the static cases page, no login).

If an anchor does not open its case, report `UNCLEAR | <URL> did not open` and go on to the next one.

## Steps

1. Open http://localhost:4321/. Read the footer. Write down the commit shown in "Built from commit".
2. Open the console on the page and keep it open for every step below. Write down every error.
3. Open http://localhost:4321/#themeEditor. In the first case, look at its "theme (reference)" column.
4. Open http://localhost:4321/#miniThemeEditor. In the first case, look at its "theme (reference)" column.
5. Open http://localhost:4321/#section. Look at its "theme (reference)" column.
6. Open http://localhost:4321/#loading. In the case "a spinner", count the spinners.

## Pass when

1. The footer shows the commit `d8ca240` (or the full head named above).
2. Steps 3 to 5: in every "theme (reference)" column, the component is shown with its content, and no loading spinner (a small pulsing dot with the label "Loading") is visible. Specifically:
   - #themeEditor: the headings "Theme editor", "Mode" and "Glass" are visible, and the palette and mode buttons are shown ("Add palette", "Use", "Glass", "Reset"; and "Light" when the page is in dark mode, since the mode button shows the other mode). "Create Theme" is the submit button of the add-palette form: it appears only after "Add palette" is clicked, so it is not required here. The "Reset" button is visible. The label "Start over" is the label of a tile, not a heading; write down whether you see it.
   - #miniThemeEditor: a design style select, a mode toggle, a glass toggle, palette color squares and a reset button are visible.
   - #section: the section's own content is visible, with no spinner.
3. Step 6: exactly one spinner is visible. This case is the Loading component itself, so one is expected.
4. Step 2: no errors in the console on any step. Errors from a browser extension do not count.

## Fail when

1. Any "theme (reference)" column in steps 3 to 5 shows a loading spinner in place of the component.
2. The "Reset" button is missing from #themeEditor, or the headings "Theme editor", "Mode" and "Glass" are missing.
3. The footer shows a commit other than the head named above.
4. Step 6 shows no spinner, or more than one.
5. The console shows a page error on any step.

## Not known

- Nothing is unknown on this head. If an anchor does not open, report UNCLEAR for it.
- The 375, 768 and 1280 px layouts and the colour scheme: Playwright, not Chrome.

## Report to

Marcos. Always. Report PASS or FAIL for each step, with what was on screen, the footer commit, and any console errors.

Record (2026-12-10): PASS on d8ca240c736a016de66245286ab3a01d37bbea7c, footer "Built from commit d8ca240", all six steps, no page error. Chrome did not see "Light" or "Create Theme" on the page in its light-mode view; the wording above was stale (see the pass line). Playwright covers the 375, 768 and 1280 px layouts and the colour scheme.
