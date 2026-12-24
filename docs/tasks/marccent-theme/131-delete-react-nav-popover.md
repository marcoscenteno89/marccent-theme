# Task 131: delete nav.js and popover.js (Popover, Tooltip, LinkPreview, RadialMenu, StepBar, Tab, TabBar, Dock)
Status: done (2026-12-24, checked on master eeeb2b8: nav.js and popover.js React files are gone)
Repo: marccent-theme
Issue: #221 (split from task 021 on 2026-12-13); PR #758 (task 016, nav setup; fix PR #877, task 112)
Blocked by: PR #758 merged (nav setup in core/); task 126 merged (code-tabs.js imports nav.js); task 073 (#759) merged.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Delete components/widgets/nav.js and components/ui/popover.js. Their core setups stay (define `radial-menu`, `step-bar`, `tab-bar`, `popover`, `tooltip`, and the Dock setup from #758). Accordion stays native details (no file to delete here).

## Steps

1. Confirm #758 and 126 are merged.
2. Grep for `widgets/nav`, `ui/popover`, `'./nav'`, `'./popover'`. Allowed hits: code-tabs.js (deleted in 126), tests, and the other blocker files.
3. `git rm` both files.
4. Run `npm run build` and `npm test`. Paste the output tail in the PR body.
