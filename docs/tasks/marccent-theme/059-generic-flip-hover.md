# Task 059: one generic horizontal flip hover in styles/hovers.css (replaces the hex-flip rules)
Status: open
Repo: marccent-theme
Issue: marccent-theme#688 (Closes #688 when the PR merges)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Why this task exists

Marcos decided on 2026-12-09: the hex flip is a generic horizontal flip, not a rule for one component. The flip belongs in `styles/hovers.css`, and every hover lives there (PRODUCT-LINE.md section 4, rule 12, changed on 2026-12-09). No per-component CSS file.

This is a refactor of the existing hex-flip behaviour, not a new feature. The freeze allows it: it finishes what exists (PRODUCT-LINE.md section 3).

Related: PR #482 (open, Code's hex-flip hover and focus) is the PR this replaces. Do not close #482 from this task. Marcos decides when #482 closes. Carry its test over (step 5), then #482 is obsolete.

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
2. In `styles/hovers.css`, replace the HEX FLIP block with a generic flip block. Name the class `.hover-flip` (a hover class, like `.hover-tilt`, so it matches the rule "all hovers live in hovers.css" and the class prefix `hover-`). The rules are the same as the block above, with the selector changed:
   - `.hover-flip` replaces `[data-component="hex-flip"]` for the root rules (preserve-3d, perspective transform, transition with `var(--duration-slow)`, `cursor: pointer`);
   - `.hover-flip > *` keeps `grid-area: 1 / 1` and `backface-visibility: hidden`;
   - `.hover-flip > :last-child` keeps `transform: rotateY(180deg)`;
   - `.hover-flip:is(:hover, :focus-visible)` keeps `transform: perspective(40rem) rotateY(180deg)`.
   Keep `:hover` and `:focus-visible` exactly. Do not add a shape, a size, a color or a component name to these rules.
3. Keep `data-component="hex-flip"` working as a thin alias: add the same selectors for `[data-component="hex-flip"]` in the same rule list, with a one-line comment: `/* alias: HexFlip's root, kept for its existing markup; the flip is .hover-flip */`. Do not change the markup in this PR.
4. Change HexFlip so its root gets `hover-flip` in addition to `grid` and `data-component="hex-flip"` (`components/widgets/layout.js`). Its faces keep `shape-hexagon`. Only this one change to the component. Do not touch other components.
5. Carry over `tests/e2e/hex-flip.spec.mjs` from PR #482 (branch `agentq/issue-391`, head 58709ad75b26a604ea04a5eabef205b462773232 at the time of writing). Change its selectors to the generic class, and keep its checks: the flip on hover, the flip on focus, the back face's name visible after the flip. Add one check that a non-hex element with `hover-flip` also flips (proves the rule is generic).
6. Document the class: one line in the hovers section of the utilities docs (the place where `.hover-tilt` is listed; search `docs/` for `hover-tilt`). Say: `hover-flip` turns an element to its back face on hover or focus; the back face is the element's last child; the shape comes from a `shape-*` class.
7. Conformance: add a check to the existing conformance test (`npm run conformance` or the test that reads `styles/`) that fails when a file in `styles/` other than `styles/hovers.css` has a `:hover` rule whose selector names a component (a `data-component` or a component class). If the existing conformance test cannot host it without a large change, stop and write what you found in the PR body; do not add a new test framework.
8. Run `npm test` in marccent-theme. Paste the result line (the pass count) in the PR body.
9. Open a PR with `Closes #688` in the body. Do not merge. Do not commit `dist/`.

## Pass when

- `styles/hovers.css` has one flip block, `.hover-flip`, with no component name in it, and `[data-component="hex-flip"]` only as an alias.
- No file in `styles/` other than `hovers.css` holds a hover rule for a component.
- `shape-hexagon` is not in the flip rules.
- The e2e test from #482, carried over and changed to the generic class, passes, plus the non-hex check.
- `npm test` passes.

## Fail when

- The flip rules name `hex` or any component, or contain a shape or a size.
- `:hover` or `:focus-visible` is missing from the flip.
- HexFlip's root lost its `grid` class.
- The alias is removed (existing markup on other repos would stop flipping).

## Notes for Hub after the PR

- Chrome check after the PR: a Chrome PASS on the cases page `#layout`, case "a person" (hover, mouse away, Tab focus), on the PR head. Hub writes that task when the PR is open.
- Once this merges, #482 is obsolete. Hub reports it to Marcos to close.
- Downstream: marccent-blocks and marccent-wp use the HexFlip markup through the adapters. The alias keeps them working; no adapter change in this task.
