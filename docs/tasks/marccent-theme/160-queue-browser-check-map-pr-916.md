# Task 160: Queue run: browser check for PR #916 (Map, closes #913)
Status: open
Repo: marccent-theme
Issue: #913 (the PR closes it)
Browser: Playwright
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme
Replaces: the Chrome check that Marcos was asked to run for #916 (Map). No login is needed: the cases page is static.

## Goal
Run the no-login browser check for PR #916 on its head commit and record the result in its PR body.

## Steps
1. In the PR's worktree, fetch and check out the head: `git fetch origin && git checkout 808c83388ad51512807b007aab28a6e10af40ac8`. If the PR head is no longer `808c83388ad51512807b007aab28a6e10af40ac8`, stop and record the new head in the PR body; do not check another commit.
2. `npm ci && npm run build && npm run cases` (the cases server runs on port 4321).
3. Find the Map case key in `markup/cases.json` (the key that holds the map component). Playwright (Chrome channel, visible window) on http://localhost:4321/#<that key> at widths 375, 768 and 1280, light and dark: screenshot at deviceScaleFactor 2, run axe on the map's section, record console errors. If a map tile request fails because the sandbox has no network, record the failing URLs and treat them as an environment note, not a console error of the page.
4. Run `npx playwright test map --trace off` and record the pass count.

## Pass when
- Six of six combinations: zero axe violations (any impact), zero console errors other than the tile-network note in step 3.
- The map renders its places from the rows (the places are visible in the section, no empty panel).
- The map spec passes.

## Fail when
- Any axe violation or console error in any combination: FAIL, with the selector and the text.
- The map is empty or a spinner: FAIL.

## Not known
- Whether a FAIL is this PR's or master's: check master's cases page at the same width before blaming the PR.

## Report to
The PR body of #916 (under a heading `Browser check`): the head SHA, PASS or FAIL per combination, axe counts, console error counts, screenshot names, the spec's pass count.
