# Task 175: Split PR #645 so the cases spinner fix ships without the date-button fix

Status: open
Issue: see the issue linked from this file's PR (Code label)
Relates to: task 172 (#1030), issue #586, issue #1017, ticket #1013 (dark date buttons)
Owner: Code (marccent-theme)

## Why
PR #645 (branch agentq/issue-586, head 3fe07e1) has been waiting on ticket #1013 (dark date buttons fail color-contrast). That ticket was found by #645's check. The spinner fix in #645 does not touch date buttons, so it should not wait. Marcos typed "split #645" on 2026-12-16.

## What #645 holds (read on 2026-12-16)
#645 has 3 changed files against master, all in the spinner fix (commit 79c7605, plus merge commits from master):
- lib/singleton.js: exports `Theme` (1 line).
- scripts/markup.mjs: the two theme editor cases get the default theme through ThemeContext (18 added, 9 removed).
- markup/reference.json: regenerated for the two editor cases (6 changed lines).
#645 does NOT touch date buttons, calendar.css or any file in PR #1026. Nothing is left on #645 after the split except its merge commits.

## Steps
1. From a fresh clone: `git fetch origin && git checkout -b claude/175-spinner-fix origin/master`.
2. Cherry-pick ONLY commit 79c7605 from branch agentq/issue-586: `git cherry-pick 79c7605`. Resolve conflicts by keeping master's code and adding this commit's change. The conflicts are expected in scripts/markup.mjs (the export list) and markup/reference.json.
3. Do NOT copy the merge commits (993298c, d8ca240, ff90427, 3fe07e1).
4. Run `npm ci`, then `npm run markup`. Regenerate markup/reference.json. Check with `git diff --stat`: the only reference change must be the two editor cases (miniThemeEditor, themeEditor). If any other case changes, stop and report.
5. Run `npm run build && npm test`. Open the cases page check for the two editor cases at 375, 768 and 1280 px: no loading spinner after 5 seconds.
6. Push `git push -u origin claude/175-spinner-fix`. Open a PR from it to master. Body: `Closes #586` and `Closes #1017` (the spinner ticket), and list the three files.
7. Do NOT close #645 yourself. Hub will ask Marcos whether to close #645 after the new PR merges.

## Pass / Fail
- PASS: `git diff origin/master...HEAD --stat` lists exactly lib/singleton.js, scripts/markup.mjs and markup/reference.json; reference.json changes only the two editor cases; CI check and e2e green on the head.
- FAIL: any other file in the diff, or a spinner still showing for the two editor cases. Stop and report the file list.

## Give to
Give to: Code in marccent-theme (queue). Hub merges the new PR under the gate once green.
