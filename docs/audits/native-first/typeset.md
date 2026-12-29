MDN page checked: https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap-style
# Native-HTML audit: Typeset
Task: 189 (issue #1521). Other MDN pages checked (2026-12-29, each loaded, status from the page): https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap ; https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/sup ; https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-position ; https://developer.mozilla.org/en-US/docs/Web/API/TreeWalker ; https://developer.mozilla.org/en-US/docs/Web/API/Element/closest ; https://developer.mozilla.org/en-US/docs/Web/CSS/white-space
Head: b6c30aff146d19f756c8b6869011a7c2e7694717 (master). Date: 2026-12-29.

MDN status used in this audit (read 2026-12-29): `text-wrap-style` Baseline 2024, newly available since October 2024; `text-wrap` widely available since March 2024; `<sup>` widely available since July 2015; `font-variant-position` widely available since September 2023; `TreeWalker` widely available since July 2015; `Element.closest()` widely available since April 2017; `white-space` widely available since July 2015.

Scope: the JS of Typeset on master is `core/typeset.js` (the rules) and the hook in `core/components.js:367-368`. The server ports `server/typeset.php` and `server/typeset.py` are not JS and are named only where a change would reach them.

## Searched

Files named in task 189 that are not on master (written here, search continued): `components/ui/typeset.js` (not on master: `components/` holds only `canvas`), and `styles/components/` has no Typeset stylesheet (no `typeset.css` in that folder; the folder's files are listed by `ls styles/components`). The Typeset styles that exist are the raised-text rules in `styles/base/base.css:71-74` (CSS, not JS).

Command: `grep -rn "Typeset" core components styles markup | head -80`
```
core/components.js:367:// Typeset: the text inside set the way print sets it (core/typeset.js), once.
core/typeset.js:10: * { sup, className } parts; Typeset (components/ui/typeset.js) renders them in React, typesetElement() in the page
markup/settings.json:83:  "Typeset": {"kind": "component", "admin": ["theme"], "settings": {"as": {"type": "text", "about": "The element: p, h2, li…", "default": "span", "sanitize": "text"}, "content": {"type": "content", "about": "*   other elements: give those their own Typeset)", "sanitize": "html", "validate": "required"}, "widow": {"type": "boolean", "about": "Keep the last two words together (default: for a p or a heading)", "sanitize": "boolean"}}, "version": 1}
```

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/typeset.js`
```
24:const characters = (text) => text
29:  .replace(/\((tm|r|sm|c)\)/gi, (m) => MARKS[m.toLowerCase()])
33:  .replace(new RegExp(`(\\d[\\d,.]*) ?(${ LENGTHS })([23])(?![\\p{L}\\d])`, 'gu'), (m, n, unit, p) => `${ n }${ NBSP }${ unit }${ POWERS[p] }`)
39:const noWidow = (text) => text.replace(/ (\S{1,12}[^\S ]*)$/u, `${ NBSP }$1`);
46:const typesetParts = (text, { widow = false } = {}) => {
70:const typesetElement = (el) => {
72:    acceptNode: (n) => (n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
76:  texts.forEach((node, i) => {
79:    node.replaceWith(...parts.map((p) => {
```

No `addEventListener`, `setTimeout` or `setInterval` in `core/typeset.js`: Typeset has no handler and no timer. It runs once per element.

Other Typeset files on master (not JS of the component, or tests of the same rules): `markup/typeset.json`, `scripts/typeset.mjs` (writes `markup/typeset.json`), `server/typeset.php`, `server/typeset.py`, `tests/e2e/typeset.spec.mjs`, `core/index.js:47` (export).

Not a JS piece: `core/typeset.js:9` says hyphens are left alone (phone numbers, dates and codes use them). There is no hyphenation in Typeset, so the MDN `hyphens` page gives no row.

## Table
Every grep hit above is a row here, or is named under "Not JS" below. Line numbers are of `core/typeset.js` unless marked.

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/typeset.js:24 (characters, the chain of replaces at :25-34) | Runs the character rules below on the text | no | none | n/a | The chain is the rules; each rule has its own row below. |
| core/typeset.js:25 | `...` becomes `…` | no | none | n/a | Typed text is changed; HTML and CSS have no rule that changes the author's text. An author could write `&hellip;`, but that is markup, not what they type. CSS `content` only adds text. |
| core/typeset.js:26 | `10--20` becomes `10–20` (en dash, ranges with digits) | no | none | n/a | Same: no element or attribute turns typed `--` into a dash. |
| core/typeset.js:27 | `word--word` becomes `word–word` (en dash) | no | none | n/a | Same as line 26. |
| core/typeset.js:28 | ` -- ` becomes ` — ` (em dash, a break) | no | none | n/a | Same: typed text only. |
| core/typeset.js:29 | `(tm)`, `(r)`, `(sm)`, `(c)` become ™ ® ℠ © | no | none | n/a | Typed text only; no HTML form turns a typed mark into a symbol. |
| core/typeset.js:30-32 | `6'2"` becomes `6′2″`; `12"` becomes `12″`; `3'` becomes `3′` (primes after a number) | no | none | n/a | Typed quote marks become prime characters; no native rule for that. |
| core/typeset.js:33 | `m2`, `ft3`, `cm2` after a number become `m²`, `ft³` (one-character powers) | no | none | n/a | The typed text becomes a character. Native `<sup>` would need the author to write `m<sup>2</sup>` by hand, which is the markup the rule removes. |
| core/typeset.js:34 | A number and its unit (`10 kg`, `72 °F`) get a no-break space between them (U+00A0) | no | none | n/a | `white-space: nowrap` and `&nbsp;` need markup around or inside the text. The author types a space; JS writes the no-break space. |
| core/typeset.js:39 (noWidow, used at :48) | Joins the last two words of a paragraph or heading with a no-break space (`widow` setting) | partly | `text-wrap: pretty` (`text-wrap-style`), MDN Baseline 2024, newly available | unclear (see Open for Marcos) | `pretty` only avoids a short last line. It does not keep the last two words together, which the `widow` setting promises. The no-break space is also written into the text, and the server ports copy the rule. |
| core/typeset.js:46 (typesetParts, the `widow` option at :48) | Sets the text, then splits it into strings and `{ sup }` parts | no | none | n/a | Its output is a list of parts for the DOM write at :76-86. The split is the rule set above, not a native feature. |
| core/typeset.js:51-58 | Ordinals (`1st`, `2nd`) and marks (™ ® ℠) are wrapped in `<sup>` | partly | `<sup>` element (already used: the JS creates it at :81) | unclear (see Open for Marcos) | The element is native; JS chooses which text to raise. `font-variant-position: super` would still need the letters wrapped, and an author cannot wrap them while typing. |
| core/typeset.js:70 (typesetElement) | Entry point: runs once on an element | no | none | n/a | The run is the once-per-element hook at core/components.js:368 (row below). |
| core/typeset.js:71-73 (walker, and the SKIP test at :72) | Walks the text nodes of the element and skips code, pre, kbd, samp, script, style, textarea, sup, sub, `.no-typeset` and `[contenteditable]` (SKIP at :63) | partly | `TreeWalker` (the walk) and `Element.closest()` (the SKIP test). Both are native DOM APIs, already in use. | unclear (see Open for Marcos) | CSS selectors cannot reach text nodes, so the walk stays. The SKIP list is ours and is JS. |
| core/typeset.js:76 (texts.forEach) | Goes over the text nodes, with the last one getting `widow` | no | none | n/a | Order and the "last text" test are our rule; native has no form for it. |
| core/typeset.js:78 (early return when nothing changed) | Skips a text node that needs no change | no | none | n/a | A speed skip with no native form. |
| core/typeset.js:79-85 (replaceWith, parts.map, createElement at :81) | Replaces each text node with its parts, and creates `<sup>` for raised parts | no | none | n/a | Native HTML is static: markup cannot rewrite a text node after it is parsed. Setting the text at load needs a DOM write. |
| core/components.js:368 | `define('typeset', ...)`: the markup engine runs `typesetElement()` once on each `data-component="typeset"` | no | none | n/a | Native HTML has no hook that runs text rewriting on page load for a named component. The engine is the hook. |

Not JS (no row): `core/typeset.js:13-15` (comments and the `NBSP`, `UNITS`, `LENGTHS`, `POWERS`, `MARKS` constants) and `core/typeset.js:89` (the export). Constants hold the rule data for the rows above.

## Changes
- core/typeset.js:36-39 and :46-48 (the `widow` rule): now joins the last two words with a no-break space. Replacement if Marcos decides the rule changes: CSS `text-wrap: pretty` (`text-wrap-style`) on the Typeset element. This is a behavior change (the two-word promise goes), and its support is unclear (row above). A change would also reach `server/typeset.php`, `server/typeset.py` and the widow cases in `markup/typeset.json`, which copy the rule.
- No change for the other rows: their native answer is "no", or the element is already native (`<sup>` at core/typeset.js:81-83 and the TreeWalker and `closest()` calls at :71-73).

## JS still needed
- core/typeset.js:25-34: the typed-text rules (ellipsis, dashes, marks, primes, powers, unit no-break spaces). Native cannot: it changes text the author types, and HTML and CSS do not do that.
- core/typeset.js:51-58: choosing which text to raise (ordinals and marks). Native cannot: it needs the typed text, and the `<sup>` element is already used for the raise.
- core/typeset.js:63 and :71-73: the SKIP list and the walk over text nodes. Native cannot: CSS does not reach text nodes, so the list and the walk are JS.
- core/typeset.js:76-86: writing the set text into the page. Native cannot: markup is static and cannot rewrite a text node after parsing.
- core/components.js:368: the once-per-element run. Native cannot: no HTML hook runs text rewriting on load for a named component.
- core/typeset.js:39 (widow): stays as JS until Marcos decides on the change above. Native cannot keep the last two words together (`text-wrap: pretty` does not promise it).

## Open for Marcos
- support: unclear, the widow row (core/typeset.js:39): is `text-wrap-style` (MDN: Baseline 2024, newly available) supported in every browser in SUPPORT-MATRIX? The matrix lists no browser features (Part 1: only Chromium is run in CI; Firefox and Safari are declared but not checked). Not decided here.
- support: unclear, the ordinals row (core/typeset.js:51-58): is `<sup>` (MDN: widely available since July 2015) covered by the matrix? Not listed there. Not decided here.
- support: unclear, the walk row (core/typeset.js:71-73): are `TreeWalker` (MDN: widely available since July 2015) and `Element.closest()` (MDN: widely available since April 2017) covered by the matrix? Not listed there. Not decided here.
- Decision needed for the Changes list: keep the two-word `widow` promise (no change), or change it to `text-wrap: pretty`?
