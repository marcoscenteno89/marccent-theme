# Task 172: cases page spinners (same bug as #586, #484 and #1017): restack PR 645 and verify
Status: open
Repo: marccent-theme
Issue: #1030 (labels `code`, `project: marccent-theme`); closes #1017 when merged
Branch: agentq/issue-586 (PR #645's own head branch, head 3fe07e1)
Blocked by: none for the spinner fix. Merging PR #645 also waits for ticket #1013 (dark date-button contrast).
Needs Marcos: none
Give to: Code in marccent-theme

## Why
The cases page shows loading spinners for theme-dependent components. Cause: `scripts/markup.mjs` renders them with no theme loaded (`lib/context.js` starts with `theme: null`). Task 037 and issue #586 describe it, and #484 is the same bug. Issue #1017 shows it in paletteSwatches and the theme-editor sections.

PR #645 already carries the fix (`scripts/markup.mjs`, `lib/singleton.js`, `markup/reference.json`). It is dirty against master. This task restacks it and checks the result. Do not write a second fix.

## Steps
1. `git fetch origin && git checkout agentq/issue-586`.
2. `git merge --no-edit origin/master`. Never force-push and never rebase. Resolve conflicts in `markup/reference.json` by running `npm run markup` after the merge, not by hand.
3. `npm ci && npm run build && npm test && npm run markup -- --check && npm run cases`. Paste the last 20 lines of each into the PR body.
4. Count spinners in the generated markup: `grep -o 'data-component=\\"loading' markup/reference.json | wc -l`. Write the number in the PR body, and the same count on master.
5. Browser check, no login (Playwright): open http://localhost:4321/ at 375, 768 and 1280 wide, light and dark. Wait 5 s on each. Record: count of `[data-component="palette-swatches"] button[data-palette]` inside `#paletteSwatches` (must be 1 or more), and count of `[data-component="loading"]` inside `#paletteSwatches` (must be 0), and the same for the theme-editor sections. Screenshot each at deviceScaleFactor 2.
6. Push with `git push origin HEAD` and record the new head SHA.

## Pass when
- Step 4: no spinner for paletteSwatches, themeEditor, miniThemeEditor, section, paletteCards and toggles in `markup/reference.json` (only the `loading` case itself may keep its spinner, and say so).
- Step 5: at all six combinations, swatches count is 1 or more and spinners in #paletteSwatches count is 0 after 5 s.
- Step 3: every command passes.

## Fail when
- Any spinner remains in #paletteSwatches after 5 s, or no swatch button renders: FAIL, with the counts.

## Report to
The PR body of #645 (heading `Restack and cases check`), and issue #1030.
