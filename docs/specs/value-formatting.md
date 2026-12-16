# Values: one way to write each kind, and one helper for what only the visitor's browser can change

Status: spec, 2026-12-16. Docs only: no code. DECIDED 2026-12-16 (Marcos, decision card): the writer builds values in the HTML (option B of section 8, question 1 and 2). The PRODUCT-LINE.md section 9 line of 2026-12-10 is replaced by that decision in a separate docs PR; the helper is built now, with a freeze exception (Marcos, decision card, 2026-12-16; section 8, question 3). Code builds it from a task file that Hub writes; no code is written in this thread. The open questions are in section 8, and each one needs Marcos's answer before any code task is written (PRODUCT-LINE.md section 9).
Context: Marcos asked for one generic solution for values that are written one way for people and need another form for the browser (phone, email, address, date and time, price, URL, duration), not one helper per case. He chose the direction in section 2 ("lets go with your suggestion", 2026-12-16).
Related: PRODUCT-LINE.md section 4 (rules 1, 4, 6, 7, 11), section 9 (decision 2026-12-10 on `<time datetime>`), tasks 063, 152, 165, 166, issue #776.

## 1. What is wrong today

- Two components do the job of a value: `DateTime` (`components/ui/date-time.js`, React) and `Contact` (`components/ui/contact.js`, React, with a plain-JS twin `core/contact.js` named `watchContact`). Each one is one kind of value. Adding price, duration or URL in the same way would add one more helper each time.
- `DateTime` is React. PRODUCT-LINE.md rule 11 bans React in the theme, so the theme has no working `DateTime` once task 021 runs. Task 152 deletes it. Nothing replaces it. The `marccent-blocks` date block still imports it (section 7).
- The two rules on dates contradict each other. PRODUCT-LINE.md section 9, 2026-12-10, says `DateTime` is "the one way" to show a date. The direction in section 2 below says the writer writes the `<time>` and the theme adds nothing. Both cannot stand. This spec proposes the second, so the 2026-12-10 line must change, and that is Marcos's call (section 8, card 2).

## 2. The direction (agreed in principle, 2026-12-16)

1. **The writer writes both forms in plain HTML.** A phone link is `<a href="tel:+12085550100">(208) 555-0100</a>`. A date is `<time datetime="2026-11-06">Nov 6, 2026</time>`. The writer is the author in the admin, or the WordPress or Django block. The theme adds nothing for these.
2. **Only values the visitor's browser must change get JavaScript.** Those are: a time shown in the visitor's own time zone, and a relative time ("3 days ago") that must stay current. One small generic helper handles them (section 4). It reads a `data-` attribute and uses the built-in `Intl` object. No library, which is the vanilla-only rule (section 4 rule 11).
3. **The helper never parses typed text.** It reads only a machine value the writer wrote (an ISO date in `datetime`, an IANA zone name). That is why no phone or address parser is needed (section 5).

## 3. Kinds: what the writer writes, and whether JavaScript is needed

| Kind | What the writer writes (HTML) | JavaScript? | Theme's part |
|---|---|---|---|
| Phone | `<a href="tel:+CCNUMBER">` with the number as it reads. `href` is E.164: `+` and country code, digits only | No | None, if the writer follows the form. See section 5 |
| Email | `<a href="mailto:name@domain">` | No | None |
| URL | `<a href="https://...">` | No | None |
| Postal address | `<address>` with the text as it reads | No | None (`styles/base/base.css` already sets its style) |
| Date | `<time datetime="2026-11-06">Nov 6, 2026</time>` | No, for a fixed date | None |
| Date range | Two `<time>` elements, the shared words outside them: `Nov <time datetime="2026-11-06">6</time> – <time datetime="2026-11-08">8</time>, 2026` | No | None |
| Date and time, fixed zone | `<time datetime="2026-11-06T18:30:00-07:00">Nov 6, 2026, 6:30 PM</time>` | No | None |
| Date and time, visitor's zone | Same `<time>`, with `data-format="zone"` (section 4) | Yes | Helper |
| Relative time ("3 days ago") | `<time datetime="...">3 days ago</time>`, with `data-format="relative"` | Yes | Helper |
| Duration | `<time datetime="PT2H30M">2 h 30 min</time>` (HTML `time` accepts ISO 8601 durations) | No | None |
| Price | The text as it reads: `$1,200`, with `<data value="1200">` for the machine value | No, unless prices must follow the visitor's currency or locale (open, card 3) | None, unless card 3 says otherwise |
| Other machine value (a code, an ID) | `<data value="...">` | No | None |

