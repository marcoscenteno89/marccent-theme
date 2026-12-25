# Task 235: Add the generic .inline-row and use it on .chip and .menu-link (not .btn)
Status: open
Repo: marccent-theme
Issue: marccent-theme#1370
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: Marcos, 2026-12-24 (typed): "okay i approve .place-center and .inline-row for now". `.btn` is left out on purpose; see "Not in this task". Repeated-styles audit: /mnt/project-files/audit/repeated-styles-2026-12-24.md
MDN page checked: not needed (three CSS properties and class names)

## Goal

Three declarations repeat in `.chip`, `.menu-link` and `.btn`: `display: inline-grid`, `grid-auto-flow: column`, `align-items: center`. Add ONE generic class, `.inline-row`, with exactly those three, and use it on the chip and the menu link. Delete the copies from their rules. Nothing renders differently.

## Verified before writing (master 9df8124)

- `.chip` (styles/components/chip.css:6-9): `display: inline-grid; grid-auto-flow: column; align-items: center;`. Same three values.
- `.menu-link` (styles/components/menu.css:4-7): `display: inline-grid; grid-auto-flow: column; align-items: center;`. Same three values.
- `.btn` (styles/components/button.css:12-15): the same three values, plus `justify-content`, `gap`, `padding` and others. `.btn` keeps those, and it is not changed here.

## Files and edits

1. `styles/layout.css`: add one rule, in the `@layer layout` block, next to `.center` (line 130):
   `.inline-row { display: inline-grid; grid-auto-flow: column; align-items: center; }`
   Do not add anything else.

2. `styles/components/chip.css`: in `.chip` (lines 6-9), delete the three lines `display: inline-grid;`, `grid-auto-flow: column;` and `align-items: center;`. Keep `gap`, `padding`, `border-radius`, `line-height`, `white-space`.
   Markup: `scripts/markup-renderers/data.mjs:170` (`<span class="chip pill fs-sm bg-scrim justify-self-start">` and the sibling chip, both on that line): add `inline-row` to each chip class. `core/tag-input.js:52` (`make('li', 'chip pill bg-primary-tint', …)`): add `inline-row` to the class string. Run `git grep -n "chip" -- scripts/markup-renderers core` first and list every chip creation in the PR; add `inline-row` to each.

3. `styles/components/menu.css`: in `.menu-link` (lines 4-7), delete the same three lines. Keep `justify-content`, `gap`, `padding`, `border-radius`, `color`, `text-decoration`, `white-space`.
   Markup: `scripts/markup-renderers/overlays.mjs:52` (`cx('menu-link', className, item.className)`): add `inline-row` to the `cx` call. `scripts/markup-renderers/overlays.mjs:65` (`cx('menu-link caret', linkClassName)`): add `inline-row`. Run `git grep -n "menu-link" -- scripts/markup-renderers core` first and list every menu-link creation in the PR.

## Not in this task (do not change)

- `.btn` (`styles/components/button.css:12-15`). Its three declarations match, but `.btn` is written on every button the renderers and the core make (for example `scripts/markup-renderers/layout.mjs:70`, `overlays.mjs:35`, `layout.mjs:161`). Adding a class there changes the markup of every button on every page. That is a separate decision for Marcos, not part of this task. Leave `.btn`'s rule as it is.
- `styles/components/menu.css:23` and later rules that set `display` on `.menu-dropdown > summary`: they stay. The summary gets `menu-link`; the summary rule's `display: grid` wins over `.inline-row` anyway, and that is the same as today.

## Layer check (required before the first edit)

`.inline-row` lives in `@layer layout`. Component rules live in `@layer components`, and a components rule beats a layout rule for the same property (styles/layers.css). Before editing, run:
`git grep -n "display\|grid-auto-flow\|align-items" -- styles/components/chip.css styles/components/menu.css styles/components/tag-input.css styles/components/tag.css`
and list every rule that sets one of the three properties on `.chip`, `.menu-link` or a selector that also matches them. If any components rule sets `display`, `grid-auto-flow` or `align-items` on those elements with a different value, the removal changes the result: stop and report it. (Also grep `styles/components` for `.chip` and `.menu-link` in selectors: `git grep -n "\.chip\|\.menu-link" -- styles/components`.)

## Exact steps

1. Print the references: `git grep -n "class=\"chip\|'chip \|chip pill\|menu-link" -- scripts/markup-renderers core`. Paste the output in the PR body.
2. Run the layer check above. Paste its output in the PR body.
3. Make the edits in the order given.
4. Run `npm run markup`, then `git diff --stat markup/reference.json`. Expected: only the chip and menu-link markup changes (each gains `inline-row`).
5. Run `npm test`. Expected: exit 0.
6. Run `git grep -n "inline-row" -- styles scripts core`. Expected: the layout rule and each markup edit above.
7. Run `npm run cases`. Check the chip and menu cases (including a dropdown menu and a vertical menu) at 375, 768 and 1280 px, light and dark. Keep before and after screenshots at deviceScaleFactor 2. They must match.

## Done when

- The edits are made, `npm test` exits 0, and the screenshots match.
- The PR body lists each chip and menu-link creation with its edit, and says "Closes #1370".
