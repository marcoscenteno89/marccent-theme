# Task 137: name every user of the 11 React leaf files before deleting them (PR #934, task 125)
Status: open
Repo: marccent-theme
Branch base: master
Issue: #887 (task 125 = PR #934)
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Why

PR #934 deletes 11 React leaf files: `components/ui/blur.js`, `calendar.js`, `clock.js`, `consent.js`, `count-up.js`, `counter.js`, `data-table.js`, `file-drop.js`, `menu.js`, `typeset.js` and `components/widgets/sidebar.js`. The removal process (docs/AGENTS.md) says a removal names every use before it is deleted and is done only when the orphan scan is clean. A search of master finds uses that the PR does not account for, for example:

- `components/widgets/nav.js` (uses the menu file)
- `core/clock.js` and `components/visuals/effects.js` (use the clock file)
- `core/components.js` (registers several of the 11 files)

## Steps

1. Branch `claude/137-react-leaf-orphan-scan` from master (or from the #934 branch, if it is still open and you rebase it onto master).
2. For each of the 11 files, list every use in this repo: imports, markup, cases, tests, CSS, docs, tasks, issues. Put the list in the PR body, one line per file, with the file and line of each use.
3. For each use, do one of two things, and say which in the PR body:
   a. The user is also React and is deleted by a later task (tasks 126 to 131): name that task. The use stays until that task runs.
   b. The user is vanilla (already ported): change it to the vanilla twin already on master, and show the diff.
   If a use has no twin and no later task, stop and write it in the PR body as an open question for Marcos. Do not guess.
4. Run `grep -rn` for each of the 11 base names on the head, and paste the output. Each remaining line must be one listed in step 3a.
5. Run `npm test` and `npm run conformance`, and paste the output.
6. Open the PR (or update #934's body) with the list, the grep output and the test output. Do not merge.

## Done when

- The PR body lists every use of the 11 files and what happened to it.
- The grep on the head prints only lines that step 3a names, or nothing.
- `npm test` and `npm run conformance` pass, with the output in the PR body.
