# Task 102: Orbit items hold any content, a scene included (#341 content slot)
Status: open
Repo: marccent-theme
Issue: #820
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme

## Goal
Add the content slot to Orbit items as `docs/specs/scene.md` section 7 says, using the design in #341's body. Drop the nesting special case.

## Steps
1. Read `docs/specs/scene.md` section 7 and #341's body (its "Design" and "Decisions made while building" sections).
2. Marcos's worktree `claude/341-orbit-content` is not committed. If Marcos has pushed it, start from it and say so in the PR body. If not, start from master and build the same design.
3. Implement: each Orbit item is a face (the button on the ring) and an `.orbit-content` block that accepts any component. Pointer: items `pointer-events: none`, face and content `auto`. Content shows upright in the centre when its item is picked. The other items' content carries `hidden`. `core/orbit.js` finds faces and content with `:scope >`.
4. Settings: OrbitItem gets `content` (type content), version 2 to 3, in `markup/settings.json`.
5. Cases: one Orbit with a scene (from task 101 once merged; if it is not merged yet, use a plain component and say so in the PR body) in one item.
6. Tests: `tests/e2e/orbit.spec.mjs` keeps all its existing tests passing. Add: an outer Orbit's selector finds only its own faces when an item holds another Orbit.
7. Run `npm test`; record the output. Do not commit `dist/`.
8. Commit on `claude/102-orbit-content-slot`, push, open the PR with `Closes #820` and `Refs #341` in the body (#341 is already closed; `Closes` would do nothing), and say in the body that #341's nesting special case is dropped. Stop at the PR.

## Pass when
`npm test` exits 0; `tests/e2e/orbit.spec.mjs` passes at 375, 768 and 1280 px in both schemes (the file has 48 tests today; all 48 must still pass).

## Fail when
An existing Orbit test is changed to pass. A nested Orbit reads its parent's faces. Content rotates with its item.

## Report to
Marcos, in the PR body: the `npm test` output, the Orbit e2e counts per width, and which base the branch started from.
