# Releases: how a version reaches production

Read this with `docs/AGENTS.md`. It says where code is built, where it is released, and who does each step.

## The three rules

1. **master is the default branch.** Every merged change lands on `master` first. It is tested and it is the place the next version is built. **master is never production.** Nothing is installed or deployed from a branch.
2. **Production is a semver tag.** A release is a git tag: `v1.0.0`, or a release candidate while 1.0 is not released (`v1.0.0-rc.27` is the latest tag today; `v1.0.0-rc.28` is task 049). Dependents install a tag, never a branch (see the "Versions" section of `README.md`).
3. **No long-lived production branch.** There is no `production` or `stable` branch. A tag is the record.

## Who does what

- **Code** prepares a release in a PR, when Marcos or Hub asks. The release PR does the steps in `README.md` "Versions", up to but not including the tag: set `version` in `package.json` and add the CHANGELOG entry. Code does not commit `dist/` once task 048 has merged: the release workflow builds it on the tag (see "Release assets" below). Until then the release PR also runs `npm run build` and commits `dist/`. Code never tags.
- **Hub** merges the release PR under the merge gate (`docs/AGENTS.md`), runs the downstream check, then tells Marcos the merge commit. **Marcos cuts the tag** (decided 2026-12-01): `git tag v<version>` on that commit on `master`, then `git push origin v<version>`. Hub does not tag.
- **Marcos** decides when a release is needed, cuts the tag, and approves any rule change to this file.

## Release assets

