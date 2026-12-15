# Task 142: Alert to plain JS, delete alert.js
Status: open
Repo: marccent-theme
Issue: #221; needs its own `ticket`-free issue (open one labeled `project: marccent-theme`, kind `feature`)
Open question: no `active` false behaviour in the markup renderer, see issue #993. Not blocking: PR #992 proceeds; decide in #993 whether the renderer supports `active` false or the rule is dropped.
Blocked by: none on task 073 (done, #956). Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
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

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/ui/alert.js`: `git grep -n -E "ui/alert\.js|from '\./alert'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/ui/alert.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/ui/alert.js`. Done only when the scan is clean and the PR is merged.
