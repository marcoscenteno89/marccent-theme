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

## Open points (not settled here)

- `docs/PRODUCT-LINE.md` section 6 ("Release") says the 1.0.0 release is the last step before the freeze ends. It does not say which branch a release comes from. This file says: from `master`, by tag.
- The architecture plan (a claude.ai artifact, linked from the project) was not readable from this repo, so this file was not checked against it.
