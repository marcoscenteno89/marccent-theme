# Contradictions in the rules, 2026-12-18

Written for Marcos's plan of 2026-12-18 (steps 3 and 4). Each item names the two sides, with file and line, and the
winner the draft `docs/AGENTS.md` uses until Marcos decides. Nothing here is decided by this file alone.

Line numbers are from `master` at 94e2095, before the draft.

**Status (2026-12-18):** Marcos tapped "Accept all ten recommended answers" on the card. The draft applies each recommended winner.
D5 and D6 take effect only after the Ai Agents Queue project confirms its runner reads issue bodies and `PRIORITY.md`.
The merge of PR #1162 still needs Marcos's typed OK, because it changes rules.

## D1. Who merges, and does Hub read every diff?

- **Side A:** Hub merges. `docs/AGENTS.md:42` ("Hub merges"); `:163` (standing OK, Hub merges any PR that passes the gate);
  `docs/handoffs/hub.md:21` and `:34` ("you merge").
- **Side B:** Hub has no GitHub access. In project memory, the merges are done by a separate merge thread.
  Plan step 5 proposes that queue PRs merge by themselves on green CI and Playwright, with no diff read.
  The gate at `docs/AGENTS.md:180` requires "Hub has read the diff".
- **Recommended winner:** one merger per PR. The gate stays (read the diff, green CI, a PASS on the head). Queue PRs
  merge by themselves only after Marcos answers plan step 5 yes, and only for PRs that touch no rule, no CI and no secrets.

## D2. A card tap or a typed word from Marcos?

- **Side A:** the decision card. Project rule (2026-12-10): every question is a clickable card. A card tap is how Marcos answers.
- **Side B:** typed words. `docs/AGENTS.md:159` ("Marcos's typed words are the approval", 2026-12-17). Project memory says a
  tap cannot be attached to a thread, so a thread needs his typed words. Hub also asks for "typed" closes and merges.
- **Recommended winner:** a card tap answers that card's question. Typed words are required only for a merge of a rule change
  and for a batch of closes. The approval is written into the decision log row (`docs/DECISIONS-OPEN.md`) either way.

## D3. Chrome or Playwright for a browser check?

- **Side A:** Chrome is the verifier. `docs/handoffs/hub.md:110` ("Chrome is the browser verifier for cases-page checks");
  `docs/PRIORITY.md:26` (rule 7: a Chrome PASS on the head before merge).
- **Side B:** Playwright for no-login pages, Chrome only for logins. `docs/AGENTS.md:112`. `docs/AGENTS.md:181` holds both
  sides: its first sentence requires "a Chrome PASS", and a later sentence says a Playwright PASS on the exact head satisfies
  the gate (decided 2026-12-11). `docs/handoffs/chrome.md` still lists the cases-page checks as Chrome's.
- **Recommended winner:** Playwright for every no-login check, Chrome only for login steps. The Chrome handoff, `hub.md:110`,
  and `PRIORITY.md` rule 7 must be rewritten to match, in a separate docs PR.

## D4. Branch names

- **Side A:** `docs/handoffs/code.md:90` proposes `issue-62-private-field` ("not written down elsewhere yet").
  `docs/AGENTS.md:79` says only "a new branch".
- **Side B:** the session's git instruction names `claude/project-thread-lc7w6n` for this thread. The coordinator's note asks
  for `claude/hub-*`. Queue branches are `agentq/issue-N`.
- **Recommended winner:** Code uses `issue-<N>-<slug>`. A thread or Hub docs PR uses the branch its session is given.
  The rule names both, so no one guesses.

## D5. Which queue picks the work, and does the board gate a claim?

- **Side A:** the order comes from `docs/PRIORITY.md` section 2, a YAML block the queue reads (`PRIORITY.md:33`).
- **Side B:** the board gates the claim. `docs/AGENTS.md:84`-`:85` (check the board, assign the issue, set In progress);
  `docs/PRIORITY.md:25` (max 3 In progress); `docs/tasks/README.md:68` (board at Todo). Plan step 3: "the board is a view,
  not a gate".
