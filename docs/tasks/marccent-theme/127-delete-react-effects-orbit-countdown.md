# Task 127: delete effects.js (Countdown, Parallax, Orbit, OrbitItem, GooDigit)
Status: open
Status note (2026-12-18, checked on master 5a4deec): components/visuals/effects.js is already gone from master (GitHub returns 404), so step 4 is done. PR #937 (closes #889) deletes that already-removed file, so it is stale; Marcos decides its card. The only open part of this task is Orbit, which Marcos holds.
Repo: marccent-theme
Issue: #221 (split from task 021 on 2026-12-13); Orbit content slot is #820 (task 102)
Blocked by: task 125 merged (clock.js imports effects.js); task 104 merged (scenery.js imports effects.js and is removed there, #822); task 073 (#759) merged. Orbit: Marcos claimed Orbit (VANILLA-MIGRATION.md) and the content slot is in PR #835, so Orbit is not deleted until Marcos releases it.
Needs Marcos: Orbit is Marcos's own build (he works on it with Code himself). Do not queue the Orbit part. Marcos decides when it is deleted.
Branch base: master
Give to: Code in marccent-theme (Countdown and Parallax now; Orbit when released)

## Goal

Delete the React file components/visuals/effects.js after the vanilla setups for Countdown and Parallax (core/countdown.js, core/parallax.js) and Orbit (core/orbit.js) are on master. OrbitClock is not in this file (a pattern since PR #349).

## Steps

1. Check blockers above are merged.
2. Grep for `visuals/effects` and `from './effects'`. Allowed hits: clock.js and scenery.js, both deleted before this task.
3. If Orbit is not released: move the Orbit and OrbitItem exports out of the file into nothing (do not delete their markup). Stop and ask Marcos before removing them.
4. `git rm components/visuals/effects.js` only when every export is covered by core/.
5. Run `npm run build` and `npm test`. Paste the output tail in the PR body.
