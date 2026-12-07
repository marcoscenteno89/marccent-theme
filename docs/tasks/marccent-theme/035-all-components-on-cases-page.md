# Task 035: Every public component is on the cases page (canvas, graph, scenery-paths)
Status: open
Repo: marccent-theme
Issue: #565
Branch base: master
Give to: Code in marccent-theme

## Goal

Marcos wants every public component on the cases page (`npm run cases`, http://localhost:4321/). Today 18 public components have no case and no test, and they are listed in `markup/coverage-gaps.json` so `npm test` passes. This task closes the three gaps that are plain visuals with no React in them: `canvas`, `graph` and `scenery-paths`. It also adds a second check so the cases page itself is covered by `npm test`. The other 15 gaps are listed in the "Other gaps" table below with the task that owns each one. Do not touch them here.

## Files

- `markup/cases.json` (add cases for the three components)
- `markup/reference.json` (generated: `npm run markup`, never edited by hand)
- `scripts/markup.mjs` (add the three components to the entry module, so `npm run markup` renders them)
- `tests/e2e/canvas.spec.mjs`, `tests/e2e/graph.spec.mjs`, `tests/e2e/scenery-paths.spec.mjs` (new)
- `markup/coverage-gaps.json` (remove the three entries)
- `scripts/public-coverage.mjs` (the cases-page check, step 6)

Do not change: `components/` (not one line), `styles/`, `dist/`, any other test, any other case.

## Exact steps

1. Baseline. Run `node scripts/public-coverage.mjs` and keep the last line of its output for the PR body. Expected: `ok   public components: ...`, with 18 allowlisted gaps.
2. Read each component file: `components/visuals/canvas.js`, `components/visuals/graph.js`, `components/visuals/scenery-paths.js`. For each, note the exported name(s) and the props it takes. Those are the inputs for the case.
3. Look at an existing visual case for the pattern: `markup/cases.json` key `scenery` and `markup/reference.json` key `scenery`. Copy that shape. A case is `{ "case": "<short name>", "fields": { ... }, "html": "..." }` as the file already has it. Leave `html` empty for now; `npm run markup` writes it.
4. In `scripts/markup.mjs`, add an import line for each component in the entry module, next to the existing imports, using the same path style (for example `import { Scenery } from './components/visuals/scenery';`). Then add each component to the render map the same way `scenery` is added. Run `npm run markup`. Paste the last 3 lines of its output.
5. Add a Playwright spec for each new component, copying `tests/e2e/scenery.spec.mjs` as the model. Each spec does the three tier-1 checks from `docs/TESTING.md` section 0 for every case of that component: loads, no console errors, no horizontal scroll at 375, and no serious or critical axe violation. Name the source in each test title, as `docs/TESTING.md` section 3a says.
6. Extend `scripts/public-coverage.mjs`: after the existing loop, read `markup/reference.json` and fail (add a line to `problems`, same format as the others) when any public component's key is missing from `markup/reference.json` or has zero cases there. The message is `<name>: not on the cases page (markup/reference.json)`. Only components that are not allowlisted are checked this way. Keep the output format the same.
7. Remove the three entries `canvas`, `graph` and `scenery-paths` from `markup/coverage-gaps.json`. Leave the other fifteen. The `_about` text does not change.
8. Run `npm run cases -- --no-adapters` and stop it after it prints the address (Ctrl+C). Confirm that `node_modules/.cache/cases.html` contains `<section id="canvas"`, `<section id="graph"` and `<section id="scenery-paths"`. Paste the three `grep -c` results in the PR body.
9. Run `npm test`. Expect exit 0. Paste the last 3 lines.
10. Run `npx playwright test tests/e2e/canvas.spec.mjs tests/e2e/graph.spec.mjs tests/e2e/scenery-paths.spec.mjs --trace off`. Paste the summary line.
11. Restore `dist/` if it changed: `git checkout -- dist`. Do not commit `dist/` (task 031).
12. Commit on this branch, push with `git push -u origin <branch>`, open the PR with `Closes #565`.

## Checks

- `node scripts/public-coverage.mjs` now reports 15 allowlisted gaps, and the three names are gone from `markup/coverage-gaps.json`.
- The second check in step 6 is in the file and passes on the current tree.
- `npm test` exits 0. Paste the last 3 lines.
- The three Playwright specs pass. Paste the summary line.
- A Chrome check is needed for the cases page: Hub gives it to Chrome after merge of the PR head commit. Chrome does not run in this task.

## Done when

- `markup/cases.json` has a case for each of `canvas`, `graph`, `scenery-paths`, and `markup/reference.json` has the same keys (`npm run markup` ran, `--check` passes).
- `tests/e2e/canvas.spec.mjs`, `tests/e2e/graph.spec.mjs`, `tests/e2e/scenery-paths.spec.mjs` exist and pass.
- `markup/coverage-gaps.json` has 15 entries.
- `scripts/public-coverage.mjs` has the cases-page check from step 6.
- The PR changes only the files listed under Files. The PR body lists the checks with their output.

## Other gaps (not in this task; do not change them here)

Each row is a gap that is still open after this task. Hub tracks them. Code does not start them.

| Component | Issue | Owner task | Why it waits |
|---|---|---|---|
| animations | #218 | task 019 (#314) | React import; visuals in the vanilla queue |
| canvas-scanner | #211 | task 019 (#314) | React import |
| effects | #220 | task 020 (#315) | Orbit, Countdown and Parallax already have cases; the file itself is the gap |
| toast | #199 | task 015 (#311) | React import |
| layout | #201 | task 029 | React import |
| slider-pager | #204 | task 026 (#319) | React import; #364 says its cases do not wire |
| toggles | #217 | Marcos decides | React import; no task names it yet |
| palette-swatches | #216 | task 018 (#313) | React import; theme editor family |
| editor | #213 | task 018 (#313) | Theme editor family |
| mini-editor | #214 | task 018 (#313) | Theme editor family |
| palette-cards | #215 | task 018 (#313) | Theme editor family |
| core | #211 | Marcos decides | Not a UI component (`components/theme/core.js`); may be internal |
| designs | #212 | Marcos decides | Not a UI component (`components/theme/designs.js`); may be internal |
| hoc | #211 | Marcos decides | React higher-order helper; may be internal |
| pause-offscreen | #211 | Marcos decides | React helper; may be internal |

## Notes

- Why only three now: the cases page renders React components through `scripts/markup.mjs`, and task 021 deletes React. A case for a React-only file written now is thrown away by 021 unless the file has been ported. The three in this task have no React import.
- Task 019 (#314) also covers the canvas and visuals family. If 019 is in progress on a branch when you start, start from that branch and say so in the PR body. Rebase after it merges.
- If any file named above has changed shape since this task was written (for example it now imports React), stop and say so in the PR body. Do not guess.
- Give to: Code in marccent-theme. Report the PR link in your reply.