Which need JavaScript: only the two visitor-dependent cases (a zone that follows the visitor, and relative time). Everything else is HTML the writer can write, and the theme's markup and CSS style it.

Note on the current code: the server build already renders `date-time` as a plain `<time datetime>` with `Intl` at build time (`scripts/markup-renderers/data.mjs`, lines 269 to 293). So the writer-side form exists already. The React component is only needed for the two visitor-dependent cases.

## 4. The one helper (proposal, not built)

Markup:

```html
<time data-component="format" data-format="zone" datetime="2026-11-06T18:30:00Z" data-zone="auto">Nov 6, 2026, 11:30 AM</time>
<time data-component="format" data-format="relative" datetime="2026-11-03T12:00:00Z">3 days ago</time>
```

- The text inside the element is the writer's fallback. With no JavaScript, or before it runs, the page shows that text. This keeps the no-JS rule (the layout is correct without JavaScript).
- `datetime` is the ISO value. It is never parsed from the visible text.
- `data-format`: `zone` (the date and time in another zone, with `data-zone`) or `relative` (from now, `Intl.RelativeTimeFormat`).
- `data-zone`: an IANA name such as `America/Boise`, or `auto` for the visitor's own zone. Default when missing: `UTC`.
- `data-show` (for `zone` only): `date`, `date-time` or `time`, the same choices DateTime has today (`components/ui/date-time.js`, `STYLES`).
- `data-locale`: optional, default the page's `lang`.
- A date alone (`2026-11-06`) is always its own day. It is never shifted by a zone (same rule as `dateOnly` in `date-time.js`).
- A range that follows the visitor's zone is not in this list. Ranges stay writer-written (open, card 1).

Setup: one vanilla file in `core/`, wired with `define('format', ...)` in `core/components.js` (the way `watchContact` is wired). The file reads the attributes, writes the Intl text into the element, and sets nothing else. It has no timers except the one `relative` needs, which refreshes once a minute and stops with the page.

Size and cost: one file in `core/`, one case per format in `markup/cases.json`, one reference entry, one Playwright spec, one unit test for the Intl call with a fixed `now`. The React file `components/ui/date-time.js` is removed only after this helper merges (section 6).

Freeze note (PRODUCT-LINE.md section 3): a new component is a new feature, so it is frozen until 1.0. Building the helper before 1.0 needs a freeze exception, as Scene had (card 3). Writing the spec and the rule change does not.

## 5. Contact: what `watchContact` does, and the conflicts

What it does (`core/contact.js`): on each `<a>` it rewrites the `href`. `tel:` keeps the digits and a leading `+`, and `mailto:` is trimmed. Its own comment says why: the reference markup has no `kind` or `value` attribute, so the kind is read from the href's scheme, and the setup makes a hand-written href match what the component builds.

Its e2e spec (`tests/e2e/contact-setup.spec.mjs`) also says it covers "an element added to the page after it loads". So it is there for links written by hand after the page is built. Nothing in `docs/` states a reason beyond that. The coordinator's note said the same.

Conflicts, stated plainly:

1. **The two renderers disagree.** For the value `+1 (208) 555-0100`:
   - Server, `scripts/markup-renderers/data.mjs` line 300: `tel:` plus `replace(/\D/g, '')`, which drops the `+`, so `tel:12085550100`.
   - Client, `core/contact.js` `phoneDigits`: keeps the `+`, so `tel:+12085550100`.
   The same value gets two hrefs, depending on whether JavaScript ran. One of them is wrong for a number with a country code. The unit test covers the `+` case (`tests/unit/contact.test.mjs`) and the server path has no such test. This must be fixed in whichever way card 1 decides.
