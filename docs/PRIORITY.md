# PRIORITY: the order work is picked up in

This file says what to work on next, in what order, and under which rules. The queue app reads the YAML block in
section 2 to decide each project's next item. Humans read section 1 for the rules.

**Owner:** Hub (docs exception, AGENTS.md). Change it by docs PR only. Code never edits this file.
**Updated:** 2026-12-04. **Format version:** `marccent-priority/1` (section 3 defines every field).

## 1. The rules, in order

1. **Freeze first, for merges.** Until marccent-theme 1.0.0 is released, only fix and finish what exists in what is merged
   (PRODUCT-LINE.md section 3). Items labeled `after 1.0` may be worked on, but only as the lowest-priority lane
   (`post-freeze`, last in section 2). Their PRs are opened as drafts and are never merged while `freeze` below is
   `until-1.0`. At the unfreeze they are rebased on master, then the merge gate applies (AGENTS.md, "Idle agents").
2. **Core before adapters before sites.** Work in marccent-theme (the shared core) comes first. Then the adapters
   (marccent-blocks, marccent-content, marccent-wp, marccent-patterns, marccent-kits). Then the sites. A downstream item
   is `blocked` while a related core item is open. Exception: a bug that lives only in one downstream repo and touches
   no shared piece may go ahead (AGENTS.md, "Work flows downstream").
3. **Vanilla JS first.** The theme is vanilla JS only (PRODUCT-LINE.md section 4). The migration tasks (010, 014 to 022)
   come before any other core task. Order and inventory: `docs/VANILLA-MIGRATION.md`.
4. **Oldest task first within a tier.** Inside a tier, `docs/tasks/<repo>/` items are taken by ascending number.
   Task numbers are never reused (`docs/tasks/README.md`).
5. **Only Hub changes a status.** A `blocked` item is skipped. Code never edits a task's `Status:` line.
6. **One agent per item, one goal per PR.** An item is taken by assigning its issue and setting it In progress (max 3
   In progress on the board, AGENTS.md). Two agents never work on the same PR.
7. **Browser checks.** A PR that needs a browser check merges only after a Chrome PASS on its head commit
   (AGENTS.md, merge gate). Chrome checks are read from `docs/tasks/chrome/` in the order of section 2's `chrome` lane.
8. **Never stall on Marcos.** If an item needs an answer from Marcos, save the work so far, record the question as a
   todo in docs, and move on to the next item. Do not wait.
9. **Hub merges, Code stops at the PR.** Code commits, pushes, opens a PR and stops (AGENTS.md).
10. **Nothing removed without an issue or Marcos's OK.**
11. **A queue stops for two reasons only** (Marcos, 2026-12-09): the item needs something from Marcos (`needs_marcos`,
    shown under "Needs Marcos" on the queue page), or another ticket blocks it (`blocked_by`, shown as "Blocked by #N").
    In the second case the queue moves to the blocking ticket and works it. Every blocked ticket names its blocker.

## 2. The order (machine-readable)

The queue app reads the one YAML block below. Do not add a second YAML block to this file.

