MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table

# Native-HTML audit: DataTable
Task: 181. Also checked on MDN (all loaded, 200): output, data, input/search, th, aria-sort, nav, hidden. Head: f9801e89ee2ded0d4345925c6799ee87fd471c72. Date: 2026-12-24.

## Searched
Files read: `core/data-table.js` (the DataTable's JS, 214 lines), `styles/components/table.css`, `markup/settings.json`, `docs/SUPPORT-MATRIX.md`, `core/pagination.js` (the pager, read only for what DataTable calls).

Not on master: `components/ui/data-table.js`. The task names it, and the header comments of `core/data-table.js` and `styles/components/table.css` point to it. `docs/BEHAVIOR-TAG.md:54` says it was deleted in PR #934 (2026-12-14, task 125). The JS audited is `core/data-table.js`.

`grep -rn "DataTable" core components styles markup 2>&1 | head -80` (output):
```
ugrep: warning: components: No such file or directory
core/data-table.js:2: * DataTable's rules (components/ui/data-table.js), shared with the plain-JS engine: filter, sort and page rows. The
core/data-table.js:119: * dataTable: DataTable's behavior on its server-rendered markup, for the plain-JS engine: a
styles/components/form.css:9:  min-height: 44px; /* touch target at 375 px (rule 16): inputs, selects and the search box of a DataTable */
styles/components/table.css:2:/* TABLE (DataTable in components/ui/data-table.js, or any <table class="table">).
markup/settings.json:24:  "DataTable": {"kind": "component", "admin": ["rows"], "settings": {"columns": {"type": "text", "sanitize": "text"}, "label": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "pageSize": {"type": "number", "about": "Rows per page; 0 shows them all", "default": 10, "sanitize": "number"}, "search": {"type": "boolean", "about": "The filter box", "default": true, "sanitize": "boolean"}}, "version": 1},
```

Step 2 grep (`grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/data-table.js`) (output):
```
9:const asNumber = (value) => {
25:const compareValues = (a, b) => {
45:const nextSort = (sort, key) => {
56:const ariaSort = (sort, key) => {
64:const sortIcon = (sort, key) => {
76: * @param {(row: any, key: string) => any} opts.value - A row's value for a column.
80:const tableRows = (rows, { query = '', value, keys, sort }) => {
84:    out = out.filter((row) => keys.some((key) => String(value(row, key) ?? '').toLowerCase().includes(q)));
89:    out.sort((a, b) => sign * compareValues(value(a, sort.key), value(b, sort.key)));
95:const rangeText = (page, pageSize, total) => {
105:const make = (tag, className, attrs = {}) => {
123: * function that stops.
125: * @returns {() => void}
127:const dataTable = (root) => {
131:    return () => {};
138:  const keys = headers.map((_, i) => String(i));
139:  const value = (row, key) => {
147:  let stopPager = () => {};
153:  const draw = () => {
159:    headers.forEach((th, i) => {
182:  const click = (e) => {
191:  const turn = (e) => {
195:  const filter = () => {
200:  table.tHead.addEventListener('click', click);
201:  pager.addEventListener('marccent:page', turn);
202:  search?.addEventListener('input', filter);
204:  return () => {
```
No timers (`setTimeout`, `setInterval`) in the file. Three event listeners are added (lines 200-202) and removed on stop (lines 205-207).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/data-table.js:9-19` asNumber | Reads a cell value as a number, or null | partly | `<data value="">` (MDN: a machine-readable translation of its content) | support: unclear | `<data>` gives the value as text; JS still parses it and checks it is a finite number. |
| `core/data-table.js:25-37` compareValues | Numbers as numbers; text with `localeCompare`, numeric and case-insensitive; empty values last | partly | `Intl.Collator` (numeric, sensitivity base); the `localeCompare` options it wraps are already native | support: unclear | No HTML element sorts rows. The empty-last rule and the number/text split are ours. |
| `core/data-table.js:45-53` nextSort | Ascending, then descending, then unsorted, per column | no | none | n/a | The sort state is ours; no HTML or browser API keeps a sort order. |
| `core/data-table.js:56-61` ariaSort | Maps sort state to `aria-sort` value | partly | `aria-sort` on `th` (ARIA; MDN: states the order, does not sort) | support: unclear | JS sets it on each draw from the state. |
| `core/data-table.js:64-69` sortIcon | Picks the icon class for a column's state | partly | CSS attribute selectors on `th[aria-sort]` | support: unclear | The icon can follow `aria-sort` in CSS (see Changes). JS still sets `aria-sort`. |
| `core/data-table.js:80-92` tableRows | Filters rows by search text in any column, sorts a copy | no | none | n/a | MDN `table`: the element only represents tabular data; no filter or sort. |
| `core/data-table.js:95-102` rangeText | Status text "Showing 11–20 of 42" or "No matching rows" | no | none | n/a | Wording and range arithmetic are ours. The status element is the `[aria-live]` row above. |
| `core/data-table.js:105-116` make | Creates the pager `<nav>` and sets its attributes | partly | `<nav hidden data-component="pagination">` written in the markup | support: unclear (`<nav>`, `hidden`) | Creation can move to markup (see Changes). MDN `nav`: meant for a major block of navigation links; see Open for Marcos. |
| `core/data-table.js:127-131` dataTable entry | Finds the `<table>` and its body; returns a no-op stop if no body | partly | `<table>`, `<thead>`, `<tbody>` already in the markup (they carry the structure) | n/a (no new feature) | JS still looks them up by query. |
| `core/data-table.js:135` search lookup | Finds `input[type="search"]` | partly | `<input type="search">` (MDN: some browsers show a clear icon) | support: unclear | JS still reads its value and wires it. |
| `core/data-table.js:136` status lookup | Finds the `[aria-live]` element | partly | `<output>` (MDN: implicit ARIA role `status`; many browsers treat it as a live region) | support: unclear | JS still writes the text (`:177-179`). See Changes. |
| `core/data-table.js:137` pageSize | Reads `data-page-size` from the root, 0 when missing | no | none | n/a | No HTML attribute counts rows per page. The value comes from the setting `pageSize` in `markup/settings.json`. |
| `core/data-table.js:139-142` value | A cell's `data-value`, else its text | partly | `<data value="">` inside the cell (replaces `data-value` on the cell) | support: unclear | JS still reads the value and falls back to text. See Changes. |
| `core/data-table.js:147-151` pager insert and wire | Inserts the pager before the status and wires the pager's buttons, if `pageSize` | partly | `hidden` attribute and `<nav>` in markup (see the pager row above) | support: unclear | Wiring the buttons belongs to the Pagination component (`core/pagination.js`), not DataTable. |
| `core/data-table.js:153-158` draw: slice | Shows the rows of the current page by replacing the body's rows | no | none | n/a | HTML has no paging. `replaceChildren` is a DOM method, not HTML. |
| `core/data-table.js:159-172` draw: headers | For each header with a sort button: sets or removes `aria-sort`, swaps the icon class, toggles `text-primary` and `opacity-50` | partly | `aria-sort` (see the `ariaSort` row); CSS selectors on `th[aria-sort]` for the icon and colors | support: unclear | JS sets the state; the look can be CSS. |
| `core/data-table.js:173-176` draw: pager | Hides the pager when there is one page; draws its buttons | partly | `hidden` attribute (MDN: hides the content from presentation) | support: unclear | JS decides from the page count; `drawPagination` belongs to Pagination. |
| `core/data-table.js:177-179` draw: status | Writes the range text into the status element | no | none | n/a | The text is ours (see `rangeText`). |
| `core/data-table.js:182-189` click | Delegated click on the header row; a `[data-sort]` button sets the sort | partly | `<button>` in the `th`, already in the markup; the native click fires on it | support: unclear | The sort itself is ours; no native element sorts. |
| `core/data-table.js:187` header index | Finds the column index of the clicked button | no | none | n/a | DOM lookup for the column key; no HTML equivalent. |
| `core/data-table.js:191-194` turn | Sets the page from the `marccent:page` event detail and redraws | no | none | n/a | `marccent:page` is a custom event that Pagination dispatches. No native page event exists. |
| `core/data-table.js:195-198` filter | Resets to page 1 and redraws on each `input` event of the search box | partly | `input` event on `<input type="search">` | support: unclear | The page reset and the redraw are ours. |
| `core/data-table.js:200-202` listeners | Adds the click, page and input listeners | no | none | n/a | Attaching handlers to the table's rows and state is JS. |
| `core/data-table.js:204-211` stop | Removes listeners, removes the pager, puts the original rows back | no | none | n/a | Restoring the original rows is ours. |

## Changes
Proposals only. No code is changed by this audit.
- `core/data-table.js:136` (status lookup) and `:178` (status text): the `[aria-live]` element in the DataTable markup → `<output>` in the same place. JS keeps writing the text.
- `core/data-table.js:146-151` (`make('nav', …)`): creating the pager in JS → `<nav hidden data-component="pagination">` written in the DataTable markup when `pageSize` is set. JS only fills it. (Blocked on Open question 2.)
- `core/data-table.js:170-171` (icon class swap, `text-primary` and `opacity-50` toggles): JS-set classes → CSS in `styles/components/table.css` that reads `th[aria-sort]`. JS keeps only `aria-sort` (`:166-168`).
- `core/data-table.js:141` (`cell.dataset.value`): `data-value` on the cell → `<data value="">` inside the cell. The reader becomes the `<data>` element's `value`, else the cell's text.

## JS still needed
- `core/data-table.js:25-37` compareValues and `:9-19` asNumber: sorting rules (numbers as numbers, text numeric-aware, empty last). Native cannot: no HTML element or API sorts rows; `Intl.Collator` only compares two values.
- `core/data-table.js:45-53` nextSort: the three-state cycle per column. Native cannot: no element keeps a sort state.
- `core/data-table.js:80-92` tableRows: filter and sort of the rows. Native cannot: HTML has no filter or sort.
- `core/data-table.js:153-158` draw slice: the current page's rows. Native cannot: HTML has no paging.
- `core/data-table.js:182-189` click handler and `:187`: turns a header click into a sort. Native cannot: a button has no sort behavior.
- `core/data-table.js:191-198` turn and filter: moves to the page the pager reports and resets the page on a search. Native cannot: no native page or filter event.
- `core/data-table.js:95-102` rangeText and `:177-179`: the status text. Native cannot: the words and the range are ours.
- `core/data-table.js:200-211`: listener wiring and restore on stop. Native cannot: no markup attribute attaches these behaviors to the table.

## Open for Marcos
1. **Support (every `support: unclear` row):** `docs/SUPPORT-MATRIX.md` lists no browser feature. Its only browser fact is that tests run in Chromium (Part 1), and Firefox and WebKit are pending Q1 (issue #744). So the rows for `<data>` (asNumber, value), `Intl.Collator` (compareValues), `aria-sort` and CSS `th[aria-sort]` (ariaSort, sortIcon, headers), `<nav>` and `hidden` (make, pager), `<input type="search">` and its `input` event (search lookup, filter), `<output>` (status lookup), and `<button>` (click) are all unclear. Question: should the matrix list these features (and as which browsers), so these rows can be decided? Not decided here.
2. **Pager as `<nav>`:** MDN says `<nav>` is for a major block of navigation links. Is DataTable's page list one of those? Options: (a) keep `<nav>` (common for pagination); (b) another element chosen by Marcos. Recommendation: (a), since the pager is a set of links to pages, but this is Marcos's call.
3. **Pagination events:** `marccent:page` (`:191-194`) is dispatched by `core/pagination.js`, not by DataTable. Pagination has no row in `docs/audits/native-first/README.md`. Question: should Pagination get its own audit task? Not decided here.