- `.github/workflows/release.yml` (added by PR #651, task 031 part 1) runs on every tag `v*`. It runs `npm ci` and `npm run build`, checks that the tag equals `v` + the `version` in `package.json`, packs `dist/` into `marccent-theme-<version>-dist.tar.gz`, and attaches it to the GitHub release for the tag.
- `v1.0.0-rc.27` was tagged before this workflow existed, so it has no asset unless the workflow was run for it by hand (not confirmed in the repo). `v1.0.0-rc.28` (task 049) is the first release that uses the workflow.
- Dependents that need `dist/` download the asset from the release, not from git.

## Build output (`dist/`) is not committed

- `dist/` is not in git on any branch, and `.gitignore` lists it.
- CI builds it on every push and pull request and keeps it as the `dist` artifact.
- The release workflow builds it on each `v*` tag and attaches `marccent-theme-<version>-dist.tar.gz` to the release.
- Git installs get `dist/` from the `prepare` script in `package.json`.
- Tags made before this rule (`v1.0.0-rc.27` and earlier) carry `dist/` in git.
- Open point: django-marccent reads `dist/` from git at its pinned tag, so a tag made after this change cannot serve it. Issue #503 has the options.

## What a dependent does

- Dependents pin by tag. `marccent-blocks` already does (`package.json`, `#v<version>`). `marccent-patterns` and `marccent-kits` pin by commit today; they move to a tag pin. Each move is a task in `docs/tasks/<repo>/`, with `Give to: Code in <repo>`. The task says: pin to the latest tag that exists when Code starts, rebuild, run the repo's checks.
- After a tag is cut, Hub runs the downstream check (`npm run affected`, `npm run status`) and writes one task per active dependent that needs the new tag.

## Hotfix: a fix for a released version while master has moved on

Use this only when a released tag needs a fix and `master` already has changes that would ship with the fix.

1. Hub creates the branch `release/<major>.x` from the tag (for example `release/1.x` from `v1.0.0`). Hub does this; it is a branch, not a change to code.
2. Code opens the fix PR **against `release/<major>.x`**, with one goal, and the checks the repo names.
3. Hub merges it under the merge gate, then cuts the next patch tag on the release branch (`v1.0.1`).
4. The same fix is then opened as a PR against `master`, so it is not lost. Code does that PR; Hub merges it.

`release/<major>.x` is deleted only when its major is no longer supported. That decision is Marcos's.

## Version rules

- Before 1.0: release candidates (`v1.0.0-rc.N`). They are tags like any other. The feature freeze holds until the 1.0.0 tag (PRODUCT-LINE.md section 3).
- `v1.0.0` is the unfreeze: the start of a released product (Marcos, 2026-12-09). At that tag the freeze ends and new work resumes under the rules for a released product.
- From 1.0: semver, as `README.md` "What a version promises" says. The CHANGELOG names each release and its issues.

## Checks before a tag

- The release PR is merged, CI is green on the merge commit on `master`.
- `npm test` and `npm run build` on that commit. Until task 048 has merged, `git diff --exit-code -- dist` must also show nothing; after it, `dist/` is not in git and that check no longer applies.
- The tag name equals `v` plus the `version` in `package.json`.

## Promotion and rollback (PROPOSAL, 2026-12-11)

Status: proposal by Hub, for Marcos. It is a rule, so it takes effect only when Marcos OKs this PR (AGENTS.md, merge gate item 6). It meets exit criterion 12 in `docs/proposals/1.0-exit-criteria.md` once merged.

### Promotion: from a merged change to a tag

Do the steps in order. If a step fails, stop there and report which step.

1. **Code** opens the release PR: `version` in `package.json` and the CHANGELOG entry. Code does not tag.
2. **Hub** checks CI on the release PR's head: the `check` and `e2e` jobs in `.github/workflows/ci.yml` are green. Hub merges under the merge gate in `AGENTS.md`.
3. **Hub** checks CI on the merge commit on `master`. Hub gives Marcos the full merge commit SHA.
4. **Hub** runs `npm run affected` and `npm run status` in marccent-theme, and writes one task per active dependent that must move (see "What a dependent does" above).
5. **Marcos** cuts the tag on that merge commit:
   - `git tag v<version> <merge-sha>`
   - `git push origin v<version>`
   - Example for a candidate: `git tag v1.0.0-rc.29 <merge-sha>`. The tag must be `v` plus the `version` in `package.json`. `.github/workflows/release.yml` fails when they differ.
6. **CI** (`release.yml`, on the tag) runs `npm ci` and `npm run build`, packs `dist/`, and attaches `marccent-theme-<version>-dist.tar.gz` to the GitHub release for the tag.
7. **Hub** checks the asset is there: `gh release view v<version> --json assets --jq '.assets[].name'` must print `marccent-theme-<version>-dist.tar.gz`. If it does not, Hub gives Marcos the failing run. No dependent moves until the asset exists.
8. **Each active dependent** moves by a task. The task changes its pin to `#v<version>`, rebuilds, and runs its checks. Dependents move in the order `npm run affected` gives.

`v1.0.0` is step 5 with `<version>` set to `1.0.0`. It ends the feature freeze (see "Version rules" above).

Gap: `release.yml` builds but does not run `npm test`. Until that changes (decision D1 below), the test gate is steps 2 and 3 only.

### Rollback

Two rules hold in every case:

- **A published tag is never moved or deleted** to fix a release. Consumers pin by tag, so a moved tag changes what they install with no change to their pin. Never run `git tag -f` on a published tag.
- **A version number is never reused.** A fix ships under a new version.

**Consumer rollback** (a dependent has pinned a bad tag):

1. Hub writes a task, `Give to: Code in <repo>`: change the pin from `#v<bad>` back to `#v<previous>` in its `package.json`, reinstall, rebuild, run its checks.
2. Before writing the task, Hub checks the previous tag still has its release asset (step 7 above, with `<previous>`).
3. Hub reports the result to Marcos.

**Theme rollback** (the bad release is on `master`):

1. Code opens a revert PR for the release commit, on `master`. Code does not tag.
2. Hub merges the revert under the merge gate.
3. Marcos cuts the next tag with a new version (for example `v1.0.0-rc.30` after a bad `rc.29`), by promotion step 5.
4. Consumers that pinned the bad tag follow "Consumer rollback" above, to the new tag or to the previous one.

### Decisions for Marcos (not yet made)

- **D1. Does the release run the tests before it packs `dist/`?**
  - A. No change: Hub checks CI by hand before Marcos tags (today).
  - B. `release.yml` runs `npm test` before packing, so a red build cannot ship. This is a Code task in marccent-theme. **Recommended:** the only gate that cannot be skipped by a person is one that runs in the workflow.
- **D2. A bad tag is already published, and no dependent has pinned it yet.**
  - A. Leave the tag. Ship the fix under a new version (the Theme rollback steps). **Recommended:** nothing moves, and the history stays true.
  - B. Delete the tag and its GitHub release, if no dependent has pinned it.
- **D3. Who starts a rollback?**
  - A. Marcos OKs each rollback before Hub writes any task. **Recommended:** Marcos cuts every tag, so he should see every rollback too.
  - B. Hub may write the consumer rollback tasks alone, when the bad tag is a release Hub merged.

## Open points (not settled here)

- `docs/PRODUCT-LINE.md` section 6 ("Release") says the 1.0.0 release is the last step before the freeze ends. It does not say which branch a release comes from. This file says: from `master`, by tag.
- The architecture plan (a claude.ai artifact, linked from the project) was not readable from this repo, so this file was not checked against it.
