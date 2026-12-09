# Task 016: Chrome check of PR #645 (theme-dependent cases render, not spinners) on head 993298c58d0971c8deb853fdf5e0f401f40a8605
Status: done (PASS steps 1 to 6 on 993298c; Reset check open, see Record)
Repo: marccent-theme
Issue: #586 (task 037, the cases page renders theme-dependent components as loading spinners)
Install: the cases server from head commit 993298c58d0971c8deb853fdf5e0f401f40a8605 (PR #645, branch agentq/issue-586). Start it on that exact commit with `npm run cases`, in a worktree of its own, then open the page at http://localhost:4321/.
Give to: Chrome

Record: Chrome PASS steps 1 to 6 on head 993298c58d0971c8deb853fdf5e0f401f40a8605 (footer "Built from commit 993298c"; no page errors; #themeEditor, #miniThemeEditor, #section, #loading each PASS, one spinner on #loading). Open sub-check: at a 1082 px window Chrome saw the reset control as an icon with no visible "Reset" text. The source (components/theme/toggles.js, ThemeReset) gives the button the text "Reset" and a title. Chrome must re-check on the same head: read the button text and its accessible name, and report whether "Reset" is visible at that width. Do not change the code to fit the screenshot.

Notes: Re-run. The first run (footer 993298c) had step 3 FAIL and step 5 UNCLEAR. Both were errors in this file, not in the code: the "Start over" text is the label of a tile on the page, not a heading, and the anchors #paletteCards, #paletteSwatches and #toggles are not cases on this head (they come from PR #306, task 008). This file now names the real anchors and the real text.

## Goal

Check that the cases page shows the theme-dependent components with the theme loaded, and not as loading spinners, on the head named above. This is the check that unblocks PR #306 (task 008).

## Where

- http://localhost:4321/ (the footer must read "Built from commit 993298c" or later)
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

1. The footer shows the commit `993298c` (or the full head named above).
2. Steps 3 to 5: in every "theme (reference)" column, the component is shown with its content, and no loading spinner (a small pulsing dot with the label "Loading") is visible. Specifically:
   - #themeEditor: the headings "Theme editor", "Mode" and "Glass" are visible, and the palette and mode buttons are shown ("Add palette", "Create Theme", "Use", "Light", "Glass", "Reset"). The tile labelled "Start over" holds the "Reset" button: check that the "Reset" button is visible. The label "Start over" is not a heading and need not be visible; write down whether you see it.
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

## Report to

Marcos. Always. Report PASS or FAIL for each step, with what was on screen, the footer commit, and any console errors.