```yaml
format: marccent-priority/1
freeze: until-1.0          # change to "released" only when marccent-theme 1.0.0 is tagged (docs/RELEASES.md)
updated: 2026-12-04
lanes:
  - id: core
    rank: 1
    repo: marccent-theme
    items:
      - {rank: 1, ref: "tasks/marccent-theme/010-orbit-classes-195.md", issue: 195, status: open}
      - {rank: 2, ref: "tasks/marccent-theme/014-vanilla-forms.md", issue: 310, status: open}
      - {rank: 3, ref: "tasks/marccent-theme/015-vanilla-counters.md", issue: 311, status: open}
      - {rank: 4, ref: "tasks/marccent-theme/016-vanilla-disclosure.md", issue: 312, status: open}
      - {rank: 5, ref: "tasks/marccent-theme/018-vanilla-theme-editors.md", issue: 313, status: open}
      - {rank: 6, ref: "tasks/marccent-theme/019-vanilla-visuals.md", issue: 314, status: open}
      - {rank: 7, ref: "tasks/marccent-theme/020-vanilla-effects-rest.md", issue: 315, status: open}
      - {rank: 8, ref: "tasks/marccent-theme/021-remove-react-kit.md", issue: null, status: blocked, blocked_by: "tasks/marccent-theme/020-vanilla-effects-rest.md", note: "waits for 020"}
      - {rank: 9, ref: "tasks/marccent-theme/022-apg-radialmenu-taginput.md", issue: 316, status: blocked, blocked_by: "tasks/marccent-theme/021-remove-react-kit.md", note: "waits for 021"}
      - {rank: 10, ref: "tasks/marccent-theme/024-vanilla-expand-button-narrow.md", issue: null, status: blocked, blocked_by: "needs_marcos: order-024-025", note: "not in VANILLA-MIGRATION order"}
      - {rank: 11, ref: "tasks/marccent-theme/025-vanilla-radial-menu-ring.md", issue: null, status: blocked, blocked_by: "needs_marcos: order-024-025", note: "not in VANILLA-MIGRATION order"}
      - {rank: 12, ref: "tasks/marccent-theme/003-settings-panel-21.md", issue: 21, status: blocked, blocked_by: "tasks/marccent-theme/022-apg-radialmenu-taginput.md", note: "queued behind migration"}
      - {rank: 13, ref: "tasks/marccent-theme/007-cms-outputs-wording.md", issue: 308, status: blocked, blocked_by: "needs_marcos: task-status-007-009", note: "queued behind migration; task file says open"}
      - {rank: 14, ref: "tasks/marccent-theme/008-code-side-terms.md", issue: 309, status: blocked, blocked_by: "tasks/marccent-theme/022-apg-radialmenu-taginput.md", note: "queued behind migration"}
      - {rank: 15, ref: "tasks/marccent-theme/009-css-duplication-tests.md", issue: 198, status: blocked, blocked_by: "needs_marcos: task-status-007-009", note: "queued behind migration; task file says open"}
  - id: chrome
    rank: 2
    repo: marccent-theme
    checks_for: core
    items:
      - {rank: 1, ref: "tasks/chrome/005-slider-pager-cases-pr-321.md", status: open}
      - {rank: 2, ref: "tasks/chrome/007-orbit-clock-atom-cases-pr-349.md", status: open}
      - {rank: 3, ref: "tasks/chrome/008-palettes-toggles-cases-pr-306.md", status: open}
      - {rank: 4, ref: "tasks/chrome/009-card-button-cases-pr-374.md", status: open}
      - {rank: 5, ref: "tasks/chrome/010-sidebar-cases-pr-375.md", status: open}
      - {rank: 6, ref: "tasks/chrome/011-layout-cases-pr-381.md", status: open}
      - {rank: 7, ref: "tasks/chrome/012-blur-goo-cases-pr-382.md", status: open}
      - {rank: 8, ref: "tasks/chrome/013-nav-cases-pr-384.md", status: open}
      - {rank: 9, ref: "tasks/chrome/001-effects-cases-pr-300.md", status: open}
      - {rank: 10, ref: "tasks/chrome/002-forms-cases-pr-278.md", status: open}
      - {rank: 11, ref: "tasks/chrome/003-counters-cases-pr-283.md", status: open}
      - {rank: 12, ref: "tasks/chrome/004-expand-cases-pr-297.md", status: open}
  - id: adapters
    rank: 3
    blocked_by: core            # every adapter item waits while a core item above is open
    items:
      - {rank: 1, repo: marccent-blocks, ref: "tasks/marccent-blocks/001-widgets-t018-on-next-tag.md", status: open, note: "needs the next theme tag"}
      - {rank: 2, repo: marccent-blocks, ref: "tasks/marccent-blocks/002-settings-check-in-ci.md", status: blocked, blocked_by: "lane: core"}
      - {rank: 3, repo: marccent-blocks, ref: "tasks/marccent-blocks/003-orbit-clock-solar-to-patterns.md", status: blocked, blocked_by: "#349", note: "after theme #349 is released"}
      - {rank: 4, repo: marccent-content, ref: "tasks/marccent-content/001-content-61-editor-preview.md", status: blocked, blocked_by: "lane: core"}
      - {rank: 5, repo: marccent-content, ref: "tasks/marccent-content/004-wp-env-e2e-baseline.md", status: blocked, blocked_by: "lane: core"}
      - {rank: 6, repo: marccent-kits, ref: "tasks/marccent-kits/001-pin-theme-tag.md", status: open, note: "needs a theme tag"}
      - {rank: 7, repo: marccent-patterns, ref: "tasks/marccent-patterns/001-pin-theme-tag.md", status: open, note: "needs a theme tag"}
  - id: sites
    rank: 4
    blocked_by: core
    items: []                   # no active sites (docs/SITES.md, docs/projects.json stage: frozen)
  - id: queued-issues
    rank: 5
    repo: marccent-theme
    selector:
      labels_all: ["project: marccent-theme", "1.0"]   # 1.0 milestone
      labels_none: [needs-input, needs-human, agent-running, agent-review, after 1.0, idea]
      order: issue-number-ascending
    note: "Issues with no task. Taken only after every item above is done or blocked."
  - id: post-freeze
    rank: 6                     # lowest priority: taken only when no lane above has an eligible item
    repo: marccent-theme
    merge_gate: after-unfreeze  # PRs are drafts; never merged while freeze is until-1.0
    items:
      - {rank: 1, issue: 387, status: open, note: "shape that takes children"}
      - {rank: 2, issue: 372, status: open, note: "primary and secondary per kind"}
      - {rank: 3, issue: 371, status: open, note: "settings switch per utility group"}
      - {rank: 4, issue: 370, status: open, note: "scroll-animation utility family"}
      - {rank: 5, issue: 369, status: open, note: "group the hovers"}
      - {rank: 6, issue: 357, status: open, note: "wrap JS libraries behind our settings"}
      - {rank: 7, issue: 354, status: open, note: "Parallax child items: moot, Parallax removed 2026-12-16; proposed for closing"}
      - {rank: 8, issue: 353, status: open, note: "egg-shaped Orbit ring"}
      - {rank: 9, issue: 352, status: open, note: "moons on planets"}
      - {rank: 10, issue: 341, status: open, note: "Orbit takes child components"}
      - {rank: 11, issue: 233, status: open, note: "component outputs into form fields"}
      - {rank: 12, issue: 232, status: open, note: "end-user admin panel"}
needs_marcos:                   # the queue stops on these; they show at the top of the queue page under "Needs Marcos"
  - id: queue-format
    ask: "Does agent-queue read the YAML block in docs/PRIORITY.md? Reply yes, or paste the parser file."
    answer: "Reply yes, or paste the parser file, in the project thread."
    blocks: []
  - id: task-status-007-009
    ask: "Tasks 007 (CMS Outputs wording) and 009 (CSS duplication check): stay queued behind the migration (blocked), or open now?"
    answer: "Reply 'blocked' or 'open' for each task."
    blocks: ["tasks/marccent-theme/007-cms-outputs-wording.md", "tasks/marccent-theme/009-css-duplication-tests.md"]
  - id: order-024-025
    ask: "Tasks 024 (Expand button, narrow screens) and 025 (Radial menu ring): add them to the migration order after task 022, or leave them blocked?"
    answer: "Reply 'order' or 'leave'."
    blocks: ["tasks/marccent-theme/024-vanilla-expand-button-narrow.md", "tasks/marccent-theme/025-vanilla-radial-menu-ring.md"]
  - id: migration-012
    ask: "VANILLA-MIGRATION.md lists task 012 as open, but its file says done (PR #268). Confirm it is done, so the doc can be fixed."
    answer: "Reply 'confirm'."
    blocks: []
  - id: post-freeze-drafts
    ask: "Confirm: after-freeze PRs may be opened as drafts now, and merge only after the 1.0.0 release, then rebased."
    answer: "Reply 'yes' or 'no'."
    blocks: []
```

