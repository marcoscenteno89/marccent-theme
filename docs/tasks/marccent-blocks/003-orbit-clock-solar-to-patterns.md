# Task 003: Orbit block: clock and solar system come from the theme's patterns (after #349 is released)
Status: blocked
Repo: marccent-blocks
Issue: #270 (Orbit clock and solar system become patterns; PR #349, which Hub re-opens as PR #359 onto master)
Branch base: master, after the theme release that contains PR #349 (a tag, not a commit; Marcos cuts it)
Give to: Code in marccent-blocks

Notes: blocked. Two things must happen first, in this order: (1) PR #349's change is on marccent-theme master (today it is not: it merged into its stacked base, and #359 is the PR onto master); (2) the theme is released with a tag that holds it. Hub sets this task to `open` after (2). Do not start before then.

Why: `src/shared/orbit.js` imports `OrbitClock` and `SolarSystem` from `marccent-theme/components/visuals/effects`. PR #349 removes both from that file (and the `spins` module). Once Blocks pins the new theme tag, the import is gone and the `clock` and `solar` kinds break. This task moves those two kinds to the theme's patterns, which are stacked Orbits with `period`.

Goal: the `clock` kind and the `solar` kind of the Orbit block render the theme's pattern markup (stacked Orbits), with no import of `OrbitClock` or `SolarSystem`. Nothing else in the block changes.

## Steps

1. Pull `marccent-theme` at the release tag from step (2) above. Confirm the file `components/visuals/effects.js` no longer exports `OrbitClock` or `SolarSystem`: `grep -n "OrbitClock\|SolarSystem" marccent-theme/components/visuals/effects.js` must print nothing.
2. In `src/shared/orbit.js`, remove `OrbitClock` and `SolarSystem` from the import line.
3. For the `clock` kind: render the clock pattern's markup, the stacked Orbits from the theme's `docs/PATTERNS.md` section "Orbit clock". Use the theme's `Orbit` with `sync` and `autoPlay` for the three rings (hours with 12 items and `interval` 3600000, minutes with `positions` 60 and `interval` 60000, seconds with `positions` 60 and `interval` 1000), each `startAngle` -90, `hub` false, stacked in one `stack square cq` box.
4. For the `solar` kind: render the solar system pattern from `docs/PATTERNS.md` section "Solar system": the Sun, then one Orbit per planet with `period` (Mercury 5 s, Neptune 131 s), each with its planet button and fact. Use the theme's `Orbit` with `period` for each planet's ring.
5. Keep the `kind` names and their settings in `tools/settings-map.json` (line 233 names them) unchanged.
6. Run the block's checks: `npm test` (or the block's own test command, as in its README). Run the conformance check against the theme's `markup/reference.json` for the `orbit` case set.
7. Open the PR in marccent-blocks. Body: "Refs #270" and the list of files. One goal only: the clock and solar kinds.

## Pass when

1. `src/shared/orbit.js` has no import of `OrbitClock` or `SolarSystem`.
2. Both kinds render: the clock shows the local time, and the solar kind shows the Sun and eight planets.
3. The block's checks pass, and `npm run conformance` (or the block's equivalent) passes.
4. The PR body names the theme tag it pins.

## Fail when

1. Any import of `OrbitClock` or `SolarSystem` remains.
2. A kind renders nothing, or renders a React component the theme no longer has.
3. The PR changes the Orbit block's other kinds or its settings. (That is another task.)

## Not known

- Whether the block's pattern markup in `marccent-patterns` is the same as the theme's `docs/PATTERNS.md`. Check it there before step 3; if they differ, stop and report to Hub.
- The block's visual check on the WordPress test site: Chrome checks it after the PR, on wp.localhost. Not in this task.

## Report to

Hub, in the PR body, with "Code reports in PR body" (AGENTS.md). Hub marks the task done after the merge.
