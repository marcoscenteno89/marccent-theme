# Task 050: merge master into PR #645 (task 037, theme editor cases) and rerun its checks
Status: open
Repo: marccent-theme
Issue: #586
Branch: agentq/issue-586 (PR #645). Do NOT open a new PR. Work on this branch only.
Worktree: the one for PR #645 (one agent per PR).
Give to: Code in marccent-theme

## Goal

PR #645 is 17 commits behind master and diverged (2 commits of its own). Bring master into its branch, resolve any conflicts, rerun the checks, and report the new head. A new head voids the Chrome result on the old head (993298c), so Chrome rechecks on the new head.

## Steps

1. In the worktree for #645: `git fetch origin master && git merge --no-edit origin/master`. Do not rebase, amend or force-push.
2. If there are conflicts, resolve them so the source change of #645 stays as it is (lib/singleton.js, markup/reference.json, scripts/markup.mjs). Do not change the rules files (AGENTS.md, WORKING.md, PRODUCT-LINE.md).
3. Run `npm test`. It must pass. If `markup/reference.json` changes after the merge, regenerate it with `node scripts/markup.mjs` and commit it.
4. Push: `git push origin agentq/issue-586`.
5. In the PR body, write the new head commit and the list of files that changed compared with 993298c. Say whether the files changed by #645 itself are identical to before the merge.

## Pass when

- `npm test` passes on the new head.
- The PR's own change (the three files above) is the same as before, or the only difference is what master brought in.

## Report

Post the new head in the PR body. Hub reads it and sets the Chrome task for the new head. Give to: Hub.
