MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
# Native-HTML audit: Accordion (no JS left)
Task: 192. MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details (fetched with curl, HTTP 200, 2026-12-29; the page says "Widely available"; its `name` attribute section says grouped `<details>` "only one ... can be open at a time", "without scripting"). Head: 78e98c716044ecd9c6bae8868ae10ff1495668a5. Date: 2026-12-29.

## Searched
Read (no change): `markup/settings.json` (Accordion, AccordionItem); `markup/cases.json` (`accordion`: one case, "the first open, one at a time", `open: 0`, `multiple: false`; no accordion case sets `multiple: true`); `scripts/markup-renderers/overlays.mjs` (the renderer, lines 142-151, and its export at line 288); `styles/base/animations.css` (lines 6-18 and 214-218); `styles/base/base.css` (lines 134-137, `.caret`); `docs/SUPPORT-MATRIX.md`.

Not on master (written as the task asks, no change made):
- `components/ui/accordion.js`: deleted by task 141 (PR #1024). The renderer's own comment says so (overlays.mjs:1-3 and :142).
- `styles/components/` has no accordion file. `ls styles/components | grep -i acc` prints nothing. The Accordion CSS is in `styles/base/animations.css` and `styles/base/base.css`.
- `markup/reference.json`: has an accordion entry, which is read as a reference only and not audited as JS.

Step 2 grep, as the task gives it (`grep -rn "Accordion" core components styles markup | head -80`; `components` does not exist on master, so grep prints no error for it here, the output is complete):
```
core/settings-panel.js:81: * @param {string|Object} component - Its name in markup/settings.json ("Accordion"), or its entry.
styles/base/animations.css:6:/* ACCORDION OPEN / CLOSE (Accordion in components/ui/accordion.js).
markup/settings.json:2:  "Accordion": {"kind": "component", "admin": ["rows"], "settings": {"open": {"type": "number", "about": "Which item starts open (from 0; -1: none)", "default": 0, "sanitize": "number"}, "multiple": {"type": "boolean", "about": "Several open at once", "default": false, "sanitize": "boolean"}, "content": {"type": "content", "about": "Its Accordion items, or a Loop of them", "sanitize": "html"}}, "version": 1},
markup/settings.json:3:  "AccordionItem": {"kind": "component", "parent": "Accordion", "admin": [], "settings": {"header": {"type": "text", "about": "The line that opens it", "sanitize": "text", "validate": "required"}, "content": {"type": "content", "about": "What it shows when open", "sanitize": "html"}}, "version": 1},
```

Extra grep, all JS (`grep -rn -i "accordion" core lib server scripts tests --include=*.js --include=*.mjs`), output as run on 2026-12-29 (cut at 160 characters per line for this page):
```
core/settings-panel.js:81: * @param {string|Object} component - Its name in markup/settings.json ("Accordion"), or its entry.
tests/unit/settings-fields.test.mjs:18,19,28,29,31 (Accordion settings-field tests)
scripts/markup-renderers/overlays.mjs:3 (comment, names accordion.js as removed)
scripts/markup-renderers/overlays.mjs:142 (section comment, names components/ui/accordion.js as removed)
scripts/markup-renderers/overlays.mjs:144 (comment)
scripts/markup-renderers/overlays.mjs:145, :146, :147, :150, :151 (the renderer; the markup written is on :147 and :151)
scripts/markup-renderers/overlays.mjs:288 (export list)
tests/e2e/settings-panel.spec.mjs:2,65,66,90,113,114,124 (SettingsPanel browser tests for Accordion)
tests/e2e/accordion.spec.mjs:1,5,7,8,9,10 (the component's browser test)
```
No hit in `core/`, `lib/` or `server/` is an Accordion handler: the only `core/` hit is the comment at `core/settings-panel.js:81`.

Browser JS check, `grep -rn "details" core/*.js`:
```
core/close-menus.js:1,3,9,18,37 (Menu dropdowns; closeMenus is called only for the menu, core/components.js:94)
core/components.js:22 (comment)
core/calendar.js:24,96,98,106,117 (the Calendar's own details panel)
```
None is Accordion.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `scripts/markup-renderers/overlays.mjs:146` `defaultOpen` | Reads `f.open` (default 0, from `markup/settings.json`) and writes `open=""` on that item at build time | yes | `open` attribute on `<details>` (MDN: "add the Boolean open attribute" to start open) | support: unclear | n/a in the browser. The choice of which item is written is build-time (see "JS still needed"). |
| `scripts/markup-renderers/overlays.mjs:147` `name="id-1"` | Writes the same literal `name` on every item, so the items form one group and opening one closes the others | yes | `name` attribute on `<details>` (MDN: same `name` = one group, "only one ... can be open at a time", "without scripting") | support: unclear | n/a. Grouping is the browser's. The literal value is the problem (see "Changes"). |
| `scripts/markup-renderers/overlays.mjs:145-151` `multiple` (not read) | The renderer never reads `f.multiple`, so `name` is always set and the setting "Several open at once" (`markup/settings.json:2`) has no effect | yes | Omit the `name` attribute: `<details>` without a name open and close independently (MDN, `name` section) | support: unclear | n/a. It is a gap in the renderer, not a need for JS. |
| Open and close on click, or Enter/Space on the `<summary>` | No handler on master (no `addEventListener` or `data-component="accordion"` code anywhere in `core/`, `lib/`, `server/`). The browser toggles `open` | yes | `<summary>` inside `<details>` (MDN: clicking the summary toggles the details; it is keyboard-operable) | support: unclear | n/a. Nothing to replace. The browser test `tests/e2e/accordion.spec.mjs` checks Enter and Space in the browser. |
| `scripts/markup-renderers/overlays.mjs:148` `esc(item.header)` | Escapes the header text and writes it inside `<summary>` at build time | no | none | n/a | HTML has no escape or template step; this runs in the build. |
| `scripts/markup-renderers/overlays.mjs:149` `item.content` | Writes the content into `<div class="pad-sm border-top">` at build time, not escaped (it is sanitized by the settings, `"sanitize": "html"`) | no | none | n/a | HTML has no template step. |
| `scripts/markup-renderers/overlays.mjs:150-151` wrapper and classes | Builds the `class` string with `cx(...)` and the wrapper `<div data-component="accordion">` | no | none | n/a | Build-time string work. |

Not JS (CSS, no row above; listed so no grep hit is missing):
- `styles/base/animations.css:6-7`: a comment naming the deleted `components/ui/accordion.js`.
- `styles/base/animations.css:11`: `.accordion { interpolate-size: allow-keywords; }`.
- `styles/base/animations.css:13-18`: `.accordion > details::details-content` (height 0 to auto) and `[open]`. Native CSS: the open and close slide is done by the browser with no JS. Support: not in SUPPORT-MATRIX. Not decided here.
- `styles/base/animations.css:217-218`: reduced-motion rule. CSS.
- `styles/base/base.css:134-137`: `.caret` on `<summary>` (hides the WebKit marker, rotates the `::after` when `[open]`). CSS.
- `styles/hovers.css:558`: a comment naming an accordion row. CSS.
- `core/settings-panel.js:81`: a comment naming the setting. Not JS behavior.
- `core/close-menus.js`, `core/components.js:79`, `core/calendar.js`: `details` and popover code for Menu, Popover and Calendar. Not Accordion.

## Changes
Proposals only. No code is changed by this audit.
- `scripts/markup-renderers/overlays.mjs:147`: `name="id-1"` is the same literal on every item of every Accordion → give each Accordion its own name, and omit `name` when `multiple` is true. Inferred, not run in a browser: MDN groups every `<details>` with the same `name`, so a second Accordion on the same page would share the group and opening an item in one would close the other one's open item. The renderer's `name` value is a literal string; I did not check whether `scripts/markup.mjs` rewrites `name` attributes. Blocked on Open question 2.
- `scripts/markup-renderers/overlays.mjs:145-151`: `f.multiple` is not read → read it, and omit `name` when it is true, so the setting does what `markup/settings.json:2` says. Same change as the bullet above. Blocked on Open question 2.
- `scripts/markup-renderers/overlays.mjs:1-3` and `:142`: comments naming `components/ui/accordion.js` as the component's home → comments only: name the renderer and `markup/settings.json` (Accordion) instead.
- `styles/base/animations.css:6`: comment naming `components/ui/accordion.js` → comment only: name the `<details>` element and `markup/settings.json` (Accordion) instead.

## JS still needed
- None in the browser. Open and close, the one-open group (`name`) and the keyboard are the browser's. No handler on master does any of them (grep above).
- `scripts/markup-renderers/overlays.mjs:145-151`: the Accordion renderer. It runs at build time (in `scripts/markup.mjs`), not in the page. Native cannot: HTML has no loop over `items`, and no way to read the settings `open` and `multiple` into the markup. Build tooling only; it stays unless the markup is written another way (not proposed here).

## Open for Marcos
1. **Support (every `yes` row):** `docs/SUPPORT-MATRIX.md` lists no browser feature. Its only browser facts are: tests run in Chromium only (Part 1, "Browser in automated tests"), and Firefox and Safari are pending Q1 (issue #744). So `details`, `summary`, `open`, the `name` attribute and the CSS `::details-content` and `interpolate-size` are all `support: unclear`. Question: should the matrix list these features, and for which browsers, so these rows can be decided? Not decided here.
2. **`multiple` and the shared `name` (Changes, first two bullets):** the setting `multiple` has no effect, and every Accordion on a page shares `name="id-1"`. No accordion case sets `multiple: true` (`markup/cases.json`), and `tests/e2e/accordion.spec.mjs` checks one-open only for the first Accordion on `/#accordion`. Question: should the two changes be made as one `code` issue in marccent-theme? Options: (a) both, (b) the per-Accordion name only, (c) neither. Recommendation: (a). The setting in `markup/settings.json` promises the behavior, and the fixed name breaks a page with two Accordions (inferred from MDN, not run). This is Marcos's call.
