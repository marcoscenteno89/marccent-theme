# Task 223: add WCAG AA contrast check for every design style (rule 17)
Status: open
Repo: marccent-theme
Issue: marccent-theme#1294
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none (Marcos's card "Adopt all five", 2026-12-24, recorded as rules 14 to 19 in PRODUCT-LINE.md section 4; rule 19 typed in the project chat)

## Goal
Check that every text colour meets 4.5:1 against its background, and every control part meets 3:1, in every design style in `styles/themes/`, in light and dark (rule 17).

## Files
- scripts/contrast.mjs (NEW): reads each style's tokens, computes the ratio for each text and background pair, prints a table
- package.json: add `contrast` to the `test` script only after the script passes on master (one line)
- styles/tokens or styles/themes/* only for pairs that fail (fix the token value in the style, not in a component)

## Exact steps
1. Create branch `claude/223-contrast-check` from master.
2. List the design styles: `ls styles/themes`. Paste the output in the PR body.
3. Write `scripts/contrast.mjs`. For each style and each mode (light, dark): take the text tokens and background tokens the style defines, compute the WCAG relative-luminance contrast ratio, and fail any text pair under 4.5:1 (3:1 for large text). Print one line per pair.
4. Run `node scripts/contrast.mjs`. Paste the full output in the PR body. Fix each failing token pair in its style file. Do not change a component.
5. Add `node scripts/contrast.mjs` to `npm test` only when step 4 prints no failures.
6. Run `npm test` and paste its last lines.
7. Open the PR. Body starts with `Closes #N`.

## Checks
- `node scripts/contrast.mjs` prints no failing pair for any style, in light and dark.
- `npm test` passes, with the contrast step in it.
- The axe colour-contrast result on the cases page stays clean (TESTING.md section 4).

## Done when
The script is on master in `npm test`, every style passes, and the PR is open with the output pasted.

## Notes
Large text: 24 px, or 18.66 px bold, and larger. The 3:1 non-text rule covers control borders and icons a user needs to see.
