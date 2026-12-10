# Task 059: one generic horizontal flip hover in styles/hovers.css (replaces the hex-flip rules)
Status: in progress
Repo: marccent-theme
Issue: marccent-theme#688 (Closes #688 when the PR merges)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Why this task exists

Marcos decided on 2026-12-09: the hex flip is a generic horizontal flip, not a rule for one component. The flip belongs in `styles/hovers.css`, and every hover lives there (PRODUCT-LINE.md section 4, rule 12, changed on 2026-12-09). No per-component CSS file.

This is a refactor of the existing hex-flip behaviour, not a new feature. The freeze allows it: it finishes what exists (PRODUCT-LINE.md section 3).

Related: PR #482 (Code's hex-flip hover and focus) duplicates the HexFlip hover that merged #381 already put on master (Dec 8). Under the duplicate rule (AGENTS.md) #482 is closed by Hub on Marcos's answer of 2026-12-09, with a comment pointing here. Its test is carried over in step 5.

## What exists on master now (read first)

- `styles/hovers.css`, lines 615 to 626: the block headed "HEX FLIP". It targets `[data-component="hex-flip"]`:
  - the root: `transform-style: preserve-3d`, `transform: perspective(40rem) rotateY(0deg)`, a transition, `cursor: pointer`;
  - `> *`: `grid-area: 1 / 1` and `backface-visibility: hidden`;
  - `> :last-child`: `transform: rotateY(180deg)`;
  - `:is(:hover, :focus-visible)`: `transform: perspective(40rem) rotateY(180deg)`.
- The hexagon is NOT in these rules. It comes from the utility class `.shape-hexagon` in `styles/utilities.css` (about line 321), on each face. HexFlip (`components/widgets/layout.js`) puts `shape-hexagon` on its faces. Keep that. The generic flip must stay shape-free.
- The `grid` class on the root (HexFlip's root has it) gives the two faces their shared cell. Keep the `grid` class on the root. Do not move the grid rule into hovers.css.

## Goal

One generic flip hover, in `styles/hovers.css`, that turns any element on hover or keyboard focus, front face to back face, with no shape and no component name. HexFlip keeps working through it.

## Steps

1. Branch from master: `claude/059-generic-flip-hover`. Work in a worktree of its own.
2. In `styles/hovers.css`, replace the HEX FLIP block with a generic flip block. Name the class `.hover-flip-x` (a hover class, like `.hover-tilt`, so it matches the rule "all hovers live in hovers.css" and the class prefix `hover-`). The rules are the same as the block above, with the selector changed:
   - `.hover-flip-x` replaces `[data-component="hex-flip"]` for the root rules (preserve-3d, perspective transform, transition with `var(--duration-slow)`, `cursor: pointer`);
   - `.hover-flip-x > *` keeps `grid-area: 1 / 1` and `backface-visibility: hidden`;
   - `.hover-flip-x > :last-child` keeps `transform: rotateY(180deg)`;
   - `.hover-flip-x:is(:hover, :focus-visible)` keeps `transform: perspective(40rem) rotateY(180deg)`.
   Keep `:hover` and `:focus-visible` exactly. Do not add a shape, a size, a color or a component name to these rules.
3. Do NOT keep a `[data-component="hex-flip"]` selector in `styles/hovers.css`. A component name in that file breaks the rule (PRODUCT-LINE.md section 4, rule 12, 2026-12-09). The alias is replaced by the class: HexFlip's root gets `hover-flip-x` (step 4). Markup that still has only `data-component="hex-flip"` stops flipping; the adapters that render HexFlip get the class in the same downstream round (see Notes). Do not change the markup in this PR beyond step 4.
   Add to the flip block, after the rules above: `@media (prefers-reduced-motion: reduce) { .hover-flip-x { transition: none; } }`. Under reduced motion the flip does not animate: the back face shows at once on hover or focus, and the front shows again when the pointer leaves or focus moves.
4. Change HexFlip (`components/widgets/layout.js`) so its root gets `hover-flip-x` in addition to its `grid` class. The hex-flip name leaves the CSS: no selector, class or comment named `hex-flip` in `styles/hovers.css` or any other file in `styles/`. The `data-component="hex-flip"` attribute stays in the markup, because it names the component (not the hover) and tests use it; whether it goes too is an open question for Marcos, not part of this task. HexFlip's faces keep `shape-hexagon` (the class is in `styles/utilities.css`, line 321). Only this one change to the component. Do not touch other components.
5. Carry over `tests/e2e/hex-flip.spec.mjs` from PR #482 (branch `agentq/issue-391`, head 58709ad75b26a604ea04a5eabef205b462773232 at the time of writing). Change its selectors to the generic class, and keep its checks: the flip on hover, the flip on focus, the back face's name visible after the flip. Add one check that a non-hex element with `hover-flip-x` also flips (proves the rule is generic).
6. Document the class: one line in the hovers section of the utilities docs (the place where `.hover-tilt` is listed; search `docs/` for `hover-tilt`). Say: `hover-flip-x` turns an element to its back face on hover or focus; the back face is the element's last child; the shape comes from a `shape-*` class.
7. Conformance: add a check to the existing conformance test (`npm run conformance` or the test that reads `styles/`) that fails when a file in `styles/` other than `styles/hovers.css` has a `:hover` rule whose selector names a component (a `data-component` or a component class). If the existing conformance test cannot host it without a large change, stop and write what you found in the PR body; do not add a new test framework.
8. Run `npm test` in marccent-theme. Paste the result line (the pass count) in the PR body.
9. Open a PR with `Closes #688` in the body. Do not merge. Do not commit `dist/`.

## Pass when

- `styles/hovers.css` has one flip block, `.hover-flip-x`, with no component name in it. No `data-component` selector is in that file.
- Under `prefers-reduced-motion: reduce` the flip has no transition (test it in Playwright with reduced motion on).
- No file in `styles/` other than `hovers.css` holds a hover rule for a component.
- `shape-hexagon` is not in the flip rules.
- The e2e test from #482, carried over and changed to the generic class, passes, plus the non-hex check.
- `npm test` passes.

## Fail when

- The flip rules name `hex` or any component, or contain a shape or a size.
- `:hover` or `:focus-visible` is missing from the flip.
- HexFlip's root lost its `grid` class.
- HexFlip's root lacks `hover-flip-x`, or `grid`.
- A `data-component` selector for a component appears in `styles/hovers.css`.

## Notes for Hub after the PR

- Chrome check after the PR: a Chrome PASS on the cases page `#layout`, case "a person" (hover, mouse away, Tab focus), on the PR head. Hub writes that task when the PR is open.
- Once this merges, #482 is obsolete. Hub reports it to Marcos to close.
- Downstream: marccent-blocks and marccent-wp render HexFlip through the adapters. After this merges, each needs its root class `hover-flip-x` (its own task, after this one). Until then their HexFlip does not flip. Hub writes those tasks.
