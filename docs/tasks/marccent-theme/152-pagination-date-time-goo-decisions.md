# Task 152: Pagination, DateTime and Goo — follow the open vanilla PRs, decide Goo
Status: open (waiting on open PRs; Goo needs a decision)
Repo: marccent-theme
Issue: #221
Blocked by: PR #620 (task 030.5, vanilla click for pagination, core/pagination.js) and PR #641 (task 030, vanilla twins for gauge, radar, pagination, contact, date-time), with master merged in by PR #917.
Needs Marcos: none (Goo decided 2026-12-14: rename Goo to blur; see tasks 155 to 157). components/ui/goo.js exports Goo (settings entry: no settings). core/components.js has `goo-digit` (GooDigit, part of the clock's flip face). Is Goo a component on the public list or only the internal filter used by GooDigit? Options: (a) it is public: port it as define('goo') and keep the entry, (b) it is internal: move its SVG filter to lib or core and drop the Goo entry from settings (a removal, so it needs an issue and the removal process).
Branch base: master
Give to: Code in marccent-theme (Pagination and DateTime, after #620 and #641 merge); Marcos (Goo decision)

## Steps
1. Pagination: after PR #620 merges, delete components/ui/pagination.js. Removal scan first: `grep -rn "pagination\|Pagination" components lib core scripts tests markup docs`.
2. DateTime: after PR #641 merges (it covers task 079 and 030.4), delete components/ui/date-time.js. Removal scan: `grep -rn "date-time\|DateTime" components lib core scripts tests markup docs`.
3. Goo: decided (rename to blur). Do not do it here: tasks 155 (delete old Blur), 156 (Goo renamed to blur, hover-goo kept as alias) and 157 (goo-digit to blur-digit) do it, in that order. Nothing in this task.
4. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases` after each deletion.
