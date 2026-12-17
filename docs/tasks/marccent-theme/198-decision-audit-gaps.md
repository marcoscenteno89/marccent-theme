# Task 198: Close the decision gaps found by the 2026-12-16 audit (theme side)

Status: open
Issue: see the issue linked from this file's PR (Code label)
Owner: Code (marccent-theme); the business items are for the business role (see "Not for Code")
Why: the 2026-12-16 audit found decisions that were recorded but not carried into a task or a rule on master. Each item below has to end up in a file on master.

## Steps
1. docs/PRODUCT-LINE.md section 9 and docs/AGENTS.md: write the decision-card rule as a rule. Text: "Every decision card option carries its full explanation: what the option is, what happens if it is chosen, and why it matters. Marcos breaks flow to ask otherwise." (Marcos, 2026-12-13.) Put it in AGENTS.md under the decision-card section; cite the date.
2. docs/AGENTS.md: confirm the "ask once" rule (Marcos, 2026-12-13: when he asks to remove or finish something, ask once whether to process it now; if yes, finish in the same flow). It came in with PR #872 (merged). Check the wording is in AGENTS.md. If it is not, add it with the date.
3. Personal files rule (Marcos, 2026-12-13): personal files never go in any repo; personal guides live in ~/app/personal/docs/ (WSL, no git). Write it in docs/AGENTS.md next to the file rules. The repo must not contain personal guides; the scan is `git ls-files | grep -i personal`, and it must list nothing.
4. The decision log, docs/DECISIONS-OPEN.md in marccent-company (moved from marccent-theme): each row whose status is "not recorded" or "none" gets the real status after steps 1 to 3 (cite the line or PR). Do not change any other row.

## Not for Code (business role; Hub will raise these with the coordinator)
- Cash cap $200 a month, split between fixed costs and both tracks (2026-12-13).
- 90-day go-to-market clock starts at the 1.0 release (2026-12-13).
- No freeze exception for selling before 1.0 (2026-12-13).
- Spanish page: weeks 7 to 12 (2026-12-13).
- Two-track go-to-market, #804 (draft) and #805 (open).
- R2 for media with a return-to-local script; Kamatera on the lowest plan (2026-12-10). Recorded in the PRODUCT-LINE log only.

## Pass / Fail
- PASS: steps 1 to 4 are on master; `git grep -n -i "personal" -- docs/AGENTS.md` shows the rule; DECISIONS-OPEN has no "not recorded" row for a rule that now exists.
- FAIL: a rule that Marcos decided is missing after the PR merges. Stop and report which one.

## Give to
Give to: Code in marccent-theme (queue) for steps 1 to 4. Business items: Marcos, through the business role.
