# Task 016: Chrome check of PR #645 (theme-dependent cases render, not spinners) on head 993298c58d0971c8deb853fdf5e0f401f40a8605
Status: open
Repo: marccent-theme
Issue: #586 (task 037, the cases page renders theme-dependent components as loading spinners)
Install: the cases server from head commit 993298c58d0971c8deb853fdf5e0f401f40a8605 (PR #645, branch agentq/issue-586). Start it on that exact commit with `npm run cases`, in a worktree of its own, then open the page at http://localhost:4321/.
Give to: Chrome

## Goal

Check that the cases page shows the theme-dependent components with the theme loaded, and not as loading spinners, on the head named above. This is the check that unblocks PR #306 (task 008).

## Where

- http://localhost:4321/ (the footer must read "Built from commit 993298c" or later)
- http://localhost:4321/#themeEditor
- http://localhost:4321/#miniThemeEditor
- http://localhost:4321/#paletteCards
- http://localhost:4321/#paletteSwatches
- http://localhost:4321/#toggles
- http://localhost:4321/#section
- http://localhost:4321/#loading

Who is logged in: nobody (this is the static cases page, no login).

If an anchor does not open its case, report `UNCLEAR | <URL> did not open` and go on to the next one.

## Steps

1. Open http://localhost:4321/. Read the footer. Write down the commit shown in "Built from commit".
2. Open the console on the page and keep it open for every step below. Write down every error.
3. Open http://localhost:4321/#themeEditor. In the first case, look at its "theme (reference)" column.
4. Open http://localhost:4321/#miniThemeEditor. In the first case, look at its "theme (reference)" column.
5. Open http://localhost:4321/#paletteCards, then http://localhost:4321/#paletteSwatches, then http://localhost:4321/#toggles. In each case, look at the "theme (reference)" column.
6. Open http://localhost:4321/#section. Look at its "theme (reference)" column.
7. Open http://localhost:4321/#loading. In the case "a spinner", count the spinners.

## Pass when

1. The footer shows the commit `993298c` (or the full head named above).
2. Steps 3 to 6: in every "theme (reference)" column, the component is shown with its controls or panels, and no loading spinner (a small pulsing dot with the label "Loading") is visible. Specifically:
   - #themeEditor: the headings "Theme editor", "Mode", "Glass" and "Start over" are visible.
   - #miniThemeEditor: a design style select, a mode toggle, a glass toggle, palette color squares and a reset button are visible.
   - #paletteCards, #paletteSwatches, #toggles, #section: the component's own content is visible (cards, squares, toggles or the section's blocks), not a spinner.
3. Step 7: exactly one spinner is visible. This case is the Loading component itself, so one is expected.
4. Step 2: no errors in the console on any step. Errors from a browser extension do not count.

## Fail when

1. Any "theme (reference)" column in steps 3 to 6 shows a loading spinner in place of the component.
2. The footer shows a commit other than the head named above.
3. Step 7 shows no spinner, or more than one.
4. The console shows a page error on any step.

## Not known

- Whether the case anchors in steps 5 and 6 (#paletteCards, #paletteSwatches, #toggles, #section) match the ids on the page. If one does not open, report UNCLEAR for it.
- Nothing else is known to be unclear.

## Report to

Marcos. Always. Report PASS or FAIL for each step, with what was on screen, the footer commit, and any console errors.
