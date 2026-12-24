# Task 128: delete section.js (containers) and divider.js
Status: done (2026-12-24, checked on master eeeb2b8: components/widgets/section.js and divider.js are gone)
Repo: marccent-theme
Issue: #221 (split from task 021 on 2026-12-13); #463 (variant setting on Section and Alert)
Blocked by: task 073 (#759) merged; PR #463 merged (it changes section.js).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Delete components/widgets/section.js (Section, Grid, Card: containers with no JS, per REACT-CLASSIFICATION.md) and components/widgets/divider.js (its vanilla twin is core define `divider`). Containers keep their markup and CSS.

## Steps

1. Confirm #463 is merged, so section.js is in its final form.
2. Grep for `widgets/section` and `widgets/divider` and `from './section'` / `'./divider'`. Allowed hits: section.js (imports divider.js) and tests.
3. `git rm` both files. Keep styles/ untouched.
4. Run `npm run build` and `npm test`. Paste the output tail in the PR body.
