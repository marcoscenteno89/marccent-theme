# Task 107: scene children take top, bottom, left, right, width and height (no z-index)
Status: blocked
Repo: marccent-theme
Issue: to be created by Hub for this task (label project: marccent-theme, feature, code, needs-input; no assignee)
Branch base: master
Blocked by: #819 (task 101, the scene core)
Needs Marcos: (1) the x and y question in docs/specs/scene.md D6: do x and y stay next to top and left, or are they replaced by them? (2) the unit for width and height, and for top, bottom, left and right: % of the scene, or CSS lengths? (3) the rule 5 and rule 9 exception text for scene children (D6). Do not start until all three are answered; if any answer changes this file, rewrite it first.
Give to: Code in marccent-theme

## Why
Marcos (2026-12-12, typed, D6 in docs/specs/scene.md): a scene child gets top, bottom, left, right, width and height. This reverses D5 for scene children only. Other components still take their size from their parent (rule 9).

## Goal
A SceneItem takes these settings, and the scene places it with them. Stacking follows DOM order only (the layer list). The scene and its patterns use no z-index.

## Steps (after the three answers above)
1. Read docs/specs/scene.md sections 2 to 5, D1, D5, D6 and D7, docs/PRODUCT-LINE.md section 4 rules 5 and 9, and the exception text Marcos approved.
2. In `markup/settings.json`, SceneItem gets the settings named in the answer to Needs Marcos (1) and the six box settings: `top`, `bottom`, `left`, `right`, `width`, `height`. Each: type number, unset by default, sanitize number, about "its place or size in the scene, in the unit Marcos chose". Version 1 stays (the entry is new in this round, not released).
3. The markup writes each set value as a custom property on the `.scene-item` element (`--scene-top`, and so on). The CSS reads them. An unset value writes nothing.
4. The scene root keeps `width: auto` and `height: auto` (rule 9). Only a SceneItem sets its own box.
5. No `z-index` in the scene's CSS, its markup, or its patterns. Stacking is DOM order: the first child is at the back. Add a CSS check (see task on z-index, to be written after Marcos answers the z-index card) that fails on any `z-index` in `styles/components/scene.css`.
6. Cases: one scene with a child at `left 0, top 0, width 100` (a full-width layer, Scenery's kind), one with `right 0, bottom 0`, one with `width` and `height` set.
7. e2e (`tests/e2e/scene.spec.mjs`) at 375, 768 and 1280 px, light and dark: the full-width child's box equals the scene's box (same left and right edges); a child at `right 0, bottom 0` sits in the bottom-right corner; the last child is painted over the first where they overlap, with no z-index on either.
8. Axe on each new case at the three widths.
9. Run `npm test`; record the output. Do not commit `dist/`.
10. Commit on `claude/107-scene-child-box`, push with `git push -u origin claude/107-scene-child-box`, open the PR with `Closes #<issue>` and the exception line for Marcos's OK. Stop at the PR. Code never merges.

## Pass when
`npm test` exits 0; the e2e checks pass at all three widths in both schemes; axe reports zero violations on the new cases; the z-index check finds no z-index in scene files.

## Fail when
The scene root gets a width or a margin (rule 9). A child's box is set by anything other than its own settings. Any scene file has a `z-index`. An existing Scene test is changed to pass.

## Report to
Marcos, in the PR body: the `npm test` output, the e2e result per width, and the exception line for his OK.
