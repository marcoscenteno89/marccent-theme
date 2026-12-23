# Task 105: clock, solar system, atom and scenery scenes built on the scene
Status: blocked
Repo: marccent-patterns
Issue: #823 (theme side: the markup reference and the cases; patterns repo: the pattern files)
Branch base: main
Blocked by: #819 (task 101, scene), #820 (task 102, Orbit content slot). Task 104 (#822) is done: Scenery is removed (PR #920). Parallax is removed (task 173); the parallax scenes are dropped with it.
Needs Marcos: none
Give to: Code in marccent-patterns

## Goal
Rebuild the orbit clock, solar system and atom patterns, and the scenery scenes, on the scene and the Orbit content slot, as `docs/specs/scene.md` section 10 says.

## Steps
1. Wait for #819, #820 and #822 to merge. This task is `blocked` until then.
2. Branch from `claude/orbit-patterns` (commit d74f02a) or from main, whichever holds the three pattern files; say which in the PR body.
3. `patterns/orbit-clock.html`: keep the three stacked Orbits; add a scene layer at the centre holding the time and date.
4. `patterns/solar-system.html`: sun and planets as Orbit items; each planet with moons holds a scene (its moon ring) in its content slot.
5. `patterns/atom.html`: electron rings as Orbits; the nucleus as a scene layer at the centre.
6. (Dropped 2026-12-14: Marcos approved removing Scenery with no replacement, so there are no scenery scenes; do not write them.) Scenery scenes: one pattern file per scene listed in `docs/specs/scene.md` section 14.
7. Each pattern uses only theme components and classes (no CSS of its own; PATTERNS.md).
8. Run `npm test` in marccent-patterns and record the output. Then, in marccent-theme, `npm run conformance`.
9. Commit, push, open the PR with `Closes #823` and `Closes #352` in the body. Stop at the PR.

## Pass when
Both `npm test` runs exit 0. Each pattern renders at 375, 768 and 1280 px with no console error in Playwright.

## Fail when
A pattern carries CSS or JS of its own. A pattern is missing from the list in spec section 14.

## Report to
Marcos, in the PR body: the test output and the list of patterns rebuilt.