## 3. Format: what each field means

The parser must follow these rules exactly.

- The file has exactly one fenced block tagged `yaml`. Its first line is `format: marccent-priority/1`. A parser that
  reads any other value stops and reports it.
- `freeze`: `until-1.0` or `released`. While it is `until-1.0`, a PR for an item in a lane with `merge_gate: after-unfreeze`
  is opened as a draft and is never merged. Such items are still taken, from the last lane only.
- `lanes`: a list, read top to bottom. A lane with a lower `rank` is taken first. Within a lane, `items` are taken by
  ascending `rank`.
- A lane with `blocked_by: core` means: every item in it is blocked by the first open item of the `core` lane, in rank
  order. The queue page shows that item as the blocker.
- `items[].blocked_by` is required on every item with `status: blocked`. It is one of: `"#N"` (a GitHub issue),
  a path under `docs/` (a task), `"lane: <id>"`, or `"needs_marcos: <id>"`. A blocked item with no `blocked_by` is a
  format error, and the parser reports it.
- `needs_marcos` is a top-level list. Each entry has `id`, `ask`, `answer` and `blocks` (the refs it stops). The queue
  stops on an item only when that item is blocked by its `needs_marcos` id.
- Queue rule: a queue stops on an item only when it is blocked by `needs_marcos` or by another ticket. When another
  ticket blocks it, the queue moves to that blocker and works it (section 1, rule 11).
