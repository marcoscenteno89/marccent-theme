# Dates and times: DateTime stays, and it writes a native `<time>`

Status: spec, 2026-12-16. This replaces the first version (merged as #1063), which proposed dropping DateTime. Marcos reversed that in the project thread on 2026-12-16: "keep datetime, and use `<time>` to output the result". Marcos's rule for this case: use HTML and JavaScript together, each for what it does best.
Freeze: Marcos ruled on 2026-12-16 that the options in section 3 marked BUG are a bug in DateTime, not a new option and not a freeze exception (PRODUCT-LINE.md section 9, same date). They are fixed as a bug. The port (section 5, step 1) is allowed now.
Related: PRODUCT-LINE.md section 9 (2026-12-10: DateTime is the one way to show a date, and it writes `<time datetime="ISO">`), task 063 (issue #776), task 165 (issue #1010), task 152, task 021.

## 1. The rule

- Every date or time the page shows is `DateTime`. Nothing else formats a date or time.
- DateTime's only output is a native `<time>` element with the ISO value in `datetime`. HTML carries the machine value and the element. JavaScript adds what HTML cannot do: formatting for a locale, a visitor's own time zone, relative time, a range merged into one line, and single parts.
- Phones, emails, URLs and addresses are not dates. They are unchanged: the writer writes the HTML (decided 2026-12-16: "Writer builds values in the HTML").

## 2. The output

```html
<time data-component="date-time" datetime="2026-11-06T18:30:00-07:00" data-show="date-time" data-time-zone="America/Boise">Nov 6, 2026, 6:30 PM</time>
```

- The text inside is the result. Without JavaScript, the text is what the writer or the build wrote, so the page is right without it.
- A range is a `<span data-component="date-time">` holding one `<time>` per end, with the words both ends share between them as plain text.

## 3. Options

| Option | Output (example, value 2026-11-06T18:30:00Z) | JavaScript? | Status |
|---|---|---|---|
| `show="date"` | Nov 6, 2026 | Only for a zone other than UTC | Exists |
| `show="date-time"` | Nov 6, 2026, 6:30 PM | Only for a zone other than UTC | Exists |
| `show="time"` | 6:30 PM | Only for a zone other than UTC | Exists |
| `show="relative"` | 3 days ago (refreshed each minute, `title` = full date) | Yes | Exists |
| `end="…"` (range) | Nov 6 – 8, 2026 | Yes (formatRangeToParts) | Exists |
| `timeZone="America/Boise"` | the zone's own time | Yes | Exists (default stays UTC) |
| `timeZone="auto"` | the visitor's own zone | Yes | BUG (Marcos, 2026-12-16) |
| `show="year"` | 2026 | Yes | BUG (Marcos, 2026-12-16) |
| `show="month"` | November | Yes | BUG (Marcos, 2026-12-16) |
| `show="weekday"` | Friday | Yes | BUG (Marcos, 2026-12-16) |
| `show="day"` | 6 | Yes | BUG (Marcos, 2026-12-16) |

- The default `timeZone` stays `UTC`. Today nothing reads the visitor's zone, and this spec does not change that default.
- A date alone (`2026-11-06`) is its own day in every zone, as today.
- `locale` stays as it is (`en-US` by default).
- A single part can also be written as plain HTML with no script, if the writer wants a fixed value: `<time datetime="2026">2026</time>`. DateTime is still the one way on the page, so use it when the part is set by a field.

## 4. Markup contract: one mismatch to fix

- The closed PR #641 setup (`core/date-time.js`, head cb62c2e, read 2026-12-16) reads `data-value`, `data-show`, `data-locale`, `data-time-zone`, `data-end` and `data-now`, and sets the text of the element.
- The server render (`scripts/markup-renderers/data.mjs`, lines 269 to 293) writes `dateTime` and `data-component` only. It writes no `data-value`, no `data-show`, no zone.
- So a server-built page and the setup do not agree. The fix (proposed, part of task 165): one contract. The machine value is `datetime`. Options are `data-show`, `data-time-zone` and `data-end`. The setup reads `datetime` for the value, and the server render writes the same attributes. The React file is only the old form, removed by task 021.

## 5. Order of work (core first)

1. **Task 165 (exists, vanilla port):** port DateTime to `core/` using the #641 setup, with the section 4 contract. It outputs `<time datetime>`. It adds no new option. Allowed now.
2. **Task 152 (DateTime step):** no delete. The React file stays until step 4.
3. **Bug fix (section 3, BUG):** one task after step 1 merges. Marcos ruled it a bug, not a new option.
4. **Task 021:** deletes `components/ui/date-time.js` after step 1 merges (rule 11: no React in the theme). Removal process first (PRODUCT-LINE, AGENTS.md): every use listed, every file named, an orphan scan after. Known uses on 2026-12-16 of `grep -rn "date-time\|DateTime" components lib core scripts tests markup docs` and `grep -rln "date-time\|DateTime\|datetime" ../marccent-blocks` (run the same on the other repos when the task runs):
   - marccent-theme: `components/ui/date-time.js`; `scripts/markup-renderers/data.mjs` (keep: it is the build's output; fix its stale path comment `components/widgets/date-time.js`); `markup/cases.json` and `markup/reference.json` key `date-time` (keep); `markup/settings.json` `DateTime` entry (keep); `tests/e2e/date-time.spec.mjs` (keep); `docs/REACT-CLASSIFICATION.md` row (update the row).
   - marccent-blocks: `src/runtime/islands/date.js` imports `marccent-theme/components/ui/date-time`. It must move to the vanilla setup before task 021 merges (core first: its task waits for 165). Also `src/blocks/date/render.php`, `src/blocks/date/index.js`, `assets/editor-extras.js`, `tools/settings-map.json` (maps `date` to `DateTime`): read in the removal task.
   - marccent-content: `inc/hours.php` formats times with `wp_date` in UTC. It is not a DateTime user. It is a second time formatter: list it in the removal task and decide with Marcos whether it moves to DateTime.
   - django-marccent: built bundles only (frozen, PRODUCT-LINE section 9): a note.

## 6. Ruling (Marcos, 2026-12-16)

He chose "now" on the card and wrote: "it is not an exception, this is a bug". So the auto zone and single parts are a bug fix to DateTime, done now, with no freeze exception. Rule 1 lists "option" as new work, so this ruling is a judgement on DateTime's existing job, and it is written down in PRODUCT-LINE section 9.

## 7. Not decided here

- Contact (`core/contact.js`, `watchContact`): the phone and email rule is decided (the writer writes the href). Whether `watchContact` is removed is still open. The removal list and the server/client `+` conflict are in this spec's first version, commit f8e5a68 (`git show f8e5a68:docs/specs/value-formatting.md`), section 5.
- Price: no decision. The price rule (writer text, no script) is in the first version, section 3.

## 8. Checks behind this spec (2026-12-16)

- `gh api repos/marcoscenteno89/marccent-theme/pulls/641/files` listed `core/date-time.js` and `components/ui/date-time.js` on the closed PR.
- `gh api repos/marcoscenteno89/marccent-theme/contents/core/date-time.js?ref=cb62c2ea9fc8b57062b1394c4517b58aad20fe63` read the setup (the attributes in section 4).
- `sed -n 269,293p scripts/markup-renderers/data.mjs` showed the server markup (section 4).
- Not run: `npm test` (docs only). Task 165's checks run when it is built.
