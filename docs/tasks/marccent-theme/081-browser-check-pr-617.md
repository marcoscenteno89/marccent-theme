# Task 081: Queue run: browser check for PR #617 cases page (replaces Chrome task 030)
Status: superseded (2026-12-20)
Repo: marccent-theme
Issue: #787
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme
Replaces: docs/tasks/chrome/030-pr-617-cases-35e4cf5.md (that Chrome task is superseded; Chrome does not take it)

## Goal
Run the no-login browser check for PR #617 on its head commit and record the result in the PR body. The Playwright check replaces the Chrome task; no one pastes commands by hand.

## Steps
1. In the PR's worktree, fetch and check out the head commit: `git fetch origin && git checkout 35e4cf5dd8b5f4fd7a94e7911286dc8d23d801eb`. If the PR head is no longer `35e4cf5dd8b5f4fd7a94e7911286dc8d23d801eb`, stop and record the new head in the PR body; do not run the check on another commit.
2. `npm ci && npm run build && npm run cases` (the cases server runs on port 4321).
3. Run Playwright (Chrome channel) on http://localhost:4321/ at widths 375, 768 and 1280, in light and dark. At each of the six combinations: screenshot at deviceScaleFactor 2, run axe, record console errors.
4. Record in the PR body (under a heading `Browser check`): the head SHA, PASS or FAIL per combination, axe violation counts, console error counts, screenshot file names.

## Pass when
- Six of six combinations: zero axe violations (any impact) and zero console errors.
- Every cases-page component named in the PR's issue (marccent-theme#610) renders with its theme loaded (no spinners, no empty panels).

## Fail when
- Any axe violation or console error in any combination: FAIL, with the selector and the text.
- A component stays a spinner or empty: FAIL, with the component name.

## Not known
- Whether a FAIL is this PR's or master's: check master's cases page at the same width before blaming the PR.

## Report to
Marcos (in the PR body only). Do not change the PR's code to pass the check.

## Outcome (2026-12-20, Marcos's decision on issue #787)
- PR #617 is merged (merge commit 9070e38). Its head is 5e89b63055592ff607c3c810ee2fef3253ba9a8a, not the 35e4cf5 commit this task names. Option (a): this task is superseded; the head is recorded here.
- Re-run on current master (ebcfbd4, which contains e943df0 for the calendar contrast fix): `tests/e2e/cases-page-axe.spec.mjs`, the six combinations (widths 375, 768, 1280; light and dark). Result: 6 of 6 passed, zero axe violations and zero console or page errors. Screenshots: test-results/shots/cases-page-{phone,tablet,desktop}-{light,dark}.png.
- Not checked by the spec: the per-component "no spinner, no empty panel" pass rule. A heuristic run found one spinner-class element, inside the Loading component's own cases section (expected, it is the demo).
