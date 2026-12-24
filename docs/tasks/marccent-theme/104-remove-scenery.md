# Task 104: remove Scenery and scenery-paths; list their scenes for the scene patterns
Status: done (Scenery and scenery-paths removed by PR #920, commit 44cf113, merged; this file was stale. Its blocker #819 is no longer needed for the removal.)
Repo: marccent-theme
Issue: #822
Branch base: master
Blocked by: #819 (task 101, the scene)
Order: merge after #810 (task 035). #810 is merged (2026-12-13), so its `scenery` case is on master in `markup/cases.json`; this task removes it in step 3. Do not merge this task before #810's case is removed here (issue #846).
Needs Marcos: none
Give to: Code in marccent-theme

## Goal
Remove the Scenery component and scenery-paths, after writing each scene they draw into `docs/specs/scene.md` section 14 so task 105 can rebuild them.

## Steps
1. Wait for task 101 (#819) to merge. This task is `blocked` until then.
2. Read `components/visuals/scenery-paths.js` and `components/visuals/scenery.js`. For each scene in `scenery-paths.js`, write its name, its paths and its layers into `docs/specs/scene.md` section 14, as a list. Put that doc change in this PR.
3. Remove: `components/visuals/scenery.js`, `components/visuals/scenery-paths.js`, `components/visuals/scenery-paths.gen.mjs`, `styles/components/scenery.css`, `tests/e2e/scenery.spec.mjs`, their cases in `markup/cases.json` (the `scenery` key, added by #810), their settings in `markup/settings.json`, their entries in `markup/reference.json` and `markup/coverage-gaps.json`. Also any import of them. Also in `scripts/`: the `scenery` special case in `scripts/cases.mjs` (the `boxStyle` line that sets `padding-bottom:0` for `scenery`, about lines 37 to 39) and the `scenery-layer` entry in `scripts/conformance.mjs` (about line 246). Remove only those lines, not the rest of each file.
4. Run `git grep -n -i "scenery"` in `components/`, `styles/`, `markup/`, `scripts/` and `tests/`. It must print nothing, except the section 14 list in the spec.
5. Run `npm test` and `npm run conformance`; record both outputs. Do not commit `dist/`.
6. Commit on `claude/104-remove-scenery`, push, open the PR with `Closes #822` and `Closes #637` and `Closes #640` in the body (#640 is a duplicate of #637). Stop at the PR.

## Pass when
`npm test` and `npm run conformance` exit 0; the grep in step 4 prints nothing outside the spec; the cases page has no 404 and no console error at 375, 768 and 1280 px.

## Fail when
Any file outside the list is removed. Section 14 is missing a scene that `scenery-paths.js` draws.

## Report to
Marcos, in the PR body: the scene list (count and names), the grep output, the test output.

## Added 2026-12-13: full file list (Scenery)

Every file that names Scenery or scenery-paths on master, found by `git grep -l -i "scenery\|solar\|orbitclock\|orbit-clock"`. Each one is removed or changed in this task, or named as kept in the PR body:

- components/visuals/scenery.js (delete)
- components/visuals/scenery-paths.js (delete)
- components/visuals/scenery-paths.gen.mjs (delete)
- core/parallax.js (remove the Scenery reference)
- markup/settings.json (remove the `"Scenery"` key)
- markup/cases.json (remove the scenery case list)
- markup/reference.json (regenerate with `npm run markup`)
- markup/coverage-gaps.json (remove scenery entries)
- scripts/markup.mjs (remove the import and the renderer)
- scripts/conformance.mjs (remove the Scenery check if it names it)
- scripts/cases.mjs (remove Scenery if it names it)
- tests/e2e/scenery.spec.mjs (delete)
- tests/e2e/solar-system.spec.mjs: a pattern test, not Scenery. Open question for Marcos (task 134 has the same line). Default: keep, named in the PR body.
- tests/e2e/orbit.spec.mjs: check for Scenery; keep the Orbit test.

After the removal, scan again. The only allowed hits are the scene list in docs/specs/scene.md and this task.
