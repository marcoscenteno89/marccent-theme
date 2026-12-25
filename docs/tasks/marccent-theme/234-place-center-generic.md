# Task 234: Add the generic .place-center and use it (or .center) where place-items: center repeats
Status: open
Repo: marccent-theme
Issue: marccent-theme#1369
Branch base: master
Give to: Code in marccent-theme
Blocked by: none (task 230 and task 231 are merged; this task does not touch the calendar)
Needs Marcos: none
Decision: Marcos, 2026-12-24 (typed): "okay i approve .place-center and .inline-row for now". Repeated-styles audit: /mnt/project-files/audit/repeated-styles-2026-12-24.md
MDN page checked: not needed (one CSS property, and a class name on existing elements)

## Goal

`place-items: center` is written in 9 component rules. Add ONE generic class, `.place-center`, for the cells that hold several children, and use the existing `.center` (styles/layout.css:130) for the cells that hold one child. Delete the component's copy. Nothing renders differently.

Rule for choosing (apply to each use, and say which you chose in the PR):
- One child element in the cell: use `.center`. `.center` also sets `display: grid` and `grid-auto-flow: column`; with one child, the flow does not change where the child goes.
- Several child elements: use `.place-center`.
- A rule that keeps other declarations keeps its selector; only the `place-items` line goes.
- A rule that has nothing left after its `place-items` line is deleted, and its class goes too, under the removal process (AGENTS.md, "Removal process").

## Files and edits

1. `styles/layout.css`: add one line directly after `.center` (line 130), inside the same `@layer layout` block:
   `.place-center { place-items: center; }`
   Do not add anything else to layout.css.

2. `styles/components/orbit.css`
   - line 9: `.orbit-stack { place-items: center; }`. The rule has no other declaration, so delete the whole rule. Before you delete the class `orbit-stack`, run the removal process: `git grep -n "orbit-stack" -- core lib scripts markup tests docs styles` and list every use in the PR. Expected uses: `scripts/markup-renderers/visuals.mjs:89` and the generated `markup/reference.json`. Remove the class from `visuals.mjs:89` as well. If `core/` uses it, stop and report.
   - line 31 (`.orbit-list`): delete the line `place-items: center;`. The list has several `<li>` children: the markup class in `visuals.mjs:85` becomes `stack w-100 h-100 orbit-list place-center`.
   - line 40 (`.orbit-item`): delete `place-items: center;`. One child (the button): `visuals.mjs:102` class `stack orbit-item` becomes `stack orbit-item center`.
   - line 45 (`.orbit-button`): delete `place-items: center;`. One child (the icon): `visuals.mjs:95` adds `center` to the class array.

3. `styles/components/card-fan.css` line 11: delete `place-items: center;` (the cards are several children). `scripts/markup-renderers/motion.mjs:50`: add `place-center` to the element's class (`class="card-fan"` becomes `class="card-fan place-center"`).

4. `styles/components/gauge.css` line 25: `.gauge-ring { grid-template-areas: "gauge"; place-items: center; }` keeps its grid-template-areas and loses `place-items: center;`. Its children (dial and readout) are several, so `scripts/markup-renderers/data.mjs:85`: add `place-center` to the class only when the face is `ring`. Other faces must NOT get it (their rules do not use place-items).

5. `styles/components/compare.css` line 17: the rule `.compare-handle` loses `place-items: center;`. Its child is the knob (`.compare-knob`, one element). Find the handle's markup (`git grep -n "compare-handle" -- scripts/markup-renderers core`) and add `center` to its class if it has exactly one child element. If it has more than one child, use `place-center` and say so in the PR.

6. `styles/components/avatar.css` line 9: the rule `.avatar` loses `place-items: center;`. Find the avatar's markup (`git grep -n "avatar" -- scripts/markup-renderers core markup/cases.json`). If the avatar holds one element (an image or an icon), add `center`. If it holds only text (no child element), STOP for this file and report: text needs a different rule, and that is not decided here.

Not in this task (do not change):
- `styles/components/icons.css:9`: the rule is a selector group `:is(.fa, .fa-solid, .fa-regular, .fa-brands)`, not a class; it applies to every icon. Adding a class to every icon is a separate decision.
- `styles/components/calendar.css:25` and `:28`: tasks 230 and 231 remove or rewrite them. Do not use `.place-center` on calendar-day.
- `styles/layout.css:131` (`.col-center`): it is a generic already.

## Evidence (checked on master 9df8124)

- `git grep -n "place-items: *center" -- styles/components styles/layout.css styles/utilities.css` finds 11 lines. The 9 rules in the list above are the ones listed here; `calendar.css:25` and `:28` (tasks 230, 231) and `icons.css:9` (selector group) are excluded.
- `.stack` (styles/layout.css:277) sets `grid-template` only, not `grid-auto-flow`, so `.center` on a `.stack` element does not conflict with it.

## Layer check (required before the first edit)

The new `.place-center` and `.center` live in `@layer layout`. Component rules live in `@layer components`, and a component rule beats a layout rule for the same property whatever its specificity (styles/layers.css). Before editing, run `git grep -n "place-items\|grid-auto-flow" -- styles/components` and list every component rule that sets either property on an element that will now get `center` or `place-center`. If one exists, the new class will lose to it: stop and report it.

## Exact steps

1. Print the references: `git grep -n "place-items: *center" -- styles/components styles/layout.css styles/utilities.css`. Expected: the 11 lines above. Stop if the list differs.
2. Run the layer check above. Paste its output in the PR body.
3. Make the edits in the order given.
4. Run `npm run markup` and `git diff --stat markup/reference.json`. Expected: only the markup of the elements listed above changes.
5. Run `npm test`. Expected: exit 0.
6. Run `git grep -n "place-items: *center" -- styles/components`. Expected: only `calendar.css` (tasks 230, 231) and `icons.css:9` remain.
7. Run `npm run cases`. Check the orbit, card-fan, gauge (ring and one other face), compare and avatar cases at 375, 768 and 1280 px, light and dark. Keep before and after screenshots at deviceScaleFactor 2 for each. They must match.

## Done when

- The edits are made, the greps in steps 1 and 6 print what is expected, `npm test` exits 0, and the screenshots match.
- The PR body lists, for each element, `center` or `place-center` and the reason, and says "Closes #1369".
