# Task 178: the generic value helper (`data-component="format"`), a freeze exception
Status: open
Repo: marccent-theme
Issue: none yet (Hub opens one with label `code`, `project: marccent-theme`, milestone 1.0, when this file merges)
Branch base: master (this PR stacks on PR #1063, which adds docs/specs/value-formatting.md; merge #1063 first)
Give to: Code in marccent-theme
Blocked by: #1063 (the spec file must be on master)
Needs Marcos: none
Refs #221

## Goal
Build one small vanilla helper for the two values a visitor's browser must change: a time shown in the visitor's own zone, and a relative time ("3 days ago"). Nothing else. Everything else is written by the writer in plain HTML (spec section 3).

## Freeze exception
PRODUCT-LINE.md section 9, Decisions, 2026-12-16: built now, before 1.0 (Marcos, decision card, 2026-12-16: "Now, with a freeze exception"). Do not extend it beyond the two cases below.

## Files
- NEW `core/format.js` (plain JS, no React, no library, no imports from `components/`)
- `core/components.js`: add the import and `define('format', formatValue)` next to the other defines (the way `watchContact` is wired at lines 14 and 233-234)
- `markup/settings.json`: add a `Format` entry (kind `component`, admin `[]`, settings below, version 1), in the same style as the `DateTime` entry (line 21)
- `markup/cases.json` and `markup/reference.json`: a `format` key with one case per mode (see Exact steps)
- `tests/unit/format.test.mjs` (NEW): the Intl output with a fixed `now`
- `tests/e2e/format.spec.mjs` (NEW): the cases page at three widths, as the other component specs do (`checkComponent("format")`)
- Do NOT touch `components/ui/date-time.js`, `core/contact.js`, or any other file. Their removal is a later task.

## Exact steps
1. Read `docs/specs/value-formatting.md` sections 2, 4 and 5. Read `core/contact.js` for the shape of a vanilla setup (one exported function, no timers unless needed).
2. Write `core/format.js`. It exports `formatValue(el)` and does exactly this, for each `<time data-component="format">`:
   a. `data-format="zone"`: read `datetime` (ISO). Read `data-zone` (IANA name, or `auto` = the visitor's zone via `Intl.DateTimeFormat().resolvedOptions().timeZone`; missing = `UTC`). Read `data-show` (`date`, `date-time` or `time`; missing = `date`). Set `el.textContent` to `new Intl.DateTimeFormat(locale, { ...STYLE[show], timeZone }).format(new Date(datetime))`, where STYLE is `date: {dateStyle:'medium'}`, `date-time: {dateStyle:'medium', timeStyle:'short'}`, `time: {timeStyle:'short'}`. `locale` = `data-locale` or `el.lang` or `en-US`.
   b. A date alone (`YYYY-MM-DD`, matched by `/^\d{4}-\d{2}-\d{2}$/`) always uses `timeZone: 'UTC'`, whatever `data-zone` says.
   c. `data-format="relative"`: read `datetime`. Set `el.textContent` to `new Intl.RelativeTimeFormat(locale, {numeric:'auto'}).format(n, unit)`, with the unit and n from the same UNITS table as `components/ui/date-time.js` (year, month, week, day, hour, minute, second; 31536000, 2592000, 604800, 86400, 3600, 60, 1 seconds). Use `Math.round`. Set `el.title` to the zone-style full date (medium) of the same moment.
   d. Refresh the relative text once a minute with one `setInterval` per page, not per element, and stop it when the page is unloaded. No other timers.
   e. Never parse the visible text. Read only `datetime` and the `data-` attributes. If `datetime` is missing or invalid (`Number.isNaN(new Date(x).getTime())`), leave the element's text unchanged.
   f. Ranges (two ends) are out of scope. Do not add them.
3. Wire it in `core/components.js` as in Files.
4. Add the `Format` settings entry to `markup/settings.json`: `value` (text, ISO, required), `zone` (text, default `UTC`), `show` (choices `date`,`date-time`,`time`, default `date`), `locale` (text, default `en-US`), `format` (choices `zone`,`relative`, required). Every setting has a `sanitize` and, where required, `validate`, as in the `DateTime` entry.
5. Add the cases. In `markup/cases.json` under `"format"`: (i) a fixed date `2026-11-06` with show date; (ii) a zone case `2026-11-06T18:30:00Z` with zone `America/Boise` and show `date-time`; (iii) a relative case `2026-11-03T12:00:00Z`. The fallback text inside each element is the writer's text (the server writes it). Run `npm run markup` to write `markup/reference.json`.
6. Tests: `tests/unit/format.test.mjs` checks (a) a zone case with a fixed datetime and zone gives the expected text, (b) a date-only value ignores `data-zone`, (c) relative with a fixed now gives `"3 days ago"`-style text, (d) an invalid `datetime` leaves the text alone. The e2e spec mirrors `tests/e2e/date-time.spec.mjs`.
7. Run the checks below and paste the output into the PR body.

## Checks
- `npm run build`
- `npm test` (includes unit, conformance and markup)
- `npm run markup -- --check`
- `npm run cases`, then the format case on the cases page, at 375, 768 and 1280 wide, light and dark
- `git grep -n "data-component=\"format\"" -- core markup tests` shows the element in the cases, reference and tests

## Done when
1. All checks above pass, with the output pasted in the PR body.
2. The only new behavior is the two cases in step 2 (a and c). No other element is changed.
3. The PR body says `Refs #221` and names the freeze exception it relies on.

## Notes
- Do not remove `components/ui/date-time.js` or `core/contact.js` here. Their removal is a later task, after the writer rule (spec section 6). Hub writes it.
- The writer's text is the fallback, so the element is correct without JavaScript.
