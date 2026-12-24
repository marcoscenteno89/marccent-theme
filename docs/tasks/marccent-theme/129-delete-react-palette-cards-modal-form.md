# Task 129: delete modal.js, form.js, field.js and palette-cards.js (after task 074)
Status: done (2026-12-24, checked on master eeeb2b8: modal, form, field and palette-cards React files are gone; core/forms.js is the plain-JS twin)
Repo: marccent-theme
Issue: #221 (split from task 021 on 2026-12-13); task 074 (palette cards, #445)
Blocked by: task 074 merged (it replaces components/theme/palette-cards.js with a plain-JS setup); task 125 merged (sidebar.js imports modal.js); task 073 (#759) merged.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Delete components/ui/field.js (Field, Input; covered by core/forms.js, task 014; imported by palette-cards.js and data-table.js, so it goes after task 125 removes data-table.js), components/theme/palette-cards.js, components/ui/modal.js (Modal, Drawer, ModalPanel) and components/ui/form.js (Form, StepForm, Step). Their core setups (define `modal`, `drawer`, `form`, `step-form`) stay.

## Steps

1. Confirm 074 and 128 are merged.
2. Grep for `theme/palette-cards`, `ui/modal`, `ui/form`, and `from './modal'`, `from './form'`. Allowed hits: palette-cards.js (deleted here), modal.js, form.js, tests.
3. `git rm` the three files.
4. Run `npm run build` and `npm test`. Paste the output tail in the PR body.
