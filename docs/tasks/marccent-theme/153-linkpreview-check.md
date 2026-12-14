# Task 153: LinkPreview — check whether the vanilla tooltip covers it, then remove
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 131 (delete nav.js and popover.js) does not cover LinkPreview on its own.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
LinkPreview is exported from components/ui/popover.js (with Tooltip and Popover). core/components.js has a comment about Tooltip and LinkPreview sharing one vanilla box, so LinkPreview may already be covered by the vanilla `tooltip` setup. Check first; do not write new code if it is covered.

## Steps
1. Read components/ui/popover.js (LinkPreview export) and core/components.js near the `tooltip` setup (around line 112).
2. Open the LinkPreview entry in markup/settings.json (settings: image, title, text, side, content). Check whether the vanilla setup renders image, title and text.
3. If covered: add a LinkPreview case to markup/cases.json, remove the React export, and report it. If not covered: write the missing part in core/, then the case, then remove the export.
4. Removal scan: `grep -rn "LinkPreview\|link-preview" components lib core scripts tests markup docs`. List every hit.
5. Task 131 deletes popover.js later; this task only removes the LinkPreview export.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
