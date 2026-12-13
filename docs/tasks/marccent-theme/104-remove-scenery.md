# Task 104: remove Scenery and scenery-paths; list their scenes for the scene patterns
Status: blocked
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
