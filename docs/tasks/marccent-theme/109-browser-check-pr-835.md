# Task 109: Playwright check of the vanilla Orbit content slot (PR #835)
Status: open
Repo: marccent-theme
Issue: (created with this file; see the PR body)
Branch base: master
Blocked by: #835 (the PR this check gates; it merges only after the check passes)
Needs Marcos: none
Give to: Code in marccent-theme

## Goal
Check that an Orbit item's content (.orbit-content) shows upright in the middle while the item is picked, and that nested Orbits keep their own items, before PR #835 merges.

## Steps
1. In the PR's worktree, check out the PR head: `git fetch origin && git checkout $(gh api repos/marcoscenteno89/marccent-theme/pulls/835 --jq .head.sha)`. Record the SHA in the PR body.
2. `npm ci && npm run build && npm run cases` (cases server on port 4321).
3. Playwright (Chrome channel) on http://localhost:4321/ at widths 375, 768, 1280, light and dark: screenshots at deviceScaleFactor 2, axe on the component, console errors.

## Pass when
Six of six combinations with zero axe violations and zero console errors, and the component behaves as the PR describes (the PR body lists the checks).

## Fail when
Any axe violation, any console error, or the behaviour does not match the PR.

## Report to
Marcos, in the PR body (PASS or FAIL per combination, the SHA, screenshots).
