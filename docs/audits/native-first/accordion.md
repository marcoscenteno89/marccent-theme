MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details

# Native-HTML audit: Accordion (no JS left)
Task: 192. Also checked on MDN (loaded, 200): `summary` (https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/summary) and `::details-content` (https://developer.mozilla.org/en-US/docs/Web/CSS/::details-content). Head: 559ce9da2e56e10b032db0bd384283e99fb7cb9f. Date: 2026-12-24.

## Searched
Files read: `markup/settings.json` (Accordion, AccordionItem), `markup/cases.json` (the accordion block, one case), `markup/reference.json` (accordion entry, line 586), `scripts/markup-renderers/overlays.mjs` (the Accordion renderer, lines 132-141; the only JS that builds Accordion markup), `styles/base/animations.css` (Accordion open and close, lines 6-18, 209-210), `styles/base/base.css` (caret, lines 134-137), `core/close-menus.js`, `core/components.js`, `docs/SUPPORT-MATRIX.md`.

Not on master: `components/ui/accordion.js` (the React Accordion). Task 141 (PR #1024, commit f79d8bd9) deleted it. Its last version (`git show f79d8bd9^:components/ui/accordion.js`) had a `name` from `useId()` for each Accordion and a `multiple` prop that dropped the `name`. Its replacement is the renderer above, which uses a fixed name.

No plain-JS file for Accordion exists on master: `ls core lib server scripts | grep -i accordion` prints nothing. The task names `components/ui/accordion.js`, which is gone (see above). The step 2 grep was run on the JS that mentions details or Accordion:
```
$ grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/close-menus.js core/components.js scripts/markup-renderers/overlays.mjs | grep -i "details\|accordion\|summary\|open"
core/close-menus.js:3:  el?.querySelectorAll('details[open]').forEach(d => d.removeAttribute('open'));
core/close-menus.js:21: * to close a panel the site opened as well). Returns a function that stops.
core/close-menus.js:37:    root()?.querySelectorAll('details[open]').forEach(d => {
core/close-menus.js:50:  const openOnHover = (event) => {
core/close-menus.js:73:  const keepOpen = (event) => {
core/components.js:79:    listen(panel, 'beforetoggle', (e) => e.newState === 'open' && place()),
scripts/markup-renderers/overlays.mjs:135:const accordion = (f) => {
scripts/markup-renderers/overlays.mjs:137:  const items = f.items.map((item, i) => `<details data-component="accordion-item" name="id-1"${i === defaultOpen ? ' open=""' : ''}>`
```
(Hits in `core/close-menus.js` and `core/components.js` are for Menu dropdowns and Popover, not Accordion. They are listed under "Not JS or not Accordion" below.)

`grep -rn "Accordion" core components styles markup 2>&1 | head -80` (output):
```
ugrep: warning: components: No such file or directory
core/settings-panel.js:78: * @param {string|Object} component - Its name in markup/settings.json ("Accordion"), or its entry.
styles/base/animations.css:6:/* ACCORDION OPEN / CLOSE (Accordion in components/ui/accordion.js).
markup/settings.json:2:  "Accordion": {"kind": "component", "admin": ["rows"], "settings": {"open": {"type": "number", "about": "Which item starts open (from 0; -1: none)", "default": 0, "sanitize": "number"}, "multiple": {"type": "boolean", "about": "Several open at once", "default": false, "sanitize": "boolean"}, "content": {"type": "content", "about": "Its Accordion items, or a Loop of them", "sanitize": "html"}}, "version": 1},
markup/settings.json:3:  "AccordionItem": {"kind": "component", "parent": "Accordion", "admin": [], "settings": {"header": {"type": "text", "about": "The line that opens it", "sanitize": "text", "validate": "required"}, "content": {"type": "content", "about": "What it shows when open", "sanitize": "html"}}, "version": 1},
```

Other grep for "accordion" in scripts (output, `grep -rn accordion scripts/markup-renderers/*.mjs scripts/*.mjs`): `overlays.mjs:3` (comment, names `accordion.js` as removed), `overlays.mjs:132` (section comment, names `components/ui/accordion.js` as removed), `overlays.mjs:135`, `overlays.mjs:137`, `overlays.mjs:140-141`, `overlays.mjs:285` (`accordion,` in the export list).

Other checks run:
- `grep -n "accordion" styles/base/animations.css`: lines 6, 11, 13, 18, 209 (CSS only, see "Not JS").
- `markup/cases.json` accordion block (lines 535-553): one case, "the first open, one at a time", with `open: 0` and `multiple: false`. No case sets `multiple: true`.
- `closeAll` / `closeMenus` callers (`grep -rn "closeAll\|closeMenus(" core lib scripts`): `core/components.js:90` calls `closeMenus` only for `define('menu', ...)`. `core/index.js:46` only exports `closeAll`. No Accordion path calls them.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `scripts/markup-renderers/overlays.mjs:136` defaultOpen | Reads the `open` setting (default 0) and writes `open=""` on that item at build time | yes | `open` attribute on `<details>` (MDN: shows the details when present; open or close by setting or removing it) | support: unclear | n/a. The browser shows the item; the build only writes the attribute. |
| `scripts/markup-renderers/overlays.mjs:137` name | Writes `name="id-1"` on every item, so the items form one group and opening one closes the others | yes | `name` attribute on `<details>` (MDN: items with the same name form a group, only one open; "without scripting") | support: unclear | n/a. The grouping is done by the browser. The value `id-1` is fixed (see Changes). |
| `scripts/markup-renderers/overlays.mjs:135` multiple (not read) | The renderer does not read `multiple`, so `name` is always set. The setting `multiple` ("Several open at once") has no effect on the output | yes | Omit the `name` attribute: details with no name open independently | support: unclear | n/a. This is a gap, not a need for JS (see Changes). |
| `scripts/markup-renderers/overlays.mjs:138` header | Escapes `item.header` and writes it inside `<summary>` | no | none | n/a | Escaping runs at build time in JS. HTML has no template or escape step. |
| `scripts/markup-renderers/overlays.mjs:138` content | Writes `item.content` into `<div class="pad-sm border-top">` without escaping (it is sanitized in settings) | no | none | n/a | Build-time string work. HTML has no template step. |
| `scripts/markup-renderers/overlays.mjs:140-141` wrapper | Builds the `class` string and the wrapper `<div data-component="accordion">` | no | none | n/a | Class names are the theme's; the markup is a string at build time. |
| Open and close (click, Space, Enter on the summary) | No handler on master. The browser toggles `open` | yes | `<summary>` inside `<details>` (MDN: clicking the summary toggles the details; focusing and pressing Space opens or closes it) | support: unclear | n/a. No JS to replace. |

## Not JS or not Accordion (grep hits, no row above)
- `core/settings-panel.js:78`: a comment that names the setting "Accordion". Not JS behavior.
- `styles/base/animations.css:6-7`: a comment that names `components/ui/accordion.js` (deleted). The rules below it are CSS: `.accordion { interpolate-size: allow-keywords }`, `.accordion > details::details-content` (height from 0 to auto), `.accordion > details[open]::details-content`. These are native CSS, not JS. Their support is unclear (not in SUPPORT-MATRIX; MDN `::details-content` is "Baseline 2025: newly available" per the page).
- `styles/base/animations.css:209-210`: reduced-motion rule. CSS.
- `styles/base/base.css:134-137`: the `.caret` class on `<summary>`, which hides the browser's marker in WebKit. CSS.
- `core/close-menus.js:3,37`: `details[open]` in the Menu's close functions. Called only for `menu` (`core/components.js:90`). Not Accordion.
- `core/components.js:79`: `beforetoggle` on a popover panel. Popover, not Accordion.
- `scripts/markup-renderers/overlays.mjs:3` and `:132`: comments naming the deleted file (listed under Changes).

## Changes
Proposals only. No code is changed by this audit.
- `scripts/markup-renderers/overlays.mjs:137`: `name="id-1"` on every item (one fixed group for every Accordion on a page; by the `name` rule, every `<details>` with the same name is one group, so a second Accordion on a page would close the first one's items) → write `name` only when `multiple` is false, with a name made per Accordion (the markup pipeline numbers ids as `id-1`, `id-2`…; see `scripts/markup.mjs:19-23`). Blocked on Open question 2.
- `scripts/markup-renderers/overlays.mjs:135-141`: `multiple` is not read → read `f.multiple` and omit `name` when it is true, so `multiple` works as its setting says (markup/settings.json:2). Same change as the bullet above; Open question 2.
- `scripts/markup-renderers/overlays.mjs:3` and `:132`: comments naming `components/ui/accordion.js` as removed → comments only; no code change. Name the renderer and the markup instead.
- `styles/base/animations.css:6`: comment naming `components/ui/accordion.js` → comment only; name `markup/settings.json` (Accordion) and `<details>` instead.

## JS still needed
- None in the browser. Open and close, the one-open group (`name`) and the keyboard are the browser's; no handler on master does any of them (grep above).
- `scripts/markup-renderers/overlays.mjs:135-141`: the Accordion renderer runs at build time in `scripts/markup.mjs`, not in the browser. Native cannot: HTML has no loop over `items` and no way to read the settings `open` and `multiple`. This is build tooling, and it stays until the markup is written another way (not proposed here).

## Open for Marcos
1. **Support (every `yes` row):** `docs/SUPPORT-MATRIX.md` lists no browser feature. Its only browser fact is that tests run in Chromium (Part 1, line 16), and Firefox and Safari are pending Q1 (issue #744). So `details`, `summary`, the `name` attribute, `open` and the CSS `::details-content`, `interpolate-size` and `content-visibility` are all `support: unclear`. MDN's per-browser version tables were not in the text fetched, so no version is stated here. Question: should the matrix list these features (and as which browsers), so these rows can be decided? Not decided here.
2. **`multiple` and the shared name (Changes, first two bullets):** the setting `multiple` is ignored, and every Accordion on a page shares `name="id-1"`. The only case in `markup/cases.json` uses `multiple: false`, so no test covers the setting. Question: should the two Changes above be made as a `code` issue in marccent-theme? Options: (a) yes, both; (b) yes for the per-Accordion name only; (c) no, keep the renderer as it is. Recommendation: (a), because the setting in `markup/settings.json` promises the behavior and the fixed name breaks a page with two Accordions. This is Marcos's call.