2. **The real limit is the country code, not the stripping.** Stripping non-digits is reliable (it is a regex with a unit test). What no parser can know is the country code: `(208) 555-0100` becomes `2085550100`, which dials a US number only from the US. So the writer must type the number with `+1`. That is why this spec puts the rule on the writer, and not on a parser.
3. **PRODUCT-LINE.md rule 7 names "links built from a field" as a component's work** (Contact line, T-027). Under section 2 the link is built by the writer, so rule 7's wording must change to match, or the rule keeps a component the spec removes.

Removal list if `watchContact` goes (section 2 direction; the Contact component is removed by task 166 in any case). Found by grep on 2026-12-16 on the `master` head `61bab0f`, command: `grep -rn -i "contact" .` on marccent-theme (minus CHANGELOG, node_modules, dist), and `grep -rln "watchContact\|core/contact\|data-component=\"contact\"\|'contact'\|\"contact\"" ../marccent-*` on the sibling repos. The removal task re-runs both and names every hit it touches.

- marccent-theme, the setup:
  - `core/contact.js` (delete)
  - `core/components.js` lines 14 (import) and 233 to 234 (comment and `define('contact', watchContact)`) (delete)
  - `tests/unit/contact.test.mjs` (delete)
  - `tests/e2e/contact-setup.spec.mjs` (delete)
- marccent-theme, the component (only if card 1 also removes Contact; task 166 removes the React file):
  - `markup/cases.json` key `contact`, `markup/reference.json` key `contact`, `markup/settings.json` key `Contact`, `tests/e2e/contact.spec.mjs`
