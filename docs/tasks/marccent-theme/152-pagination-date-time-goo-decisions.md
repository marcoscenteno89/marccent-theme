# Task 152: Pagination, DateTime and Goo — follow the open vanilla PRs, decide Goo
Status: open (hold lifted 2026-12-14 by Hub after Marcos chose the event name marccent:pick; Pagination waits on PR #620 with the edit in step 0, DateTime waits on task 165)
Repo: marccent-theme
Issue: #221
Blocked by: PR #620 (task 030.5, vanilla click for pagination, core/pagination.js) after its step 0 edit, and task 165 (carry gauge, radar, contact and date-time from PR #641). PR #641 is closed only after Marcos types "close #641".
Needs Marcos: none (Goo decided 2026-12-14: rename Goo to blur; see tasks 155 to 157). components/ui/goo.js exports Goo (settings entry: no settings). core/components.js has `goo-digit` (GooDigit, part of the clock's flip face). Is Goo a component on the public list or only the internal filter used by GooDigit? Options: (a) it is public: port it as define('goo') and keep the entry, (b) it is internal: move its SVG filter to lib or core and drop the Goo entry from settings (a removal, so it needs an issue and the removal process).
Branch base: master
Give to: Code in marccent-theme (Pagination and DateTime, after #620 and #641 merge); Marcos (Goo decision)

## Steps
0. Pagination event (decided by Marcos 2026-12-14, card tap, relayed by the coordinator): Pagination fires `marccent:pick` with detail `{ page }`, the same name step-bar.js uses. Code edits PR #620 on its own branch (PR #620's head branch is agentq/issue-614: Code makes the edit there, Hub does not push it): in core/pagination.js change `marccent:page` to `marccent:pick` and keep the detail `{ page }`. Then run `npm run markup -- --check`, `npm run build`, `npm test`, and the pagination case. Hub merges #620 under the gate.
1. Pagination: after PR #620 merges (with step 0), delete components/ui/pagination.js. Removal scan first: `grep -rn "pagination\|Pagination" components lib core scripts tests markup docs`.
2. DateTime: NOT deleted (Marcos, 2026-12-16: "keep datetime"). Its vanilla port is task 165, and the React file goes in task 021 after that port merges, with the removal process in `docs/specs/value-formatting.md` section 5. Nothing in this task.
3. Goo: decided (rename to blur). Do not do it here: tasks 155 (delete old Blur), 156 (Goo renamed to blur, hover-goo kept as alias) and 157 (goo-digit to blur-digit) do it, in that order. Nothing in this task.
4. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases` after each deletion.
