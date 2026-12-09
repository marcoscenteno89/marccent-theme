# Task 049: release PR for 1.0.0-rc.28 (no dist/ commit)
Status: open
Repo: marccent-theme
Issue: #503 (the release workflow attaches the dist asset; this PR is the first release to use it)
Branch base: master (after task 048 is merged)
Give to: Code in marccent-theme

## Why

`v1.0.0-rc.27` (`237f335`) has no `release.yml` and no release asset, so it cannot give the dist asset. A new tag, `v1.0.0-rc.28`, on a commit that has `release.yml` (merged in #651) and no committed `dist/` (task 048) does give it. Tags are never moved or rewritten.

## Steps

1. Wait until task 048's PR is merged to `master`. Then `git fetch origin && git checkout -b claude/049-release-rc28 origin/master`.
2. `package.json`: change `"version": "1.0.0-rc.27"` to `"version": "1.0.0-rc.28"`. Change nothing else in it.
3. `CHANGELOG.md`: add a new section at the top, `## 1.0.0-rc.28`, with a bullet for each merged PR since rc.27 (list them with `git log --oneline 237f335..origin/master`, one bullet per PR, PR number first). Do not add a bullet for a PR that is only docs or only tasks.
4. Do NOT run `npm run build` for a commit, and do NOT `git add dist`. `dist/` is not in git.
5. Run `npm ci` and `npm test`. Exit 0. Paste the last 30 lines in the PR body.
6. Commit only `package.json` and `CHANGELOG.md`. Push `claude/049-release-rc28`. Open the PR titled `Release 1.0.0-rc.28` with the body: "Release PR. Hub merges it, then Marcos cuts the tag `v1.0.0-rc.28` on the merge commit (docs/RELEASES.md). No dist/ commit (docs/RELEASES.md, Build output)."

## Done when

- The PR is open and CI is green on its head.
- Hub merges it and tells Marcos the merge commit.

## After the merge (Marcos, not Code)

`git fetch origin && git tag v1.0.0-rc.28 <merge-commit-sha> && git push origin v1.0.0-rc.28`. Then `release.yml` builds `dist/` and attaches `marccent-theme-1.0.0-rc.28-dist.tar.gz`.

## Do not change

- `dist/`, `.github/`, `README.md`, `docs/`, or anything else. Only `package.json` and `CHANGELOG.md`.