- marccent-theme, the server render (kept under option B, the writer's form; it is the one that must stay correct):
  - `scripts/markup-renderers/data.mjs` lines 296 to 302 and 330; `scripts/markup-renderers/README.md` line 29
- marccent-theme, docs to update (not delete):
  - `docs/PRODUCT-LINE.md` lines 158 and 263 (Contact line); `docs/SITE-BUILD.md` line 87; `docs/PATTERNS.md` line 201; `docs/TICKETS.md` T-027 (a record, keep)
- marccent-theme, false hits (no change): `components/ui/button.js` line 37 (a `/contact` link example); `styles/base/base.css` line 70 (`address` style)
- marccent-blocks (read in the removal task, not yet read here): `src/blocks/contact/block.json`, `src/blocks/contact/index.js`, `inc/markup.php`, `tools/markup-render.php`, `tools/settings-map.json`, `tools/upgrade.test.js`, `settings-upgrade.json`, `src/blocks/dock/index.js`, `src/blocks/form/block.json` (the last two may use the word only as a field name)
- marccent-wp: `tools/patterns.js`; `patterns/contact.php` (named in `docs/PATTERN-LIBRARY.md` line 24, not matched by the quote-based grep: the removal scan must also grep `contact` without quotes)
- marccent-kits: `kits/local-business/kit.cjs`, `dist/local-business.json` (built output, check whether it is tracked)
- django-marccent: `tests/markup-reference.json` (frozen project, PRODUCT-LINE.md section 9: no work unless Marcos asks; a note only)

## 6. DateTime: what happens to it

`components/ui/date-time.js` is React only. It has no `core/` twin. So deleting it with task 152 removes the only implementation of a date in the theme.

Proposed order, core first (AGENTS.md "work flows downstream"):

1. Marcos decides card 2 (the rule). The 2026-12-10 line in PRODUCT-LINE.md section 9 is then replaced.
2. The helper in section 4 is built (after 1.0, or with a freeze exception: card 3).
3. Task 063 (`<time datetime>` on the calendar and events, issue #776) is rewritten to match: the writer writes the `<time>`, and the helper is used only for zone and relative.
4. Task 152's DateTime step runs only after 2 and 3 are merged, and runs the removal process (AGENTS.md, PR #869): every use listed, every file named, an orphan scan after.
5. Downstream: `marccent-blocks` (the date block and its island) moves to the writer form first. Its island imports `marccent-theme/components/ui/date-time` (`src/runtime/islands/date.js`), so it must change before the React file goes. Then `marccent-content` is checked: `inc/hours.php` writes its own times with `wp_date` in UTC; it does not use DateTime, but it is a second formatter for times, and it should be named in the decision on card 2.

DateTime removal list, found by grep on 2026-12-16 (`grep -rln "date-time\|DateTime\|datetime"` on the sibling repos, and `grep -rn "date-time\|DateTime" .` on the theme):

- marccent-theme: `components/ui/date-time.js` (delete, step 4); `scripts/markup-renderers/data.mjs` lines 4, 269 to 293, 329 (the build's writer form: keep, fix the stale path `components/widgets/date-time.js` in its comment); `markup/cases.json` key `date-time`, `markup/reference.json` key `date-time`, `markup/settings.json` line 21 (the DateTime entry); `tests/e2e/date-time.spec.mjs`; `docs/REACT-CLASSIFICATION.md` (its row); `docs/PRODUCT-LINE.md` line 345 (the rule); tasks 063, 079, 152, 165 and issue #776 (follow the new rule)
- marccent-blocks: `src/runtime/islands/date.js` (imports the React file: must change first), `src/blocks/date/render.php`, `src/blocks/date/index.js`, `assets/editor-extras.js`, `tools/settings-map.json` (maps `date` to `DateTime`)
- marccent-content: `inc/hours.php` (not a DateTime user; a second time formatter, see step 5)
- django-marccent: built bundles under `marccent/static/marccent/chunks/` (generated output, frozen project: a note only)

## 7. What this spec does not do

- It does not change a rule. The 2026-12-10 line and rule 7's wording change only with Marcos's OK (AGENTS.md, gate item 5: a rule change is never merged without his OK).
- It does not delete anything. Removal is a later task with its own removal process.
- It does not build the helper. That is a code task for Code, and it is frozen until 1.0 unless card 3 says otherwise.

## 8. Open questions (each is a decision card for Marcos)

1. **Contact** (section 5): (A) keep `watchContact`, and first make the server and the client agree on `+`; (B) drop `watchContact`; the writer writes the final `href` (E.164 for phones), and the blocks' Contact block keeps writing its own. Recommendation: B, because the writer rule already needs it and the setup is the only place where two renderers disagree. Card 1 blocks the Contact removal list.
2. **The 2026-12-10 date rule** (section 1): (A) keep "DateTime is the one way" and keep the React file as the one way (it cannot run without React, so this needs a vanilla port first); (B) the writer writes `<time datetime>` for fixed dates, and the helper covers only zone and relative time. Recommendation: B. It needs Marcos's OK, since it changes a rule.
3. **The helper's timing**: (A) build it after 1.0 (no freeze exception; the blocks and the calendar wait); (B) build it now with a freeze exception, as Scene had. Recommendation: A, unless the calendar and the blocks date block must ship before 1.0. The delete of the React file waits for the helper in either case.
4. **Price** (section 3): (A) writer's text only (no JavaScript); (B) the helper also formats a price in the visitor's currency or locale. Recommendation: A, because no page today asks for a visitor's currency. It is a one-line answer, and it decides whether Price (task 132, `components/ui/price.js`) needs any JavaScript.

## 9. Checks this spec relies on (output of the commands, 2026-12-16)

- `git rev-list --left-right --count origin/master...HEAD` printed `0 0` (the branch is at `master`).
- `grep -rn -i "contact"` over the theme, and `grep -rln "date-time\|DateTime\|datetime"` over the sibling repos: the hits in sections 5 and 6.
- `sed -n 296,303p scripts/markup-renderers/data.mjs`: the server phone href drops `+` (section 5, conflict 1).
- `tests/unit/contact.test.mjs` line 16: `contactHref('tel: +1 208 555 0100 ')` expects `tel:+12085550100` (the client keeps `+`).
- `head -25 ../marccent-blocks/src/runtime/islands/date.js`: the island imports `marccent-theme/components/ui/date-time`.
- Not run: `npm test`, `npm run markup`, `npm run conformance`. This is a docs-only change; the removal task runs them.
