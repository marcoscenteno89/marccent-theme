# Releases: how a version reaches production

Read this with `docs/AGENTS.md`. It says where code is built, where it is released, and who does each step.

## The three rules

1. **master is the default branch.** Every merged change lands on `master` first. It is tested and it is the place the next version is built. **master is never production.** Nothing is installed or deployed from a branch.
2. **Production is a semver tag.** A release is a git tag: `v1.0.0`, or a release candidate while 1.0 is not released (`v1.0.0-rc.25` is the latest one today). Dependents install a tag, never a branch (see the "Versions" section of `README.md`).
3. **No long-lived production branch.** There is no `production` or `stable` branch. A tag is the record.

## Who does what

- **Code** prepares a release in a PR, when Marcos or Hub asks. The release PR does the steps in `README.md` "Versions", up to but not including the tag: set `version` in `package.json`, add the CHANGELOG entry. Code does not commit `dist/` (it is not in git; see "Build output" below). Code never tags.
- **Hub** merges the release PR under the merge gate (`docs/AGENTS.md`), runs the downstream check, then tells Marcos the merge commit. **Marcos cuts the tag** (decided 2026-12-01): `git tag v<version>` on that commit on `master`, then `git push origin v<version>`. Hub does not tag.
- **Marcos** decides when a release is needed, cuts the tag, and approves any rule change to this file.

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

- Before 1.0: release candidates (`v1.0.0-rc.N`). They are tags like any other.
- From 1.0: semver, as `README.md` "What a version promises" says. The CHANGELOG names each release and its issues.

## Checks before a tag

- The release PR is merged, CI is green on the merge commit on `master`.
- `npm test` and `npm run build` on that commit pass. `git ls-files dist` prints nothing.
- The tag name equals `v` plus the `version` in `package.json`.

## Open points (not settled here)

- `docs/PRODUCT-LINE.md` section 6 ("Release") says the 1.0.0 release is the last step before the freeze ends. It does not say which branch a release comes from. This file says: from `master`, by tag.
- The architecture plan (a claude.ai artifact, linked from the project) was not readable from this repo, so this file was not checked against it.
