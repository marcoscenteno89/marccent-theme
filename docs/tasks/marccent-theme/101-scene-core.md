# Task 101: the scene component (placed layers, percent x and y)
Status: open
Repo: marccent-theme
Issue: #819
Branch base: master
Blocked by: none
Needs Marcos: none (D1 is decided: option (a), the parent sets the size; final, not provisional)
Give to: Code in marccent-theme

## Goal
Build the scene component exactly as `docs/specs/scene.md` sections 1 to 6 and 11 say. Read that spec first; it is the contract.

## Steps
1. Read `docs/specs/scene.md`, `docs/PRODUCT-LINE.md` section 4 (rule 9: width and outer margin), `docs/PATTERNS.md`, and `docs/WORKING.md`.
2. Look at how an existing container component is laid out in this repo (its folder, its `markup/settings.json` entry, its `markup/cases.json` case, its e2e spec). Follow that layout. Vanilla JS only: no React.
3. Children: the scene takes any number of children (several, not one), each a block or a container, each absolutely positioned as `.scene-item` (spec section 1, Marcos 2026-12-11).
4. Markup and CSS: `.scene` (position relative, width auto, `aspect-ratio: var(--scene-ratio, 16 / 9)`, max-width 100%, margin 0, overflow hidden). `.scene-item` (position absolute, `left: calc(var(--x, 50) * 1%)`, `top: calc(var(--y, 50) * 1%)`, `translate: -50% -50%`, max-width 100%, width auto). Ratio values: `square` (1 / 1), `wide` (16 / 9, default), `tall` (4 / 5).
4. Settings: `markup/settings.json`: Scene (`layers`, `ratio`, `label`) and SceneItem (`content`, `x`, `y`, `parent: "Scene"`), version 1. Update `markup/reference.json` and the adapters' markup in the same pass if the repo's `npm test` requires it.
5. Cases in `markup/cases.json`: one scene with three layers at default positions; one with `x 0 y 0` and `x 100 y 100` children; one per ratio value.
6. e2e: `tests/e2e/scene.spec.mjs` at 375, 768 and 1280 px, light and dark. Checks: centre child at 50/50 is centred; child at 0/0 is at top-left of the scene; last child covers first where they overlap; Tab order equals DOM order.
7. Axe on every scene case at the three widths.
8. Run `npm test` and record the output. Do not commit `dist/`.
9. Commit on a branch `claude/101-scene-core`, push with `git push -u origin claude/101-scene-core`, open the PR with `Closes #819` in the body. Stop at the PR. Code never merges.

## Pass when
`npm test` exits 0 with no failure lines; the new e2e spec passes at all three widths in both schemes; axe reports zero violations on every scene case.

## Fail when
Any existing test is skipped or changed to pass. The scene sets a width or an outer margin on its root (rule 9). Any child position is set by something other than `--x` and `--y`.

## Report to
Marcos, in the PR body: the `npm test` output, the e2e and axe results per width, and the list of open choices (D1 is still Marcos's).
