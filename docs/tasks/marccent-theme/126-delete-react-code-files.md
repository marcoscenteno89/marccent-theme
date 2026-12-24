# Task 126: delete the React files of Code and CodeTabs
Status: done (2026-12-24, checked on master eeeb2b8: components/ui/code.js and code-tabs.js are gone; core/code-tabs.js is the plain-JS twin)
Repo: marccent-theme
Issue: #221 (split from task 021 on 2026-12-13)
Blocked by: task 073 (#759) merged; task 030 PR #618 (code-tabs onChange, task 118) merged. code-tabs.js imports ui/code.js, and task 118 writes its vanilla twin.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Delete components/ui/code.js and components/ui/code-tabs.js, after their vanilla setups are on master. No behavior change.

## Steps

1. Confirm `core/` has define `code` (it does on master) and `core/code-tabs.js` or define `code-tabs` after #618 merges.
2. Grep for imports of `ui/code` and `ui/code-tabs` in components, lib, core, scripts, tests, server. The only allowed hits are these two files and their tests.
3. `git rm` both files. Remove imports only if dead; leave others to task 021.
4. Run `npm run build` and `npm test`. Paste the last 20 lines of each in the PR body.

## Why this is separate


