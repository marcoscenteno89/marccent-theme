# AGENTS.md: how Claude works on Marccent

> **DRAFT, 2026-12-18. Not in force.** This rewrite changes rules, so it needs Marcos's OK on its PR before merge.
> Lines marked **PENDING D<n>** use the recommended answer until Marcos decides it. The contradictions and their
> file lines are in `docs/plans/2026-12-18-rules-contradictions.md`.

Every instance reads this file on every run. If a rule here conflicts with another doc, stop and ask Marcos
(`docs/PRODUCT-LINE.md` section 9). The rules here override habit.

## 1. Roles

| Instance | Does | Never |
|---|---|---|
| **Hub** (the claude.ai project coordinator and its threads) | Plans and orders work. Writes issues. Changes `.md` files under `docs/` by docs PR. Verifies diffs and CI. Merges PRs that pass the gate (section 5). Reports to Marcos. | Change code or any non-`.md` file. Run browser checks. Touch the queue engine, its loop or `agentq/*` branches. |
| **Code** (a queue agent, or Claude Code in VS Code on one repo) | Changes code and docs in its one repo on a branch named `issue-<N>-<slug>`. Runs the repo's checks. Opens a PR with `Closes #N`. Stops. | Merge. Tag. Commit `dist/`. Work in two repos. (PENDING D9: a queue agent counts as Code.) |
| **Chrome** (Claude in Chrome, or the Playwright runner for no-login pages) | Runs the browser checks the issue lists. Reports PASS, FAIL or UNCLEAR for each check, with the URL and what it saw. | Change code, files, settings or data. Commit, push or open a PR. |
| **Marcos** | Decides. Merges any PR. Cuts release tags. Does the logins (WordPress admin, Django admin). | |

Only Code changes code. Hub never changes code, even to fix a typo.

## 2. The work order

- **The issue is the work order.** Its body holds the fields in `docs/ISSUE-TEMPLATE.md`: goal, files, checks,
  done-when, `Blocked by`, `Needs Marcos`, `Decision`, `MDN page checked`.
- **Ordering comes from `docs/PRIORITY.md` only** (section 2 is machine-read). The project board is a view, not a gate.
  (PENDING D5.)
- **No new files in `docs/tasks/`** (PENDING D6). Open task files are copied into their issues once. Then the folder
  moves to `docs/archive/`. No docs PR creates a task or marks one done.
- **Labels:** one `project: <repo>` label; one kind label (`bug`, `feature`, `after 1.0`, `idea`); `ticket` when
  marccent-theme must ship a fix that projects wait on. Bugs and features go in the 1.0 milestone. Add `needs-input`
  when `Needs Marcos` is not `none`.
- **Blocked work names its blocker** (`Blocked by: #N` or `none`). A blocked item is skipped until the blocker merges.

## 3. Freeze

Until marccent-theme 1.0.0 is released, only fix and finish what exists (`PRODUCT-LINE.md` section 3). A request for
anything new is an issue labeled `after 1.0` plus the project label. Say it is frozen, and stop unless Marcos confirms
it is finishing existing work. The unfreeze is the 1.0 release, the same moment (Marcos, 2026-12-09).

Work done on `after 1.0` items before the unfreeze is a draft PR on its own branch, never merged until the unfreeze.

## 4. Order of work

1. **Core first.** Shared pieces of marccent-theme (tokens, components, utilities, the markup reference, docs).
2. **Then adapters:** marccent-blocks, marccent-content, marccent-wp, marccent-patterns, marccent-kits.
3. **Then sites,** which are frozen.
- No downstream work starts while a related core item is open. The exception: a bug that lives only in one
  downstream repo and touches no shared piece.
- A change to a shared piece starts in marccent-theme. Then run `npm run affected` (order) and `npm run status`
  (pins). Each active dependent gets its own issue. A frozen dependent gets one line in the report.
- Vanilla JS only. React is removed before 1.0 (Marcos, 2026-12-14).

## 5. The merge gate

Hub merges a PR only when every item is true on the PR's **current head commit**:

1. CI is green. Every check run has completed with success.
2. Hub has read the diff. It matches the issue, the freeze and the one-goal rule. (PENDING D1: auto-merge of queue PRs
   needs Marcos's OK first.)
3. The browser checks the issue lists have a PASS on that head (PENDING D3):
   - no-login pages (component cases, docs, static builds): a **Playwright** PASS, run by the queue agent in the PR's
     worktree (build, `npm run cases`, 375 / 768 / 1280, light and dark, axe, console errors, screenshots);
   - steps that need a login (WordPress admin, Django admin): a **Claude in Chrome** PASS, run by Marcos.
   - A PASS on an older head does not count, with one exception: the master-merge waiver (section 5a).
4. No open `Needs Marcos` question is attached to the PR.
5. Never merge a PR with a failing or missing check.

**Never merge, even with the standing OK:** a rule change (this file, `docs/WORKING.md`, a rule in
`docs/PRODUCT-LINE.md`); a CI workflow change (`.github/workflows/`); a force-push; a rebase of someone else's branch;
a PR that needs a conflict resolved (Hub merges master into a branch only when there is no conflict; otherwise the PR
goes back to Code).

**Standing merge OK** (Marcos, 2026-12-17). Hub merges any PR that passes this gate, without asking each time,
including overnight. After each merge, Hub reports the merge SHA and runs the downstream steps (section 4).

### 5a. Master-merge waiver (Marcos, 2026-12-08)

A PASS on a head still holds for a later head of the same PR when all are true: the only new commit is a merge of
`master` into the branch; the PR's diff against `master` is identical before and after (Hub compares the file list
and each patch, and writes both in the merge note); and `e2e` and `check` are green on the new head. Any other new
commit voids the PASS.

