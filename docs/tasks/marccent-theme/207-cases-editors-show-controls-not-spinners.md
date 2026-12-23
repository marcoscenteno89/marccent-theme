# Task 207: the cases page's two theme editors show their controls, not spinners (issue #1038; replaces the cherry-pick of task 175)

Status: open
Repo: marccent-theme
Issue: marccent-theme#1038 (its body says task 175; task 175 is superseded by this task once it merges)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: Marcos, 2026-12-17, typed "okay do option a" after the choice between Option A (write the controls in scripts/markup-renderers/forms.mjs) and Option B (restore the React renderer). Option B is not used.

## Goal
On the cases page (`npm run cases`, the page every component is checked on), the mini theme editor (`miniThemeEditor`) and the full theme editor (`themeEditor`) show loading spinners instead of their controls. Make both show their controls, in the page's markup, with no React.

## What is known (read on master, 2026-12-17)
- scripts/cases.mjs serves dist/marccent.js, which starts the engine, and the engine runs each component's setup (core/components.js).
- scripts/markup-renderers/forms.mjs, functions `miniThemeEditor` and `themeEditor`, writes `spinner()` (`<div data-component="loading" class="square circle spinner" role="status" aria-label="Loading">`) inside each control's element. The comments say each setup fills its spinner.
- The setups build their own markup with `innerHTML` from the theme: core/theme-toggles.js (rainbow, mode, glass, reset), core/palette-swatches.js, core/palette-cards.js, core/design-cards.js.
- Task 175 (commit 79c7605 from PR #645) gave the generator a default theme. Its code no longer exists on master, so it cannot be cherry-picked.

## Step 1: diagnose first (required before any edit)
1. Run `npm run build && npm run cases`, open the miniThemeEditor and themeEditor cases at 1280 px in Playwright (Chromium, no login; see docs/TESTING.md section 3a).
2. Record: are the spinners still there after 5 seconds? Which `data-component` elements still hold `data-component="loading"`? Are there console errors?
3. Record whether each setup ran. A way to check: add nothing to the code; open the page's console and call `Marccent.start()` only if the page is in manual mode. Write down what you see.
Paste the findings in the PR body. If the setups ran and replaced the spinners, the bug is somewhere else: stop, write the findings in the PR body, and ask Marcos.

## Step 2: the fix (Option A)
Only if the diagnosis shows the setups do not replace the spinners for these cases:
1. In scripts/markup-renderers/forms.mjs, change `miniThemeEditor` and `themeEditor` so each control writes the markup its setup produces with the default theme (lib/theme.defaults.json), instead of `spinner()`.
2. Do NOT copy setup code into the renderer. Read each setup's `innerHTML` in core/theme-toggles.js, core/palette-swatches.js, core/palette-cards.js and core/design-cards.js, and reproduce only the markup it writes for the default theme. If a control's markup depends on runtime state, stop and report it.
3. Run `npm run markup` and check `git diff --stat markup/reference.json`: only the miniThemeEditor and themeEditor cases may change.

## Checks
- `npm test` passes.
- The two cases show controls, not spinners, at 375, 768 and 1280 px (Playwright).
- `grep -c 'data-component="loading"' markup/reference.json` is 0 for those two cases only.

## Done when
The two cases show their controls at all three widths, the diagnosis is in the PR body, and the PR is open. Give to: Hub.

## Notes
- Option A duplicates setup markup in the renderer. Keep it to the cases that need it, and report that cost in the PR body.
- Found 2026-12-17 in thread "Plan marccent-theme code optimization".