- `items[].status` is one of `open`, `blocked`, `done`. Only `open` items are taken. Hub changes this field.
- `items[].ref` is a path under `docs/` (for example `tasks/marccent-theme/014-vanilla-forms.md`). The task file's own
  `Status:` line is the source; if the two disagree, the file wins and the parser reports the mismatch.
- `issue` is a GitHub issue number in marccent-theme, or `null` when the task has none.
- `queued-issues.selector` is read as: every open issue in marccent-theme that has all `labels_all`, none of
  `labels_none`, in ascending issue number. Labels are matched exactly, including the spaces in `project: marccent-theme`.
- The `post-freeze` lane is the last lane. Its items are taken only when every lane above has no eligible item. Its
  `merge_gate: after-unfreeze` means: draft PR, no merge until `freeze` is `released`.
- Every value is a plain scalar: numbers, `null`, `open`, `blocked`, or a quoted string. No anchors, no multi-line strings.

## 3b. The queue page: what Marcos sees

The queue page is built from the YAML block. It shows, top to bottom:

1. **Needs Marcos.** One card per `needs_marcos` entry, with its `ask`, its `answer` (how to reply), and each `blocks`
   ref as a link. This section is first on the page and is shown even when it is empty ("Nothing needs you").
2. **Queue.** One row per item, in lane and rank order. Each row shows the ref as a link, its `status`, and its
   `blocked_by`:
   - a blocked row shows **Blocked by #N** (or the task path, or "Needs Marcos: <id>"), as a link;
   - a row blocked by another ticket links to that ticket's row, so Marcos can follow the chain to the first ticket
     with no blocker.
3. **Post-freeze.** The `post-freeze` lane, shown last, marked "after the 1.0.0 release" for merges.

## 4. Open questions for Marcos (to confirm, not blocking)

- Post-freeze PRs: they may be opened now as drafts and are merged only after the unfreeze (1.0.0 released). The one point to confirm: is that right? (Marcos, 2026-12-04: agents may work on them, as the lowest priority.)
- Tasks 007 and 009: the migration doc queues them as blocked, but their task files say `Status: open`. Which is right?
- Tasks 024 and 025 are blocked, but VANILLA-MIGRATION.md does not list them. Where do they go?
- VANILLA-MIGRATION.md still lists task 012 as `open`, but its file says `done` (PR #268). It is treated as done here.
- Whether the queue app takes the YAML format above. The format is simple on purpose; if the queue app needs another
  shape, tell Hub and this file changes in a docs PR.

## 5. Related

- [AGENTS.md](AGENTS.md): who may do what, the merge gate, downstream steps.
- [tasks/README.md](tasks/README.md): the task file format and the "check docs" command.
- [VANILLA-MIGRATION.md](VANILLA-MIGRATION.md): the vanilla JS order and inventory.
- [PRODUCT-LINE.md](PRODUCT-LINE.md): the freeze (section 3), issues (section 8), decisions (section 9).
