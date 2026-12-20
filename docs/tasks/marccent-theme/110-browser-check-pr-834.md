# Task 110: Playwright check of the scene placement canvas (PR #834)
Status: open
Repo: marccent-theme
Issue: #827 (PR #834 closes it)
Branch base: master
Blocked by: PR #834 must first be brought onto master's current docs: its diff re-adds docs/specs/canvas.md and docs/tasks/marccent-theme/101-canvas-core.md, which master renamed to docs/specs/scene.md and 101-scene-core.md (PRs #840, #824). That is the queue worker's fix (not this task). This check runs only after that fix.
Needs Marcos: none
Give to: queue runner (Code in marccent-theme), browser step by Playwright

## Goal
Check that the scene placement canvas built by PR #834 places its children at center-center, lays out any number of children, and that its layer list works, before PR #834 merges.

## Steps
1. In the PR's worktree, check out the PR head: `git fetch origin && git checkout $(gh api repos/marcoscenteno89/marccent-theme/pulls/834 --jq .head.sha)`. Record the SHA in the PR body.
2. `npm ci && npm run build && npm run cases` (cases server on port 4321).
3. Playwright (Chrome channel) on http://localhost:4321/ at widths 375, 768, 1280, light and dark: screenshots at deviceScaleFactor 2, axe on the component, console errors. Check each case the PR adds to markup/cases.json.

## Pass when
Six of six combinations with zero axe violations and zero console errors, each child sits at center-center of the canvas, and the layer list matches the children (the PR body lists the checks).

## Fail when
Any axe violation, any console error, a child outside its expected place, or the behaviour does not match the PR.

## Report to
Marcos, in the PR body (PASS or FAIL per combination, the SHA, screenshots).
