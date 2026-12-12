# Task 107: Scene items can take a width (full-width layers), after Marcos decides N1
Status: cancelled
Notes: cancelled 2026-12-12. Marcos decided N1: no width setting on scene items; full-width layers are made with CSS in the styles or classes setting (scene.md D5). Issue #842 closed with the decision.
Repo: marccent-theme
Issue: to be created by Hub with this PR (label project: marccent-theme, feature, code, needs-input)
Branch base: master
Blocked by: #819 (task 101, the Scene core)
Needs Marcos: N1 in docs/specs/scene-inventory.md section 3. Options: (a) a width in % of the Scene on each Scene item, with x and y (recommended; a documented exception to PRODUCT-LINE rules 5 and 9, covering the Scene item only); (b) a fixed class `scene-item-full` (width 100%) chosen in settings, no scaling; (c) no. Do not start until Marcos has answered; if he picks (b) or (c), this file is rewritten first.
Give to: Code in marccent-theme

## Why
Scenery's layers must span the whole box. A Scene item has `width: auto` (spec docs/specs/canvas.md section 2, or docs/specs/scene.md after #840), so an SVG inside it has no width to fill. See docs/specs/scene-inventory.md problem P1.

## Goal
With option (a) chosen: a Scene item can take a `width` setting, a number from 0 to 100, as a % of the Scene's width, so a full-width layer is `x 50, width 100`. Nothing else changes.

## Steps (for option a)
1. Read docs/specs/scene-inventory.md section 2 (P1, P2) and section 3 (N1, with Marcos's answer), docs/specs/scene.md (or canvas.md until #840 merges), docs/PRODUCT-LINE.md section 4 rules 5 and 9.
2. Add the exception to PRODUCT-LINE.md in the same PR, as a rule line that says: "A Scene item's x, y and width are data (% of its Scene), written as inline custom properties; they are not classes." This is a rule change: the PR stays open until Marcos's OK is in the PR (AGENTS.md merge gate item 6).
3. In `markup/settings.json`, the Scene item entry gets `width`: type number, default unset (auto), sanitize number, about "Its width, as a % of the Scene (100: full width). Unset: it shrinks to its content".
4. In the markup, when `width` is set, the item's style gets `--w: <n>` and the CSS sets `width: calc(var(--w) * 1%)` on `.scene-item` only when `--w` is present. Without it, the item keeps `width: auto`.
5. Cases: one Scene with a child at `x 50, width 100` holding an SVG with `width: 100%`.
6. e2e (`tests/e2e/scene.spec.mjs`): at 375, 768 and 1280 px, the full-width child's box equals the Scene's box (same left and right edge).
7. Axe on the case at the three widths.
8. Run `npm test`; record the output. Do not commit `dist/`.
9. Commit on `claude/107-scene-full-width-layers`, push with `git push -u origin claude/107-scene-full-width-layers`, open the PR with `Closes #<issue>` and the rule-change note. Stop at the PR. Code never merges.

## Pass when
`npm test` exits 0; the e2e full-width check passes at all three widths; axe reports zero violations on the case.

## Fail when
The Scene's own root gets a width (rule 9). A child's position is set by anything other than the inline custom properties. An existing Scene test is changed to pass.

## Report to
Marcos, in the PR body: the `npm test` output, the e2e result per width, and the rule-change line for Marcos's OK.
