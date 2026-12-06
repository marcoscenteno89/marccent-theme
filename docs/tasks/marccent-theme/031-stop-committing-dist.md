# Task 031: stop committing dist/ (build it in CI and on release)
Status: blocked
Repo: marccent-theme
Issue: #503
Branch base: master
Give to: Code in marccent-theme
Notes: blocked until the tag v1.0.0-rc.27 exists. dist/ must stay committed for the rc.27 release PR (Marcos, 2026-12-06: cut rc.27 first, then run this task).

## Goal

`dist/` (the built bundle) is no longer committed to git. It is built by CI and on each release. This is a rule change: Marcos approved it on 2026-12-06 ("Aproved all", card answer (g)).

## Before you change anything: check the consumers

`dist/` is read by downstream repos (the WordPress adapters and sites pin a theme tag). Removing `dist/` from a tagged commit can break them. Before step 1, find every place that reads `dist/` (`grep -rn "dist/" docs/ ` in marccent-theme, and in marccent-blocks, marccent-content and marccent-wp). Write the list in the PR body. If any consumer needs `dist/` at a tag, stop and report it: do not remove `dist/` until the consumer is changed in the same round (one tag, one PR per repo).

## Exact steps

1. `git rm -r --cached dist` and add `dist/` to `.gitignore`. Do not delete the local build.
2. CI: the job that runs on pull requests and on master runs `npm run build` and keeps the built `dist/` as a build artifact. It does not commit it.
3. Release: the release steps in `docs/RELEASES.md` build `dist/` and attach it to the GitHub release for the tag. Code writes that step; Hub cuts the tag.
4. Update `docs/RELEASES.md` (the "Code prepares a release" step no longer commits `dist/`) and `AGENTS.md` (the rule that says `dist/` is committed). Those two edits are the rule change Marcos approved.
5. Run `npm test` (conformance included). Paste the last lines of the output in the PR body.

## Done when

- `git ls-files dist` prints nothing on the PR head.
- A downstream consumer list is in the PR body, with the check result for each.
- `docs/RELEASES.md` and `AGENTS.md` say the new rule.
- The PR says `Refs #503`. Code stops at the PR; Hub merges.
