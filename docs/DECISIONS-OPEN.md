# Decision register (open and executed)
Every decision Marcos makes gets one line here, and one ticket. Status is checked on master, not remembered: **executed** means the change is merged and visible on master; **open** means it is not yet. Update the line in the same PR that executes it. Label `decision` marks the ticket. Last checked: 2026-12-13 (Hub).

| Date | Decision (Marcos) | Carried by | Status on master (checked 2026-12-13) |
|---|---|---|---|
| 2026-12-16 | Native HTML first for every component: the browser's element, attribute or API comes first, JS only for what it cannot do (Marcos: "take full advantage of what html and js have to offer") | PRODUCT-LINE section 4 rule 13, AGENTS "Native HTML first"; audits in docs/audits/native-first/, Form first (task 178) | **OPEN.** Rule text waits for Marcos's OK on a decision card before the docs PR merges. No ticket yet. |
| 2026-12-10 | Drop Graph: "get rid of it" (reiterated 2026-12-13) | task 064, #754, #868; PR #858 | **EXECUTED.** Checked 2026-12-16: `components/visuals/graph.js` and `core/graph.js` are gone from master. Audit 2026-12-16. |
| 2026-12-13 | Dropped component: its related tickets go too; removal process (scan before and after) | AGENTS ("REMOVAL PROCESS"), PR #869 | **EXECUTED.** The process is on master in docs/AGENTS.md (checked 2026-12-16). Each removal still needs its own task. |
| 2026-12-16 | Contact: "Writer builds values in the HTML". Phone and email are final tel: and mailto: links written by the writer and the server renderer; no script rewrites them | task 197 (issue #1079, removes core/contact.js and watchContact); task 165 no longer carries Contact | **OPEN.** Decided; task 197 not yet executed on master. Task 165 Contact part removed in this PR. |
| 2026-12-13 | Every decision card option carries the full explanation: what it is, what happens if chosen, why it matters | none yet | **OPEN.** Not written in any docs file. |
| 2026-12-13 | Cash cap: $200 per month before the first client, split between fixed costs and both tracks | none | **OPEN.** Not recorded on master. |
| 2026-12-13 | 90-day go-to-market clock starts at the 1.0 release (Day 1) | none (docs/processes/new-site-launch.md says "first 90 days" but not the start) | **OPEN.** Not recorded as a rule. |
| 2026-12-13 | No freeze exception for selling before 1.0 (only audits and proposals) | none | **OPEN.** Not recorded. |
| 2026-12-13 | Spanish page: weeks 7 to 12 | none | **OPEN.** Not recorded. |
| 2026-12-13 | Two-track go-to-market: no niche other than small business; local and remote strategies kept separate | #804 (draft), #805 (business admin, open) | **OPEN.** #804 is a draft; nothing on master. |
| 2026-12-13 | Personal files never go in any repo: his guides, anything about him, live in ~/app/personal/docs/ | #855 closed without merge; the rule is not written | **OPEN.** Rule not on master. |
| 2026-12-13 | When Marcos asks to remove or complete something, ask him once whether to process it right then; if yes, finish it in the same flow without asking again | AGENTS, PR #872 | **OPEN.** Not on master until #872 merges. |
| 2026-12-11 | All animations live in `styles/base/animations.css` | PRODUCT-LINE rule (section 4), #838 | **EXECUTED.** File exists on master. |
| 2026-12-09 | All hovers live in `styles/hovers.css`; no per-component hover CSS | PRODUCT-LINE, #482 closed, task 059 | **EXECUTED.** File exists on master. |
| 2026-12-11 | Children rule: one content setting for containers | PRODUCT-LINE rule 12, #825 | **EXECUTED.** Merged 64a2ee0. |
| 2026-12-11 | Canvas (scene) is in 1.0 before the unfreeze (freeze exception) | docs/specs/scene.md (#840), tasks 101-107, #834 | **OPEN.** Spec on master; implementation #834 is open and gated (task 110). |
| 2026-12-10 | Default modes are named `basic` and `cta` | PRODUCT-LINE log, #372 | **OPEN.** Named in the log; implementation tracked in #372. |
| 2026-12-10 | Ring helper is in before 1.0 | #604 | **EXECUTED.** Merged f337771. |
| 2026-12-14 | Removing React goes before 1.0 (no release with React attached); Orbit released from Marcos's hold | AGENTS.md "Removing React goes before 1.0", PRODUCT-LINE 3 and 9, task 138 | **EXECUTED on master** when task 138 merges; the rule itself is in this PR. |
| 2026-12-06 | Stop committing `dist/` | AGENTS (CI builds it), #657 | **EXECUTED.** `dist/` is not in git on master. |
| 2026-12-07 | Close #302, #312, #319, #471 | closed | **EXECUTED.** All closed. |
| 2026-12-07 | #446 and #447 stay closed (the 12-06 close stands; the 12-07 "keep" is superseded) | replaced by tasks 074, 075, 076 (#445, #452, #779) | **EXECUTED.** Both closed. |

Chain follow-ups closed by title and reopened on 2026-12-13 (#529, #546, #553, #513, #531, #552, #516, #536, #556, #530, #540, #548) are tracked as cases C1-C12 in task 097 (#802). Not a Marcos decision; listed so the trail is complete.