- **Recommended winner:** `PRIORITY.md` section 2 orders the work and the board is a view. The claim rule leaves AGENTS.md.
  The queue engine and its own docs belong to the Ai Agents Queue project. Hub does not change them (see the note at the end).

## D6. Are tasks still written as files in `docs/tasks/`?

- **Side A:** yes. `docs/AGENTS.md:146` ("Hub writes each task for Code as a file under `docs/tasks/<repo>/`"); `docs/tasks/README.md`
  (format and lifecycle); `docs/handoffs/hub.md:21`; the project's standing instructions say the same.
- **Side B:** no. Plan step 3: issues are the only work order; open task files are copied into their issues once; the folder is archived.
- **Recommended winner:** issues. No new task files. Open files are copied into issues, then `docs/tasks/` moves to `docs/archive/`.
  This is a rule change, and it contradicts the standing project instructions, so it needs Marcos's OK on this PR.

## D7. The after-freeze idle-agent rule

- **Side A:** `docs/AGENTS.md:298`-`:312` (Marcos, 2026-12-03): idle slots take after-freeze work as draft PRs.
- **Side B:** project memory, 2026-12-06: that rule "no longer applies"; the queue keeps working in-freeze items.
  `docs/PRIORITY.md:14`-`:16` still points to "AGENTS, Idle agents", a section that the draft removes.
- **Recommended winner:** delete the idle-agent section. Keep one line: after-freeze items are draft PRs, never merged before the unfreeze.

## D8. Does a Chrome PASS on an old head count?

- **Side A:** no. `docs/AGENTS.md:181` ("a PASS on an older commit does not count").
- **Side B:** yes, in one case. `docs/AGENTS.md:232`-`:236` (the master-merge waiver, 2026-12-08). The same file contradicts itself.
- **Recommended winner:** keep the waiver, with its three conditions, as an explicit exception (draft section 5a). Nothing else.

## D9. Is an agent in the queue "Code"?

- **Side A:** only Code changes code, and Code is "Claude Code in VS Code, opened on one repo" (`docs/AGENTS.md:31`; `docs/handoffs/code.md:43`).
- **Side B:** queue agents run `claude -p` in worktrees (project memory, 2026-12-01 and 2026-12-07). Their rules are the same as Code's.
- **Recommended winner:** a queue agent working under Code's rules counts as Code. The draft says so in brackets: "PENDING D9".

## D10. Stale text that contradicts the dist/ decision

- **Side A:** `docs/handoffs/code.md:16`-`:18`, `:118`, `:165` describe committing `dist/` "until task 048 has merged".
- **Side B:** `docs/AGENTS.md:80` and project memory: `dist/` is not committed; task 048 and rc.28 are done (2026-12-08).
- **Recommended winner:** the pre-048 text goes when `handoffs/` is archived. No separate edit needed.

## What this PR does and does not do

- Changes `docs/AGENTS.md` (rewritten; draft) and `docs/ISSUE-TEMPLATE.md` (the work order template).
- Adds this file.
- Does **not** move `docs/tasks/`, does **not** archive the handoffs, does **not** change `docs/WORKING.md` or `docs/PRIORITY.md`.
  Those follow once Marcos decides D1 to D9.
- Does **not** touch the queue engine, its loop, or `agentq/*` branches.

## Note for Marcos's Ai Agents Queue project

These files of the queue's own docs contain rules that the decisions above change. The queue project decides how to change them.

- `docs/PRIORITY.md` section 2 and its header: the queue reads the YAML block (D5).
- `docs/tasks/README.md` "check docs" steps (D6).
- Queue claim step: the board assign and In-progress rule (D5).
- `docs/AGENTS.md:33` vs the queue: the queue agent is Code (D9).