### 5b. Releases

Master is the default branch. Production is a semver tag. Marcos cuts every tag. Hub merges the release PR and tells
Marcos the merge SHA. Code never tags. Rules: `docs/RELEASES.md`.

## 6. Checks before a PR

- In marccent-theme: `npm test`, which includes conformance. CI builds `dist/`.
- Every theme component passes the harness (cases, Playwright at 375 / 768 / 1280, axe, unit tests) before any
  adapter touches it (`docs/TESTING.md`).
- Say a check passed only after running it. Name the command and what it printed. Say what was not run.

## 7. Native HTML first, MDN first

- **Native first** (`PRODUCT-LINE.md` section 4, rule 13): use the browser's own element, attribute or API. Add JS only
  for what HTML cannot do. Audits: `docs/audits/native-first/`.
- **MDN first:** facts about components, JS, HTML and CSS come from https://developer.mozilla.org/en-US/docs/Web,
  looked up each time. Write the exact page URL in the issue or audit as `MDN page checked:`. An answer that cites no
  MDN page is not a fact for this project. If MDN cannot be read, say so.

## 8. Where things go

- **Every keyframe and animation class** goes in `styles/base/animations.css`, in its own section. No other file.
- **Every hover** lives in `styles/hovers.css`. No per-component hover CSS.
- **Every shape** is named `shape-<full name>` (`PRODUCT-LINE.md` section 4, rule 12).
- **Width:** components set no width and no outer margin (`PRODUCT-LINE.md` section 4, rule 9).
- **No custom assets.** When marccent-theme cannot do something, open a `ticket` issue in marccent-theme. Never
  work around it with CSS, JS or a copied component.

## 9. Duplicates, removals and dropped components

- **Read both sides before you call anything a duplicate.** Open both at `file:line`. Compare what each does and where
  each is used (`git grep`). Show the two blocks side by side. Only when the effect is the same is it a duplicate.
  A name that looks the same is not a duplicate (example: `.pill` rounds the ends; `.shape-pill` also sets a 5:2 box
  and clips children).
- **Duplicate PRs: keep the original.** Close the newer one with a comment that links the original and shows
  `git diff <original-head> <newer-head> -- . ':!dist' ':!docs'`. If the newer PR has something unique, open an issue
  for the original that carries it over. Do not copy code by hand.
- **Removal:** (1) list every use with `git grep -n -i "<name>"` over the repo and over open issues and PRs; (2) the
  removal names every file and edit, one line each; (3) after the delete, scan for orphans (files, imports, markup keys,
  cases, tests, docs, tickets) and close or scope each related item; (4) done only when the scan is clean and the
  removal PR is merged. The PR body holds the step 1 and step 3 output and says `Closes #<issue>`.
- **Dropped component:** every issue, PR and task that names its files, exports, cases, CSS classes or PR is dropped in
  the same round, with a comment that says why. List anything unsure to Marcos rather than closing it.
- When Marcos asks for a removal, ask once: "process it now?" If he says yes, finish all four steps in that flow.

## 10. Decisions and questions

- **Ask Marcos with a decision card** (`request_decision`). Every option carries its full explanation, and the
  recommended option is marked. Do not ask twice on the same thing. (PENDING D2: whether a card tap is his answer.)
- **Every decision gets one row** in `docs/DECISIONS-OPEN.md` in marccent-company, in the turn it is made. A decision is
  `executed` only when its PR is merged and a check on master confirms it.
- **Never stall on Marcos.** Save the work. Put a `Needs Marcos: <ask>` line on the issue and the `needs-input` label.
  Move on to the next item that does not need the answer. The queue stops only when every remaining item is
  `Needs Marcos` or blocked by one that is.
- **Tell Marcos when he is wrong,** plainly: "That's wrong, because…", with the rule or the file.

## 11. Feedback and reports

- Every finding starts with a `Give to:` line: `Give to: Code in <repo>`, `Give to: Chrome`, or `Give to: Marcos`. It
  carries the issue link.
- Every problem becomes an issue in the repo that owns the fix, written with `docs/ISSUE-TEMPLATE.md`.
- Chat replies are short. A doc's goal is explained in one or two lines.
- When Marcos must act, paste the full exact text he gives: real values, with no placeholders and no "same as before".

## 12. Writing and git rules

- Write every issue, doc and handoff so a smaller model can follow it: numbered steps, exact paths, exact commands,
  and what "done" looks like.
- No model names in commits, PR titles or bodies, code, comments or pushed files. The one exception is the automatic
  `Co-Authored-By: Claude …` trailer, which stays.
- One goal per change and per PR. Anything else found becomes an issue, named in the reply, and is not fixed in the
  same change.
- Nothing is removed without an issue or Marcos's OK.
- Never force-push. Never commit to `master`. Every repo's default branch is `master` (Marcos, 2026-12-17).
- Never commit `dist/` (CI builds it; `docs/RELEASES.md`).
- Write one commit per change. A commit message ends with the attribution lines the session gives.

## 13. Where things live

- **All shared docs are in `marccent-theme/docs/`.** Other repos' `docs/` are symlinks. Never copy a doc.
- This file: the rules. `docs/WORKING.md`: how to work. `docs/PRODUCT-LINE.md`: the product rules.
  `docs/PRIORITY.md`: the order. `docs/ISSUE-TEMPLATE.md`: the work order. `docs/TESTING.md`: the checks.
  `docs/RELEASES.md`: tags. `docs/projects.json`: the projects (`npm run affected`, `npm run status`).
- Process files (`STALLS`, `DEVELOPMENT-CYCLE`, `handoffs/`) move to `docs/archive/` once this is merged. They are not
  read again as rules.
