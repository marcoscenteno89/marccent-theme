# Task 138: port Orbit and OrbitItem to plain JS and delete effects.js (task 127 part 2)
Status: done. Closed by #955 (issue closed); components/visuals/effects.js is gone from master.
Repo: marccent-theme
Issue: #221 (parent) and the task 127 issue; Orbit content slot is #820 (task 102, PR #835)
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 127 part 1 merged (PR #943, Countdown and Parallax moved to plain JS; effects.js then holds Orbit, OrbitItem and the OrbitPlayer class only). Marcos released Orbit from his hold on 2026-12-14, so this task is queue-ready once #943 is on master.
Needs Marcos: none (released 2026-12-14, decision card "Decision card on Orbit": remove React, and removing React goes before 1.0)

## Why

Rule (AGENTS.md "Removing React goes before 1.0", 2026-12-14): no release carries React. `components/visuals/effects.js` is the last React file that holds Orbit. Its port must be on master before 1.0.

## Removal process (AGENTS.md) applies

Before deleting `components/visuals/effects.js`, list every use. Run `git grep -n -i "effects\|OrbitItem\|Orbit\b"` over the repo (code, markup, styles, scripts, tests, docs, tasks, todo) and over open issues and PRs (`gh api` search). Paste the list into the PR body. Anything not on the list is not removed.

## Steps

1. Branch `claude/138-orbit-plain-js` from master (after #943 is merged).
2. Read `components/visuals/effects.js` (Orbit, OrbitItem and the `OrbitPlayer` class). The motion is already the plain-JS class `OrbitPlayer` (per #943's header). Write `core/orbit.js` changes only if the current core twin lacks a behaviour the React file has (compare the two, show the difference in the PR body). Do not change the markup.
3. Keep the rendered markup the same: `markup/reference.json` keys `orbit` and `orbitItem` must match after `npm run markup`. Do not hand-edit `markup/reference.json`.
4. Make the content slot (#820, task 102 / PR #835) work with the plain-JS Orbit, as the spec says.
5. Delete `components/visuals/effects.js` (whole file) after the uses from the list are updated. The PR body lists every removed file and every edited import.
6. After the delete, run the orphan scan: `git grep -n "effects"` for imports of `components/visuals/effects`, and `git grep -n -i "react"` in `components/` and `lib/` for any file that still imports React. Paste both outputs. Close or scope any ticket that now points at nothing, with a comment naming the removal.
7. Run `npm run markup`, `npm run build`, `npm test`, `npm run conformance`. Paste the last line of each.
8. Playwright at 375, 768 and 1280 px for the orbit cases (no login needed): light and dark, screenshots, axe serious and critical. Record the result in the PR body.
9. Open the PR with `Closes #221` only if task 021's React list is then empty; otherwise `Refs #221`. Do not merge; Hub merges under the gate.

## Done when

- `components/visuals/effects.js` is deleted, and the orphan scan is clean.
- `npm test`, `npm run conformance` and `npm run build` pass, with the output in the PR body.
- The Orbit cases pass the Playwright check at 375, 768 and 1280 px.
