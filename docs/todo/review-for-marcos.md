# For Marcos: questions from the outside review (Hub, 2026-12-01)

Each question gives the situation, the options, Hub's recommendation, and whether the answer is a rule or a one-off (PRODUCT-LINE.md section 9). Give to: Marcos, for each.

## 1. What makes `markup/reference.json` once React is gone, and what do the 32 JSX-only files become?

- **Situation.** `scripts/markup.mjs` renders each component with React's `renderToStaticMarkup`, and `npm test` runs it. 32 files under `components/` and `lib/` use JSX without importing React, so the grep in task 021 does not find them (the list is in `docs/VANILLA-MIGRATION.md`). Deleting the React files breaks `npm run markup` and `npm test`.
- **Options.** (a) Keep React only as a build-time renderer in `scripts/`. The shipped theme has no React at runtime. (b) Write the markup source as HTML templates, with a small generator. (c) Keep JSX and the React JSX runtime as a dependency. (c) contradicts #221 ("no exceptions").
- **Hub recommends (a) for 1.0.** It is the smallest change, `markup/reference.json` stays the same, and nothing shipped contains React. Revisit (b) after 1.0.
- **Rule or one-off.** A rule. It decides what "no React" means in PRODUCT-LINE.md section 4, rule 11.

## 2. OrbitClock (#270): decided to stay React for now

- **Decided (Marcos, 2026-12-01).** OrbitClock stays as it is until the end. He is building an Orbit that takes child components, including other Orbits. If that works, OrbitClock becomes a pattern, not a component.
- **Still open.** Task 021's done-when says nothing in `components/`, `core/`, `lib/` or `react/` imports React. OrbitClock cannot meet that while it stays React. Hub proposes a carve-out in task 021 (Option A, recommended: name OrbitClock and the `lib/` helpers only it uses). Option B: wait until OrbitClock is ported or dropped.
- **Who else is affected.** `marccent-blocks` imports OrbitClock in `src/shared/orbit.js` (task 003 in marccent-blocks keeps that path).
- **Rule or one-off.** A one-off for OrbitClock. The 021 done-when change is a task change, but Marcos must OK it on the PR.

## 3. The 1.0 exit criteria (proposal: `docs/proposals/1.0-exit-criteria.md`)

- **Situation.** PRODUCT-LINE.md 3.1 defines 1.0 as theme 1.0.0 plus the wp adapters on it, and the wp test site working with every component. It has no exit criteria for accessibility, performance, browser or PHP support, or test coverage.
- **Options.** Adopt the table as written. Adopt it with changes. Keep 3.1 as it is.
- **Hub recommends.** Adopt, with the owners changed where you want. This is in the proposal only and does not change PRODUCT-LINE.md. Adopting it later is a rule change, which needs your OK on that PR.
- **Rule or one-off.** A rule, if adopted.

## 4. Who cuts release tags: decided (Marcos, 2026-12-01)

- **Decided.** Marcos cuts the tags. `docs/RELEASES.md` and `docs/AGENTS.md` said Hub did; both are changed in this PR. Hub still merges release PRs and tells you the merge commit.
- **Check.** Confirm the two changed lines in this PR are what you want.

## 5. The Next site (`marccent`) and the other frozen sites

- **Situation.** The Next site is the `marccent` repo, which is frozen in `docs/projects.json`. It still uses `react/`, so task 021 breaks it. The frozen-project rule (WORKING.md rule 9, AGENTS.md rule 12) says no work on a frozen project unless you ask. So no task was written for it.
- **Options.** (a) You say "write it now", and Hub writes a blocked task. (b) Wait until you unfreeze it.
- **Hub recommends (b).** This line records the break now, so it is not lost.
- **Rule or one-off.** Your call on the freeze, which is a rule.

## 6. Scenery parallax in task 020

- **Situation.** PR #290 added the scenery parallax to task 020's scope. PR #300 (merged, `d83576f`) ported Countdown, Parallax, Atom and SolarSystem, which are the four components in 020's header. Scenery parallax is not in #300.
- **Options.** Keep it in 020 (open). Move it to 017 (scenery). Drop it.
- **Hub recommends** keeping it in 020 and closing it there. Issue #338.
- **Rule or one-off.** A one-off.

## 7. `marccent-patterns` and `marccent-kits` were not checked

- **Situation.** `docs/projects.json` lists both as active, and both use `components/`, `core/` and `styles/`. `npm run status` cannot see them here (not checked out), and they are outside the GitHub access Hub has. The outside review did not check them either.
- **Action.** Run `npm run status` and `npm run affected` on your machine, and check whether either imports a React-only theme file. Or give Hub access to those two repos.
- **Rule or one-off.** A one-off check, but it blocks task 021 if either imports React.

## 8. Corrections to the outside review (no decision needed)

- The review said Blocks' islands import `react/`. They import the npm `react` package in `src/runtime/index.js` and `src/runtime/islands/theme-button.js`, and they import theme component files from `components/` (list in `docs/tasks/marccent-blocks/003-react-islands-after-021.md`). Both points matter for 021.
- The review's item 2 said the five React components had no task. Their issues (#261 to #265) exist, with "Hub: add the task" in the body. Tasks 027 to 029 now write them.
