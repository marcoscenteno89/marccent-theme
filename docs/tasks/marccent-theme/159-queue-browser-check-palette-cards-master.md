# Task 159: Queue run: browser check of the palette-cards case on master (#445, merged as #949)
Status: open
Repo: marccent-theme
Issue: (created with this file; see the PR body)
Browser: Playwright
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme
Replaces: the Chrome check for #445 (issue #445 asked for the palette-cards case at 375, 768 and 1280 px). No login is needed: the cases page is static.

## Goal
Check the palette-cards case on the cases page, on master, after PR #949 (task 074) merged as 2a6dc52. Record the result in the PR body of this task.

## Steps
1. Use a fresh checkout of master: `git fetch origin && git checkout origin/master`. Record the SHA with `git rev-parse HEAD`. It must be the SHA the task was written for, `662b9cc394674bdb927a383b63cc44defa08f131`, or later. If master has moved, record the new SHA and check that; do not check any other commit.
2. `npm ci && npm run build && npm run cases` (the cases server runs on port 4321).
3. Playwright (Chrome channel, visible window) on http://localhost:4321/#paletteCards at widths 375, 768 and 1280, in light and dark: screenshot at deviceScaleFactor 2, run axe on the section `section[id="paletteCards"]`, and record console errors.
4. Run the existing spec too: `npx playwright test palette-cards --trace off` (the spec is `tests/e2e/palette-cards-behavior.spec.mjs`). Record its pass count.

## Pass when
- Six of six combinations: zero axe violations (any impact) and zero console errors.
- The palette cards render (at least one `[data-component="palette-card"]`) and no spinner remains in the section.
- The existing spec passes.

## Fail when
- Any axe violation or console error in any combination: FAIL, with the selector and the text.
- The section stays a spinner or has no cards: FAIL.

## Report to
The PR body of this task (under a heading `Browser check`): the head SHA, PASS or FAIL per combination, axe counts, console error counts, screenshot file names, the spec's pass count.
