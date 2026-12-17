# Task 199: hover-flip-x stalls when the pointer moves during the turn (fix the hover, not the angle)
Status: open
Repo: marccent-theme
Issue: none yet. The merge thread creates it: `project: marccent-theme`, `bug`, 1.0 milestone, label `code`, added to "Marccent queue" at Todo. Its PR says `Closes #N`.
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none for this task. (The `.hover-flip` coin hover has the same bug; Marcos decides its fix or removal. See "Not in this task".)

## What the bug is (read first)

Marcos: "hover-flip-x has an issue. If moving the cursor during the animation, the animation stalls."

Cause, checked in a headless browser (Playwright, 2026-12-17):
- `.hover-flip-x` is the element that rotates AND the element that gets `:hover`.
- While it turns, its projected box gets thinner. At 90 degrees it is edge-on: width 0. Measured: `getBoundingClientRect().width` = 0 and `:hover` = false with the pointer on the centre of where the element was.
- So the pointer leaves the element at about 90 degrees, `:hover` drops, the rule goes back to `rotateY(0deg)`, the element turns back into view under the pointer, `:hover` comes back, and so on. The turn stalls, or flickers, while the cursor is moving over it.

MDN (read 2026-12-17, developer.mozilla.org stored copies): `perspective` applies to the element's CHILDREN ("It is used to apply a perspective transform to the children of the element"). `backface-visibility: hidden` hides a face turned away from the viewer. MDN's `:hover` page does not say how hit-testing follows a 3D transform; the cause above is from the measurement, not from MDN.

## The fix

Keep `:hover` on a root that does NOT rotate. Turn the faces (its children) instead. The root's box is then always the full grid cell, so the pointer stays on it through the whole turn. Measured: with the root flat and the faces at 90 degrees, the root still matches `:hover` (true).

Replace the FLIP X block in `styles/hovers.css` (currently lines 612 to 630, starting with the comment `/* FLIP X:`) with exactly this. Keep the comment's meaning, rewrite it to match:

```css
/* FLIP X: any element with .hover-flip-x turns over on hover or keyboard focus, front face to back face. The back face
   is its last child; the front is its first. The shape comes from a shape-* class on each face, not from this rule.
   The ROOT does not rotate: its faces do. A rotating element goes edge-on at 90 degrees, loses its hit area, and drops
   :hover, which turns it back and stalls the turn. The root stays put, so it keeps :hover through the whole turn.
   The root gives the faces their perspective. The faces share one grid cell (the grid class on the root). */
.hover-flip-x {
  perspective: 40rem;
  cursor: pointer;
}
.hover-flip-x > * {
  grid-area: 1 / 1;
  backface-visibility: hidden;
  transform: rotateY(0deg);
  transition: transform var(--duration-slow) ease-in-out;
}
.hover-flip-x > :last-child { transform: rotateY(180deg); }
.hover-flip-x:is(:hover, :focus-visible) > * { transform: rotateY(180deg); }
.hover-flip-x:is(:hover, :focus-visible) > :last-child { transform: rotateY(360deg); }

@media (prefers-reduced-motion: reduce) {
  .hover-flip-x > * { transition: none; }
}
```

Do NOT put `transform`, `transform-style` or `transition` on `.hover-flip-x` itself. Do NOT add a component name, a shape, a size or a colour to these rules. Keep `:hover` and `:focus-visible` in the selector.

HexFlip's markup does not change: `scripts/markup-renderers/visuals.mjs` line 27 already gives the root `grid hover-flip-x` and `tabindex="0"`, and its faces already have `shape-hexagon`.

## Tests to change: tests/e2e/hex-flip.spec.mjs

The helper `turnOf` reads the transform of the ROOT (`getComputedStyle(el).transform`). After the fix the root is never rotated, so every `turnOf(...)` assertion reads 1 (no turn) and fails. Change the helper to read the FRONT face:

- `turnOf = (locator) => locator.locator('> :first-child').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m11)`.
- Keep the expected values (1 at rest, -1 when turned). The front is the first child: at rest cos(0)=1, turned cos(180)=-1.
- Other assertions on the root's `transform` (if any) move to the faces. Check every `.transform` or `turnOf` call in the file.

Add ONE regression test (new, in the same file, same style):
- Name: "the pointer stays on the flip while it turns edge-on".
- Steps: go to `/#hexFlip`; move the mouse onto the flip's centre; wait until `turnOf(flip)` is within 0.1 of 0 (the faces are edge-on); assert `flip.evaluate(el => el.matches(':hover'))` is true at that moment; then wait until `turnOf(flip)` is about -1; assert `:hover` still true.
- This test must FAIL on master (before the fix) and PASS after it. Before you change any CSS, run it once on master and paste the failing output into the PR body. Then apply the fix and paste the passing output.

Keep the existing tests: the hover turn, leaving turns back, focus turn with Tab, reduced motion (no transition) and the non-hex `hover-flip-x` check.

## Steps

1. Branch from master: `claude/fix-hover-flip-x-stall`. Work in a worktree of its own (not in a shared checkout).
2. Add the regression test above to `tests/e2e/hex-flip.spec.mjs`. Run it on master: it must fail. Paste the output.
3. Replace the FLIP X block in `styles/hovers.css` with the block above.
4. Change `turnOf` as above, and any other root-transform assertion in the file.
5. Run the hex-flip spec: `npx playwright test tests/e2e/hex-flip.spec.mjs --trace off`. Paste the pass count.
6. Run `npm test` in marccent-theme. Paste the pass count line.
7. Confirm no other file changed: `git diff --stat` should show `styles/hovers.css` and `tests/e2e/hex-flip.spec.mjs` only.
8. Open a PR. Do not merge. Do not commit `dist/`. Body: `Closes #N` (the issue the merge thread gives), the Step 2 and Step 5 outputs, the `npm test` line.

## Pass when

- The regression test fails on master and passes on the branch.
- `.hover-flip-x` (the root) has no `transform`, `transform-style` or `transition` in `styles/hovers.css`.
- Under `prefers-reduced-motion: reduce` the faces have no transition (the existing reduced-motion check still passes).
- The shape stays on the faces: `shape-hexagon` is not in the flip rules.
- `npm test` passes.

## Fail when

- The root gets a `transform`, so it rotates again.
- `:hover` or `:focus-visible` is missing from the selectors.
- A component name, shape, size or colour appears in the flip rules.
- Any other file changes.

## Not in this task

- `.hover-flip` (the coin: `rotate: y 1turn` on the element itself, `styles/hovers.css` lines 526 to 527). It has the same geometry and will stall the same way (measured: width 0 at 90 degrees, `:hover` false). No component uses it in this repo (searched: `styles/hovers.css` is the only place it appears). Its fix or removal is Marcos's decision. Do not change it in this PR.

## Notes for Hub after the PR

- The check after merge: a Playwright PASS on the cases page `#layout`, case "a person" (hover, move the pointer during the turn, mouse away, Tab focus). Playwright counts for this (no login needed).
- Downstream: marccent-blocks and marccent-wp render HexFlip through the adapters with the same root markup. They do not need a change for this fix. Confirm that after the merge; if their markup adds `transform` on the root, that is a separate issue.
