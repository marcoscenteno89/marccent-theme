# Task 103: layer-list panel for a canvas in the theme editor
Status: blocked
Repo: marccent-theme
Issue: #821
Branch base: master
Blocked by: #779 (task 076, theme toggles; it is the last of the 018 editor family)
Needs Marcos: none
Give to: Code in marccent-theme

## Goal
In the theme editor, a canvas shows its layers as a list. Marcos's words (2026-12-11): every inner child as a layer list in the side panel; move layers up and down to set front and back; open a child to edit its `x` and `y`.

## Steps
1. Read `docs/specs/canvas.md` sections 3 and 5 (layer order is DOM order; `layers` is the list; the last layer is in front).
2. Wait for #779 (task 076) to merge. This task is `blocked` until then; the queue does not pick it up.
3. Build a vanilla layer-list panel component under the theme editor (`components/theme/`, following the 018 editors' layout). Rows: a button per layer with its name; Up and Down buttons with labels ("Move up", "Move down").
4. Moving a layer up or down changes its place in the `layers` list, so its DOM order changes.
5. Selecting a layer shows two number fields, `x` and `y` (0 to 100).
6. Cases page: one case with the panel open on a canvas with three layers.
7. e2e: at 375, 768 and 1280 px: moving the back layer up changes DOM order; the rendered stacking follows the list; Tab reaches every Up and Down button; the stacking changes with the keyboard alone.
8. Axe on the panel at the three widths. `npm test` exits 0; record the output. Do not commit `dist/`.
9. Commit on `claude/103-canvas-layer-editor`, push, open the PR with `Closes #821`. Stop at the PR.

## Pass when
`npm test` exits 0; the new e2e spec and axe pass at all three widths in both schemes.

## Fail when
A layer move does not change DOM order. A button has no label. An existing editor test is changed to pass.

## Report to
Marcos, in the PR body: the test output and the keyboard check result.
