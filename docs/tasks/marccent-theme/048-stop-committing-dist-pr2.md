# Task 048: remove dist/ from git (task 031, part 2; Closes #503)
Status: open
Repo: marccent-theme
Issue: #503 (Stop committing dist/: build it in CI and on release). Part 1, the release workflow, is merged (PR #651).
Branch base: master
Give to: Code in marccent-theme

## Why

Marcos approved stopping the commit of `dist/` (2026-12-06, and again on 2026-12-08: "stop commit to dist"). `dist/` is built by CI and attached to each release tag by `.github/workflows/release.yml` (merged in PR #651). Keeping it in git causes merge conflicts on every PR. The release workflow already exists, so this part removes `dist/` from git.

Marcos also approved the AGENTS.md line change in this task (see step 6). Say so in the PR body: "Marcos approved stopping dist commits, 2026-12-06 and 2026-12-08."

## The change (exactly these files; nothing else)

1. `git checkout -b claude/048-stop-committing-dist` from `master`.
2. `git rm -r --cached dist` (remove the files from git; keep the working folder). Then `git ls-files dist` must print nothing.
3. `.gitignore`: add the line `dist/` at the end.
4. `.github/workflows/ci.yml`:
   - Line 1 (the comment) becomes: `# The markup reference matches the components. dist/ is built here, never committed (docs/RELEASES.md, "Build output").`
   - The steps after `npm ci` run in this order: `npm run build`, then `npm test`, then a step named "Upload dist/" that uses `actions/upload-artifact@v4` with `name: dist` and `path: dist/`.
   - Delete the step named "dist/ is up to date" (the `git diff --exit-code -- dist` step). It fails when dist is not committed.
5. `package.json`:
   - In `scripts`, add the line `"prepare": "npm run build",` after `"prepublishOnly": "npm run build",`. This makes git installs (`github:marcoscenteno89/marccent-theme#v<version>`) build `dist/`.
   - In `scripts.test`, put `npm run build && ` at the start of the command (so `npm test` builds `dist/` first, because the conformance check reads it).
6. `docs/AGENTS.md`: in the checks bullet under "Code", change the text "In marccent-theme: `npm test`, then `npm run build`, then confirm `dist/` has no changes it did not expect (CI fails if `dist/` is out of date)." to "In marccent-theme: `npm test` (it builds `dist/` first). Do not commit `dist/`: it is not in git, and CI builds it (`docs/RELEASES.md`, "Build output")." This is the one rule line Marcos approved.
7. `README.md`, the "To release" paragraph: replace "set the version in `package.json`, add it to `CHANGELOG.md`, `npm run build`, commit (dist/ included), tag `v<version>` and push the tag." with "set the version in `package.json`, add it to `CHANGELOG.md`, merge to `master`, tag `v<version>` and push the tag. The release workflow builds `dist/` and attaches it to the tag's GitHub release (`docs/RELEASES.md`, "Build output")." Keep the sentence after it ("Then move the adapters to it...").
8. `docs/RELEASES.md`:
   - "Who does what", the Code bullet: remove `npm run build` and "commit `dist/`". It now says: set `version` in `package.json`, add the CHANGELOG entry. Code does not commit `dist/` (it is not in git; see "Build output" below). Code never tags.
   - Add a section "## Build output (`dist/`) is not committed" before "## What a dependent does", with these bullets: `dist/` is not in git on any branch and `.gitignore` lists it; CI builds it on every push and pull request and keeps it as the `dist` artifact; the release workflow builds it on each `v*` tag and attaches `marccent-theme-<version>-dist.tar.gz` to the release; git installs get `dist/` from the `prepare` script; tags made before this rule (`v1.0.0-rc.27` and earlier) carry `dist/` in git; open point: django-marccent reads `dist/` from git at its pinned tag, so a tag made after this change cannot serve it (issue #503 has the options).
   - "Checks before a tag": change "`npm test` and `npm run build` on that commit, and `git diff --exit-code -- dist` shows nothing." to "`npm test` and `npm run build` on that commit pass. `git ls-files dist` prints nothing."

## Checks

- `npm ci`, then `npm test`. Exit 0. Paste the last 30 lines in the PR body.
- `npm run build`, then `ls dist/marccent.js` (the file exists after the build).
- `git ls-files dist` prints nothing.
- In the PR body, list each consumer check: marccent-blocks (pins by tag `#v<version>`, its install runs `prepare`), django-marccent (reads `dist/` from git at its pinned tag: NOT fixed by this PR; see issue #503), marccent-wp, marccent-content, marccent-patterns, marccent-kits. Write "not checked here" for any you did not check.

## Done when

- The PR is open and says `Closes #503`, with the Marcos approval line.
- CI is green on the head. Hub merges it under the merge gate.
- Once the PR exists, Hub closes PR #621 as superseded by it, with a comment that links the new PR.

## Do not change

- `dist/` (it is removed from git, do not re-add it).
- `.github/workflows/release.yml` (merged in #651, already correct).
- Anything in `components/`, `core/`, `styles/`, `markup/`.

## Flush list: everything that still commits, builds, checks or tells an agent to commit `dist/` (audit on master, 2026-12-08)

Each line is `file:line` on master, what it says, and what must change. Steps 1 to 8 above fix the first group.

### Fixed by this PR (steps 1 to 8)

| Where | What it says now | Fix |
|---|---|---|
| `.github/workflows/ci.yml:18-20` | step "dist/ is up to date" fails when `dist/` differs | delete the step (step 4) |
| `README.md:32` | release: "commit (dist/ included)" | step 7 |
| `docs/AGENTS.md:79` | "confirm `dist/` has no changes it did not expect" | step 6 |
| `docs/RELEASES.md:13` | Code commits `dist/` in the release PR | step 8 |
| `docs/RELEASES.md:41` | `git diff --exit-code -- dist` before a tag | step 8 |
| `package.json` scripts.test | `npm test` does not build first | step 5 |

### Also to fix in this PR (add these lines)

| Where | What it says now | Fix |
|---|---|---|
| `docs/PARALLEL.md:30` | "runs `npm run build` and `npm run markup`, and commits the output" | "runs `npm run markup`; `dist/` is not committed (CI builds it)" |
| `docs/handoffs/code.md:16-23` | conflict in `dist/`: rebuild, then commit the rebuilt `dist/` | "`dist/` is not in git. If a merge touches it, delete it from the merge (`git rm -r --cached dist`); never commit it" |
| `docs/handoffs/code.md:119-123` | "commit the built `dist/` when your change touches the source" | "Do not commit `dist/`. CI builds it" |
| `docs/handoffs/code.md:170` | the release PR runs `npm run build` and commits `dist/` | "the release PR does not commit `dist/` (RELEASES.md)" |
| `docs/handoffs/hub.md:46` | `git diff --exit-code -- dist` must print nothing | remove the line |
| `docs/handoffs/hub.md:103` | "CI fails if `dist/` changed" | "CI builds `dist/` and keeps it as an artifact" |

### Historical (done tasks): leave as they are

Tasks with `Status: done` that say to commit `dist/` (for example `001`, `002`, `004`, `005`, `010`, `012`, `chrome/006`) record what was done then. Do not edit them.

### Open tasks that still say to commit or rebuild-and-commit `dist/` (Hub edits these in a docs PR after this PR merges)

| File:line | Says | Change to |
|---|---|---|
| `007-cms-outputs-wording.md:43` (open) | run build, commit the `dist` change | do not commit `dist/` |
| `008-code-side-terms.md:59-60` (blocked) | commit the rebuilt `dist/` | do not commit `dist/` |
| `009-css-duplication-tests.md:123` (in progress) | "No file in `dist/` should change" | drop the `git diff` step |
| `016-vanilla-disclosure.md:47` (open) | "commit the regenerated files", including `dist/` | commit `markup/reference.json` only |
| `026-vanilla-slider-pager.md:88-89` (open) | run build and commit the regenerated files | drop `dist/` from the commit |
| `027-vanilla-data-table.md:46, 54` (open) | `git diff --stat dist/`; "`dist/marccent.js` contains data-table" | keep the build check, drop the diff |
| `028-vanilla-tag-input.md:33, 41` (open) | same | same |
| `029-vanilla-layout.md:34` (open) | `git diff --stat dist/` | drop the diff |
| `038` to `042` merge-master files (lines 17 or 18) | "dist/: take either side, then run `npm run build`" | "delete `dist/` from the merge (`git rm -r --cached dist`)" |
| `044-vanilla-compare-data-table-tag-input.md:27` (blocked) | "regenerated only by `npm run markup` and `npm run build`" | "`dist/` is not committed" |

### Open PRs that change files under `dist/`

Once this PR merges, `dist/` is gone from master, so each open branch that still changes `dist/` will conflict. The owner of each PR fixes it in its own branch: merge master, delete `dist/` from the merge (`git rm -r --cached dist`), commit. Never hand-edit `dist/`.

- #621 (`agentq/issue-503`): 166 `dist/` files. It is superseded by this PR. Marcos decides whether to close it.
- #641, #633, #631, #628, #620, #619, #618, #617, #603, #584, #581, #564, #562, #559, #555, #551, #543, #538, #528, #521, #517, #506, #500, #499, #482, #462, #440, #408, #321: 1 to 2 files each.
- #303 (`vanilla-visuals-019-setups`, based on #301): 14 files.

### Consumers that still read `dist/` from git (open question, issue #503)

- `docs/PRODUCT-LINE.md:113`: django-marccent keeps a committed copy of the theme's `dist/`.
- `docs/adapters/html.md:194, 210` (merged in #648): section 3.6 and C2 say it is still Marcos's decision.
- The jsDelivr line in `README.md` reads `dist/` from git at a tag. Tags after this change have no `dist/` in git. Blocked on the decision in #503.

Do not change these in this PR. Marcos decides.
