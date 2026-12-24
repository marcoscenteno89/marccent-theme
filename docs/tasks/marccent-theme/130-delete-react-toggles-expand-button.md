# Task 130: delete expand-button.js and toggle-button.js (after the theme editor tasks)
Status: done (2026-12-24, checked on master eeeb2b8: expand-button.js and toggle-button.js are gone)
Repo: marccent-theme
Issue: #221 (split from task 021 on 2026-12-13)
Blocked by: task 074, 075, 076 merged; task 099 merged (designs.js imports both files); task 125 merged (menu.js imports toggle-button.js); PR #807 merged (animations.js imports toggle-button.js); PR #758 merged (nav.js imports toggle-button.js); task 073 (#759) merged.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Delete components/ui/expand-button.js and components/ui/toggle-button.js. Their core setups (define `expand-button`, `toggle-button`) stay.

## Steps

1. Confirm every blocker above is merged.
2. Grep for `ui/expand-button`, `ui/toggle-button`, `'./expand-button'`, `'./toggle-button'`. The allowed hits are the blocker files, all deleted or rewritten by then. Anything else: stop and report.
3. `git rm` both files.
4. Run `npm run build` and `npm test`. Paste the output tail in the PR body.
