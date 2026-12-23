# Task 144: Icon to plain JS, delete icon.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: 021 (Button imports Icon; 021 runs last), 146 (rating.js imports Icon), 164 (slider-pager.js imports Icon), 149 (layout.js imports Icon), 166 (contact.js imports Icon). Do not start until all five are merged. Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Icon is React-only. It renders a Font Awesome `<i>` from a name (settings: name, family). Write a plain-JS setup (or a markup-only setup if no JS is needed), then delete components/ui/icon.js.

## Steps
1. Read components/ui/icon.js. Confirm whether it does more than output classes. If it only outputs classes, make Icon markup-only: remove the JS render and keep the CSS class contract `fa-solid fa-<name>`.
2. Add a case in markup/cases.json and a unit test in tests/unit that checks the class output.
3. Removal scan: `grep -rn "icon.js\|Icon" components lib core scripts tests markup docs`. Button, Compare, TagInput, Nav and Rating import Icon: each must already have a vanilla setup or be on a task that removes it first. Stop and report any that do not.
4. Delete components/ui/icon.js with `git rm`.
5. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/ui/icon.js`: `git grep -n -E "ui/icon\.js|from '\./icon'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/ui/icon.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/ui/icon.js`. Done only when the scan is clean and the PR is merged.
