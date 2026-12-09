# Chrome verification

**Purpose.** Check what a person sees (cases page, and wp.localhost front end and wp-admin) on the exact head of a PR, read-only, and report PASS, FAIL or UNCLEAR per step. Chrome changes nothing.

**Sources.** `docs/handoffs/chrome.md`, `docs/tasks/chrome/README.md`, `docs/AGENTS.md` ("Browser verifier", "Merging" item 3), `docs/TESTING.md`.

## Who does each step

- **Hub**: writes the Chrome task file (`docs/tasks/chrome/NNN-slug.md`) in a docs PR, with the exact head SHA, and sets the `Install:` line.
- **Marcos**: starts the cases server on that head, gives Chrome the URL, and tells Chrome "check docs".
- **Chrome**: reads the task on github.com at `master`, runs the oldest open task, reports to Marcos.
- **Hub**: reads the report, writes `Status: done` or `blocked` in a docs PR, and merges only if the PASS is on the current head.
- **CI**: runs the Playwright e2e at 375, 768 and 1280 px, which covers what Chrome cannot (resize, reduced motion, timing).

## Trigger

A PR changes something a person sees, and its issue or task names a Chrome check. Hub writes the task when the PR's head is final, or after each new head.

## Steps

1. **Hub: check the head.** In the PR, `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>` (REST) gives `head.sha`. Use that full SHA.
2. **Hub: write the task.** `docs/tasks/chrome/NNN-<slug>-pr-<N>.md`. Header (six lines): title with the PR number and head, `Status: open`, `Repo: marccent-theme`, `Issue:`, `Install: the cases server from head commit <full SHA> (PR #<N>, branch <branch>)`, `Give to: Chrome`. Then Goal, Where, Steps, Pass when, Fail when, Not known, Report to: Marcos.
3. **Hub: merge the docs PR** (see [docs-prs.md](docs-prs.md)). Chrome reads `master` only, so the task is not visible until then.
4. **Marcos: make a worktree on the head.** Use a fresh worktree per PR, one PR at a time (Marcos rule, 2026-12-07):
   ```
   cd ~/app/marccent-theme && git fetch origin
   git worktree add ~/app/wt/chkNNN <full SHA>
   cd ~/app/wt/chkNNN && npm ci && npm run build
   ```
   Marcos's own examples (project memory) use `cd ~/app/wt/026 && git fetch origin && git checkout <SHA> && npm run build && npm run cases`. Either works; the fresh worktree is the rule.
5. **Marcos: start the cases server.** `npm run cases` (default port 4321 in `scripts/cases.mjs`). If the port is busy, `pkill -f scripts/cases.mjs` first. Never pkill while Playwright e2e is running: it starts its own server on 4173 (Marcos rule, 2026-12-02).
6. **Marcos: give Chrome the text.** The full exact text, with the real task path, head SHA and URL, in its own message (Marcos rule 2026-12-08). Do not write "same as before".
7. **Chrome: run the steps.** Read the task on github.com, `master`. If the `Install:` head does not match the server Marcos started, report `UNCLEAR` and stop. A task whose file names a different head is refused: Hub must say "confirmed, run on <head>" or update the file.
8. **Chrome: report.** Format below.
9. **Hub: record the result.** A docs PR sets `Status: done` (PASS on that head) or `Status: blocked` with the reason in Notes. Hub writes the PASS into the PR and into the merge note.
10. **Clean up.** `git worktree remove ~/app/wt/chkNNN` after the PR merges or closes (Marcos's worktree rule).

## Report format (Chrome)

The first line names the task path and the `Install:` value. Then one line per step:

```
docs/tasks/chrome/016-theme-cases-pr-645.md | Install: head 993298c5
1. PASS | https://localhost:4321/#dark ... saw: palette cards visible, text legible
2. FAIL | ... saw: spinner in place of the toggles
3. UNCLEAR | ... reason: the page did not show the toggle
Not run: steps 5 to 7 (need a 375 px window; Playwright harness).
Give to: Marcos
```

Chrome cannot send to Hub. Marcos relays.

## Where it waits, and why

- **Cases server on the exact head.** The PASS only counts on its SHA. Any new commit (a merge of master, a fix) voids it. This is the largest single wait. Project memory records heads changing between task write and run (see OPTIMIZATION.md item 3).
- **One PR at a time.** The server serves one head. Two runs on one machine clash on ports 4173 and 4321 (`docs/PARALLEL.md` section 2).
- **Blocked by another task.** Example: task 008 is blocked by task 037 (cases page spinners, issue #586). Task 014 is blocked by task 047 (the graph draws no line on the head).
- **Marcos's time.** Chrome runs only when Marcos is at the machine.
- **Timing checks** (animation speed, reduced motion, resize) are not Chrome's. They come from Playwright, so Chrome steps that need them are reported "not run".

## Measured or known cost

Not measured. Known: one run per head, needs Marcos to start the server, and every head change repeats it. Task files record that a PR's Chrome PASS was re-issued for newer heads several times on 2026-12-06 and 2026-12-07 (tasks 004, 005, 011).

## Contradictions in this process

- `docs/handoffs/hub.md` ("Browser verifier") says the verifier is "the built-in browser on PC mc" and uses `Give to: browser verifier`. `docs/AGENTS.md` and `docs/handoffs/chrome.md` name Chrome and `Give to: Chrome`. This file follows AGENTS.md.
- The `Install:` line in the task format: `docs/tasks/chrome/README.md` says "the commit or branch". The rule in step 7 requires a full SHA. Use the SHA.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 3, 5 and 6.
