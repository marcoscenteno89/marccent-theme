# Task 221: Remove the .theme-swatch-slide class
Status: open
Repo: marccent-theme
Issue: marccent-theme#1338
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

Remove a class whose only rule (`width: auto`) is already set by an inline style on the same element. Nothing renders differently afterward.

## Files

- `core/palette-swatches.js` (line 82): inside the template string, change `class="swiper-slide theme-swatch-slide"` to `class="swiper-slide"`. Keep the rest of the element, including `style="width:auto"`, exactly as it is.
- `styles/components/theme-editor.css` (line 17): delete the rule `.theme-swatch-slide { width: auto; }`.

## Evidence (checked on master 83b9361)

- An exact-token search for `theme-swatch-slide` finds only `core/palette-swatches.js:82` and the rule at `theme-editor.css:17`.
- No builder makes a class starting `theme-swatch-` from a variable.

## Exact steps

1. Print the references: `git grep -n -E "(^|[\"' ])theme-swatch-slide([\"' ]|$)" -- core lib scripts markup tests docs styles`. Expected: two lines, the two files above. If there are others, stop and report them.
2. Make the two edits above.
3. Run `npm test`. Expected: exit 0.
4. Run `git grep -n "theme-swatch-slide"`. Expected: no output.

## Done when

- The two edits are made, `npm test` passes, and the grep in step 4 prints nothing.
- The PR body says "Closes #1338" and names the commands and their output.
