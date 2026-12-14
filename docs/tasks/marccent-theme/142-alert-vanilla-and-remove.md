# Task 142: Alert to plain JS, delete alert.js
Status: open
Repo: marccent-theme
Issue: #221; needs its own `ticket`-free issue (open one labeled `project: marccent-theme`, kind `feature`)
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/overlays.mjs imports alert.js. PR #945 (task 030a) is merged and gives Section and Alert the ticket variant.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Alert has no plain-JS setup (no `define('alert')` on master). Write one, then delete components/ui/alert.js.

## Steps
1. Read components/ui/alert.js and the Alert entry in markup/settings.json (settings: active, tone, content; variant: ticket). Keep the behavior: `active` false renders nothing.
2. Add `define('alert', ...)` in core/. It must render the same markup as the React file, including the ticket variant from #945.
3. Add an Alert case to markup/cases.json and a test in tests/e2e/alert.spec.mjs (active false renders nothing; tone applies its class).
4. Removal scan: `grep -rn "alert" components lib core scripts tests markup docs` and list every hit. Hits in core/toasts.js are a shared helper: check they do not import the React Alert before deleting anything.
5. Delete components/ui/alert.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`. Paste the last 20 lines of each into the PR body.
