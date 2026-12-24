# Task 165: carry gauge, radar, contact and date-time from PR #641 onto master (the pagination part is #620's)
Status: open
Repo: marccent-theme
Issue: none yet (Hub opens one with label `code`, `project: marccent-theme`, when this file merges)
Branch base: master (after PR #620 is merged, so Pagination is not repeated here)
Blocked by: none for gauge, radar and date-time. Contact is NOT part of this task (see Contact below).
Needs Marcos: none

## Decision (Marcos, 2026-12-16)
DateTime STAYS as a component, ported to plain JS. It outputs a native `<time datetime="ISO">` element. JS adds the formats, the visitor's time zone, relative time, ranges and single parts (docs/specs/value-formatting.md). This follows rule 13: native HTML first, JS for what HTML lacks, both together. There is no separate formatter helper: task 179 is folded in here. Options beyond the port go to #1068 (fix after the port). Do not remove DateTime anywhere in this task.
Give to: Code in marccent-theme
Refs #221, #607

## Why
PR #641 (task 030, part of #607) has five parts. Its pagination part duplicates PR #620, which is the original (opened 2026-12-08 00:25 UTC; #641 was opened at 01:22). Per the duplicate rule, #620 is kept and #641's unique parts are carried. Marcos types "close #641" after this task is merged; Hub does not close #641 without that.

## Contact: removed from this task (decided 2026-12-16)
Marcos decided "Writer builds values in the HTML": phone and email links are final tel: and mailto: links written by the writer and the server renderer, so no plain-JS contact setup is carried. The removal is task 197 (issue #1079). Do not copy #641's `core/contact.js`, do not add a `contact` define(), and do not touch `watchContact`.

## What to carry (plain-JS setups already written in PR #641; read them on its head before copying)
1. **gauge** (`core/gauge.js`): the dial's `--gauge-value` follows `aria-valuenow` over `aria-valuemax`, through `core/ring.js` `fraction`.
2. **radar** (`core/radar.js`) — DECIDED (Marcos, 2026-12-17, card): add `data-maximum="100"` to the svg ONLY. Do NOT take PR #641's viewBox change (-12 -6 124 112) or its moved Support and NPS label anchors: they clip labels at 1280 px. the shape and the labels are drawn from the values (`core/ring.js` `angle` and `polar`). React adds `data-maximum` to the svg; that markup change comes with it.
3. **date-time** (`core/date-time.js`): the date-time setup from #641, with two changes. (a) It reads the contract in `docs/specs/value-formatting.md` section 4: the value is the element's `datetime`, options are `data-show`, `data-time-zone` and `data-end`, and the server render (`scripts/markup-renderers/data.mjs`) writes the same. (b) The element is a native `<time datetime>`. Fixes #1068 in the port. Marcos ruled on 2026-12-16 that the missing single parts and the visitor's zone are bugs in DateTime. Add these in this task: (i) single parts `data-show` with the values `year`, `month`, `weekday` and `day`, each rendering only that part of the date (JS renders it; the element stays `<time datetime="ISO">`); (ii) `data-time-zone="auto"` shows the visitor's own zone (JS reads it in the browser; before JS runs the server shows UTC). Marcos decided (2026-12-17, typed "165 year, month, weekday, day"): all four single parts are IN: year, month, weekday and day. The relative refresh is not in this task (it stays in #1068 as a separate item). Each new option needs a case on the cases page (light and dark, 375, 768, 1280) and a Playwright check.

Not carried: pagination (`core/pagination.js` in #641), which #620 owns.

## Steps
1. From master, create a branch. Copy the core files for gauge, radar and date-time from PR #641's head (`gh api repos/marcoscenteno89/marccent-theme/pulls/641/files --paginate` lists them; read each one's full content from the head commit), and the `define()` lines for `gauge`, `radar`, `date-time` in `core/components.js`. Do not copy `core/pagination.js` or any pagination line.
2. Copy the `markup/reference.json` changes for gauge, radar and date-time only; do not copy any contact markup. Run `npm run markup` and check that the diff is the four components and nothing else.
3. Do not delete any React file in this task. The React `components/ui/radar.js`, `contact.js` and `date-time.js` are deleted by their removal tasks (`date-time.js` by task 152 step 2, after this task merges; `radar.js` by the removal task in 154; `contact.js` by task 166; the plain-JS Contact is removed by task 197, not by this task).
4. Run `npm run markup -- --check`, `npm run build`, `npm test`, `npm run conformance`, `npm run cases`. Paste each last line into the PR body.
5. Playwright (no login) on the cases page at 375, 768 and 1280 px, light and dark, for each of the three cases: axe serious and critical pass, zero console errors, the component renders (no spinner). Record the output in the PR body.
6. Open the PR with `Refs #221, #607`. Do not merge; Hub merges under the gate.

## Done when
The three setups (gauge, radar, date-time) are on master through this PR, the checks in steps 4 and 5 pass, and the PR body says that #641's pagination part is not carried because #620 owns it.

## Status (moved 2026-12-24)

Status moved from the removed VANILLA-MIGRATION.md (2026-12-24): radar's React file is gone (PR #1184, data-maximum only). Gauge (core/gauge.js) and pagination (core/pagination.js) exist. Date-time's native <time> output is in #1074, still open. Stays open until #1074 merges.
