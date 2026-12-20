# Task 141: Accordion and AccordionItem to plain JS, delete accordion.js
Status: done (no twin: Marcos decided native details on 2026-12-06, so there is no define('accordion'). Code deleted components/ui/accordion.js in PR #990, 2026-12-15.)
Repo: marccent-theme
Issue: #221 (tracking: vanilla JS only); needs an issue before work (open one labeled `ticket` and `project: marccent-theme`)
Blocked by: none (task 073 done, #956; the file is deleted in #990).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Accordion (and its AccordionItem) has no plain-JS setup on master. Write one, then delete components/ui/accordion.js.

## Steps
1. Read components/ui/accordion.js and the Accordion entries in markup/settings.json. Note the settings: open (index, -1 for none), multiple (boolean), content.
2. Add a `define('accordion', ...)` setup in core/components.js (or a core/accordion.js it imports). Behavior: each item is a button with aria-expanded and aria-controls; `open` picks the start item; `multiple` allows several open. Keep the markup the React file renders.
3. Add tests/e2e/accordion.spec.mjs: keyboard (Enter and Space toggle; focus stays on the header) and aria-expanded values.
4. Add an Accordion case to markup/cases.json.
5. Removal scan (required): run `grep -rn "accordion" components lib core scripts tests markup docs` and list every hit. Each hit must be either in the file being deleted, a test you update, or a doc you update. Any other hit: stop and report it.
6. Delete components/ui/accordion.js with `git rm`. Remove its entry in scripts/markup-renderers/overlays.mjs only if it is a dead import.
7. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`. Paste the last 20 lines of each into the PR body.
8. After merge: orphan scan again (step 5 command) and report it in the issue.
