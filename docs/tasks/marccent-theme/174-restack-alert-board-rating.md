# Task 174: Restack PRs #992, #996, #998 on master (one commit each)

Status: open
Issues: #992, #996, #998 (their tasks: 142, 143, 146)
Owner: Code (marccent-theme)
Blocked by: none. Task 168 (#1018) already moved the accordion-only change to master in PR #1024 (merged f79d8bd).

## Why
Each of PRs #992, #996 and #998 was stacked on the one below it. Their diffs against master now include the toast commits (task 164 / task 043) and changes that master already has. The gate needs each diff to match its own task. So each PR is restacked on master with only its own commits, the same way task 168 did it.

## Steps (do them in this order: 142, then 143, then 146)
1. Task 142 (PR #992, branch claude/142-alert-vanilla-remove): check out the branch. Create a new branch from origin/master named claude/174-alert-restack. Cherry-pick ONLY the commits that belong to task 142 (the React Alert deletion, the static markup, and the alert.spec change). Do not cherry-pick toast commits (92fbe6b, ee2952a, 120a0a0, 97df0b4, 99fb75f) or the accordion commit (6a3554a, already on master).
2. Run `npm ci && npm run build && npm test`. Push with `git push -u origin claude/174-alert-restack`. Retarget or replace PR #992 so its diff against master is only the alert change. Do not force-push a branch another agent is using; open a new PR if needed and reference #992.
3. Task 143 (PR #996, branch claude/143-board-port-remove): same steps, base on the new master (after the alert PR lands). Keep only the Board deletion and the settings-class change. Drop the toast commits and the alert.spec change (already in task 142).
4. Task 146 (PR #998, branch claude/146-rating-stars-remove): same steps. Keep only the Rating and Stars deletion. Drop the toast commits and the board.spec change (already in task 143).
5. Each PR body: `Closes #N` for its own issue. State the commits kept and the commits dropped.

## Pass / Fail
- PASS: `git diff origin/master...HEAD --stat` lists only the files of that task. CI check and e2e green on the head SHA. No file mentions components/ui/toast.js or core/toasts.js.
- FAIL: any toast file in the diff. Stop and report the file list.

## Give to
Give to: Code in marccent-theme (queue). Hub merges each PR under the gate once it is green.
