# Chrome verification: the steps

**Purpose.** The steps for a browser check of a PR's exact head. Chrome checks what a person sees and changes nothing.

**Rules.** Who may do what, the PASS rule, the waiver and the verifier role are in [AGENTS.md](../AGENTS.md): "Who checks what", "Browser verifier" and "Rules for Chrome specifically", and gate item 3 under "Merging". This file gives only the steps.

## Who does each step

Each step below names its owner. Hub writes the task file, Marcos starts the server and gives Chrome the text, Chrome runs the steps, Hub records the result.

## Trigger

A PR changes something a person sees, and its issue or task names a Chrome check. Hub writes the task when the PR's head is final, or after each new head.

## Steps

1. **Hub: check the head.** In the PR, `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>` (REST) gives `head.sha`. Use the full SHA.
2. **Hub: write the task.** `docs/tasks/chrome/NNN-<slug>-pr-<N>.md`. Header (six lines): title with the PR number and head, `Status: open`, `Repo: marccent-theme`, `Issue:`, `Install: the cases server from head commit <full SHA> (PR #<N>, branch <branch>)`, `Give to: Chrome`. Then Goal, Where, Steps, Pass when, Fail when, Not known, Report to: Marcos.
3. **Hub: merge the docs PR** ([docs-prs.md](docs-prs.md)). Chrome reads `master` only, so the task is not visible until then.
4. **Marcos: make a worktree on the head.** A fresh worktree per PR, one PR at a time:
   ```
   cd ~/app/marccent-theme && git fetch origin
   git worktree add ~/app/wt/chkNNN <full SHA>
   cd ~/app/wt/chkNNN && npm ci && npm run build
   ```
   Marcos's earlier examples (project memory) used `cd ~/app/wt/026 && git fetch origin && git checkout <SHA> && npm run build && npm run cases`. The fresh worktree is the form to use.
5. **Marcos: start the cases server.** `npm run cases` (default port 4321 in `scripts/cases.mjs`). If the port is busy, `pkill -f scripts/cases.mjs` first. Never `pkill` while Playwright e2e runs, because it starts its own server on 4173.
6. **Marcos: give Chrome the text.** The full exact text, with the real task path, head SHA and URL, in its own message (chat rules in AGENTS, Hub).
7. **Chrome: run the steps.** Read the task on github.com, `master`. If the `Install:` head does not match the server Marcos started, report `UNCLEAR` and stop. A task whose file names a different head is refused; Hub then confirms the head or updates the file.
8. **Chrome: report.** Format below.
9. **Hub: record the result.** A docs PR sets `Status: done` (PASS on that head) or `Status: blocked` with the reason in Notes. Hub writes the PASS into the PR and the merge note.
10. **Clean up.** `git worktree remove ~/app/wt/chkNNN` after the PR merges or closes.

## Report format (Chrome)

The first line names the task path and the `Install:` value. Then one line per step:

```
docs/tasks/chrome/016-theme-cases-pr-645.md (removed 2026-12-24) | Install: head 993298c5
1. PASS | https://localhost:4321/#dark ... saw: palette cards visible, text legible
2. FAIL | ... saw: spinner in place of the toggles
3. UNCLEAR | ... reason: the page did not show the toggle
Not run: steps 5 to 7 (need a 375 px window; Playwright harness).
Give to: Marcos
```

Chrome reports to Marcos only; Marcos relays.

## Where it waits, and why

- **Cases server on the exact head.** The PASS counts only on its SHA. Any new commit (a merge of master, a fix) voids it. This is the largest single wait. Heads changed between task write and run (see [OPTIMIZATION.md](OPTIMIZATION.md) item 3).
- **One PR at a time.** The server serves one head. Two runs on one machine clash on ports 4173 and 4321 (`docs/PARALLEL.md` section 2).
- **Blocked by another task.** Example: task 008 is blocked by task 037 (cases page spinners, issue #586). Task 014 is blocked by task 047 (the AnimPlayer setup on the PR's head; task 047 was dropped with Graph, so this example is history).
- **Marcos's time.** Chrome runs only when Marcos is at the machine.
- **Timing checks** (animation speed, reduced motion, resize) come from Playwright. Chrome reports those steps as not run.

## Measured or known cost

Not measured. Known from task files: a PR's Chrome PASS was re-issued for newer heads several times on 2026-12-06 and 2026-12-07 (tasks 004, 005, 011).

## Conflicts

Listed once, in [README.md](README.md), "Conflicts found while writing" (items 2 and 7).
