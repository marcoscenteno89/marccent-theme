MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table
MDN also checked (all HTTP 200): https://developer.mozilla.org/en-US/docs/Web/HTML/Element/data, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/output, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/search, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden

# Native-HTML audit: DataTable
Task: 181 (issue #1722). Head: a1f56a1c4c5695e1691d942fbbad423dac53b321. Date: 2026-12-29.
This replaces the earlier version of this file, which was written against an older `core/data-table.js` (its line numbers and grep output no longer match master).

## Searched
Files read: `core/data-table.js` (251 lines, all of it); `styles/components/table.css` (26 lines, all of it); `markup/settings.json` (DataTable entry); `docs/SUPPORT-MATRIX.md`; `core/pagination.js` (lines 1-12 and the hit at line 94, only for what DataTable calls).

Not on master: `components/ui/data-table.js`. The task and the headers of `core/data-table.js` and `styles/components/table.css` name it. The folder `components/` exists on master (checked 2026-12-29 with `ls -la components`), but it holds only `canvas/`.

Step 2 grep, as the task wrote it. The `components` path is not a DataTable file; the grep printed nothing for it:
```
$ grep -rn "DataTable" core components styles markup | head -80
core/data-table.js:2: * DataTable's rules (components/ui/data-table.js), shared with the plain-JS engine: filter, sort and page rows. The
core/data-table.js:113: * readTable: the parts of a server-rendered DataTable the engine works on: its table, body, headers and rows, the
core/data-table.js:200: * dataTable: DataTable's behavior on its server-rendered markup, for the plain-JS engine: a
styles/components/form.css:9:  min-height: 44px; /* touch target at 375 px (rule 16): inputs, selects and the search box of a DataTable */
markup/settings.json:24:  "DataTable": {"kind": "component", "admin": ["rows"], "settings": {"columns": {"type": "text", "sanitize": "text"}, "label": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "pageSize": {"type": "number", "about": "Rows per page; 0 shows them all", "default": 10, "sanitize": "number"}, "search": {"type": "boolean", "about": "The filter box", "default": true, "sanitize": "boolean"}}, "version": 1},
styles/components/table.css:2:/* TABLE (DataTable in components/ui/data-table.js, or any <table class="table">).
```

Step 2 grep for JS behavior (`grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/data-table.js`):
```
11:const asNumber = (value) => {
27:const compareValues = (a, b) => {
47:const nextSort = (sort, key) => {
58:const ariaSort = (sort, key) => {
66:const sortIcon = (sort, key) => {
78: * @param {(row: any, key: string) => any} opts.value - A row's value for a column.
82:const tableRows = (rows, { query = '', value, keys, sort }) => {
86:    out = out.filter((row) => keys.some((key) => String(value(row, key) ?? '').toLowerCase().includes(q)));
91:    out.sort((a, b) => sign * compareValues(value(a, sort.key), value(b, sort.key)));
97:const rangeText = (page, pageSize, total) => {
107:const cellValue = (row, key) => {
117:const readTable = (root) => {
129:    keys: headers.map((_, i) => String(i)),
139: * nav and the function that stops its wiring. Without a page size the nav is never placed.
144:const mountPager = (root, status, pageSize) => {
147:    return { pager, stop: () => {} };
158:const drawHeaders = (headers, sort) => {
159:  headers.forEach((th, i) => {
182:const drawRows = (view, pager, { sort, page }) => {
204: * function that stops.
206: * @returns {() => void}
208:const dataTable = (root) => {
211:    return () => {};
217:  const draw = () => {
222:  const click = (e) => {
230:  const turn = (e) => {
234:  const filter = () => {
243:  return () => {
244:    stops.forEach((stop) => stop());
```
Grep hits that are not JS: lines 2, 78, 113, 139, 200/201, 204, 206 (comments or JSDoc types). Their behavior is in the rows below. Hits 147, 159, 211 and 244 are the same behavior as the row named for their block. No timers (`setTimeout`, `setInterval`) are in the file.

Second grep, because the markup names the component as `data-component="data-table"`, not `DataTable` (run with `cut -c1-300`; the markup line is shortened here, and the full line is `markup/reference.json:1156`):
```
$ grep -rn "data-table" core components styles markup | cut -c1-300 | head -40
core/components.js:375:defineLazy('data-table', () => import('./data-table').then(({ dataTable }) => dataTable));
core/data-table.js:2: * DataTable's rules (components/ui/data-table.js), shared with the plain-JS engine: filter, sort and page rows. The
core/data-table.js:201: * [data-component="data-table"] holding a <table class="table"> whose sortable headers hold a [data-sort] button (the
core/pagination.js:5: * (core/data-table.js) draws its buttons with drawPagination and wires them with wirePagination itself, so the engine
core/pagination.js:94:  if (nav.closest('[data-component~="data-table"]')) return;
styles/components/table.css:2:/* TABLE (DataTable in components/ui/data-table.js, or any <table class="table">).
markup/reference.json:1156: "html": "<div data-component=\"data-table\" data-page-size=\"10\" class=\"grid cols-1 gap-sm\"><input data-component=\"input\" class=\"input\" aria-label=\"Filter accounts\" placeholder=\"Filter accounts\" type=\"search\" name=\"filter\" value=\"\"/><div class=\"overflow-auto border round\"><table class=\"table\"><caption class=\"visually-hidden\">Accounts</caption><thead><tr><th scope=\"col\"><button type=\"button\" data-component=\"button\" data-name=\"name\" data-sort=\"true\" class=\"btn-plain d-inline-grid auto-cols items-center gap-xs\">Name<i data-component=\"icon\" class=\"fa-solid fa-sort opacity-50\" aria-hidden=\"true\"></i></button></th>…<p aria-live=\"polite\" class=\"fs-sm opacity-75\">Showing 1–3 of 3</p></div>"
```

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/data-table.js:11-21` asNumber | Reads a cell value as a number ("12", "-3.5") or null | partly | `<data value="">` (MDN: a machine-readable form of its content) | support: unclear | `<data>` gives its value as text. JS parses it and checks it is finite. |
| `core/data-table.js:27-39` compareValues (numbers, then text) | Numbers as numbers; text with `localeCompare` (numeric, sensitivity base); empty values last | partly | `localeCompare` options `numeric` and `sensitivity` (already passed at `:38`); `Intl.Collator` is the same ordering as a reusable object | support: unclear | No HTML element sorts rows. The number-or-text split and the empty-last rule are ours. |
| `core/data-table.js:47-55` nextSort | Ascending, then descending, then unsorted, per column | no | none | n/a | The sort state is ours. No HTML element or attribute keeps a sort order. |
| `core/data-table.js:58-63` ariaSort | Maps the sort state to `ascending` or `descending` | partly | `aria-sort` on `th` (ARIA; not an MDN page checked in this audit) | support: unclear | JS maps the state to the value. |
| `core/data-table.js:66-71` sortIcon | Picks the icon name for a column: `sort`, `sort-up` or `sort-down` | partly | CSS attribute selectors on `th[aria-sort]` show one of three icons that the markup holds | support: unclear | The markup holds only `fa-sort` today (`markup/reference.json:1156`), so the glyph swap is still JS until the three icons are in the markup. See Changes. |
| `core/data-table.js:85-87` filter | Keeps rows where any filter column contains the query, case ignored | no | none | n/a | `<input type="search">` gives the text only. MDN: the browser does not filter. |
| `core/data-table.js:88-92` sort | Sorts a copy of the rows by the sort key; stable | no | none | n/a | No HTML element or attribute sorts rows. MDN `table`: sorting must be built with script. |
| `core/data-table.js:97-104` rangeText | Status text: "Showing 1–3 of 3" or "No matching rows" | no | none | n/a | The words and the range arithmetic are ours. |
| `core/data-table.js:107-110` cellValue | A cell's `data-value`, else its text | partly | `<data value="">` inside the cell (replaces `data-value` on the `td`) | support: unclear | JS still reads the value and falls back to text. See Changes. |
| `core/data-table.js:117-135` readTable | Finds the table, body, headers, rows, filter input, status line; page size from `data-page-size` (`:133`); null when there is no body (`:120-122`) | partly | The elements are already in the markup: `<table>`, `<thead>`, `<tbody>`, `<th>`, `<input type="search">`, and the status as `<p aria-live="polite">` (`markup/reference.json:1156`) | support: unclear | The lookups by query (`querySelector`) are JS. No HTML attribute counts rows per page; `data-page-size` is read by `Number`. |
| `core/data-table.js:129` keys | The column positions as strings, used as sort and filter keys | no | none | n/a | A DOM index. No HTML equivalent. |
| `core/data-table.js:144-151` mountPager: creates the nav (`:145`), returns a no-op when there is no page size (`:146-148`), inserts it before the status (`:149`) | Creates the pager `<nav>` in JS with its classes and attributes | partly | `<nav data-component="pagination" hidden>` written in the markup (MDN `nav`: navigation links; MDN `hidden`) | support: unclear (`nav`, `hidden`) | The pager's buttons are drawn by Pagination's JS (`drawPagination`), which stays. Blocked on Open for Marcos 2 and 3. |
| `core/data-table.js:150` wirePagination | Wires the pager's buttons | no | none | n/a | Pagination's JS (`core/pagination.js`), not a DataTable behavior. It is listed so no hit is missing. |
| `core/data-table.js:158-163` drawHeaders: finds each header's `[data-sort] .fa-solid` icon, skips headers without one | DOM lookup | no | none | n/a | A query. No HTML equivalent. |
| `core/data-table.js:164-169` drawHeaders: sets or removes `aria-sort` | Writes the sort state to each sortable header | partly | `aria-sort` (the attribute is native; JS writes it) | support: unclear | JS still sets it from the state. |
| `core/data-table.js:170` drawHeaders: icon class swap and `opacity-50` | Sets the icon's class from the sort state; adds `opacity-50` when unsorted | partly | CSS on `th[aria-sort]` (see sortIcon) | support: unclear | Can move to CSS once the three icons are in the markup. See Changes. |
| `core/data-table.js:171` drawHeaders: `text-primary` toggle | Colors the sorted header's button | partly | CSS on `th[aria-sort]` | support: unclear | Can move to CSS. See Changes. |
| `core/data-table.js:182-188` drawRows: slice and `replaceChildren` | Shows one page of the filtered, sorted rows in the body | no | none | n/a | HTML has no paging. |
| `core/data-table.js:189-192` drawRows: pager hidden when fewer than 2 pages; `drawPagination` | Hides the pager for one page; draws its buttons | partly | `hidden` attribute on the `<nav>` (MDN `hidden`: not rendered) | support: unclear | The page count decision stays JS. `drawPagination` is Pagination's. |
| `core/data-table.js:193-195` drawRows: status text | Writes the range text into the status element | no | none | n/a | The text is ours. The element can change (see Changes), not the text. |
| `core/data-table.js:208-212` dataTable entry | Starts on a root; returns a no-op stop when there is no body | no | none | n/a | Called by the engine (`core/components.js:375`, lazy). No markup attribute starts behavior. |
| `core/data-table.js:217-220` draw | Calls drawRows, then drawHeaders | no | none | n/a | Orchestration. |
| `core/data-table.js:222-228` click on the header row | A click on a `[data-sort]` button sets the sort for its column | partly | `<button type="button">` in each sortable `th`. It is already a button in `markup/reference.json:1156`, so its click fires natively | support: unclear | The sort is JS. One delegated listener on `tHead` is JS. |
| `core/data-table.js:225` headers.indexOf | Finds the column of the clicked button | no | none | n/a | A DOM index. |
| `core/data-table.js:230-233` turn | Takes the page from the `marccent:page` event detail and redraws | no | none | n/a | `marccent:page` is a custom event that Pagination dispatches. No native page event exists. |
| `core/data-table.js:234-237` filter | Resets to page 1 and redraws on each search edit | partly | `input` event on `<input type="search">` (fires on each edit) | support: unclear | The reset and the redraw are ours. |
| `core/data-table.js:238-241` listeners | Adds the header click, pager and filter listeners through `listen` | no | none | n/a | Attaching handlers is JS. |
| `core/data-table.js:243-248` stop | Removes listeners, removes the pager, puts the original rows back | no | none | n/a | Restoring rows is ours. |

## Changes
Proposals only. No code is changed by this audit.
- `markup/reference.json:1156` (the status `<p aria-live="polite">`) and `core/data-table.js:132` (lookup `[aria-live]`): → `<output>` in the same place; the lookup becomes `root.querySelector('output')`. JS still writes the text at `:194`. Check in a browser before any change: MDN says many browsers treat `<output>` as a live region.
- `markup/reference.json:1156` (`data-value` on each `td`) and `core/data-table.js:107-110` (cellValue): → `<data value="…">` inside each `td`; cellValue reads `cell.querySelector('data')?.value`, else the text.
- `markup/reference.json:1156` (one `fa-sort` icon per sortable header) and `core/data-table.js:170-171` (icon class swap, `opacity-50`, `text-primary` toggles): → three icons in the markup (`fa-sort`, `fa-sort-up`, `fa-sort-down`); `styles/components/table.css` shows one and sets the color and opacity from `th[aria-sort="ascending"]` and `th[aria-sort="descending"]`. JS keeps only `aria-sort` (`:164-169`).
- `core/data-table.js:144-151` (mountPager creates the nav with `make`): → `<nav data-component="pagination" hidden>` in the markup of a DataTable with `data-page-size`; JS only fills it. Blocked on Open for Marcos 2 and 3.
- Not a change, a check: the sortable headers are already `<button type="button">` (`markup/reference.json:1156`). No change to the click handler's element is proposed.

## JS still needed
- `core/data-table.js:11-21` asNumber and `:27-39` compareValues: the sort rules (numbers as numbers, numeric-aware text, empty last). Native cannot: no HTML element or attribute sorts rows; `localeCompare` and `Intl.Collator` compare two values, not a list.
- `core/data-table.js:47-55` nextSort: the three-state cycle per column. Native cannot: no element keeps a sort state.
- `core/data-table.js:85-92` tableRows (filter and sort of the rows). Native cannot: HTML has no filter or sort.
- `core/data-table.js:107-110` cellValue (the reader, after the `<data>` change). Native cannot: the value must be read by script for the sort and filter.
- `core/data-table.js:117-135` readTable: the lookups and the page size. Native cannot: no attribute gives the rows per page or finds the parts for the engine.
- `core/data-table.js:182-188` drawRows slicing and `:193-195` status text. Native cannot: HTML has no paging, and the status words are ours.
- `core/data-table.js:189-192` pager hidden decision. Native cannot: the page count is computed from the rows after filter and sort.
- `core/data-table.js:164-169` aria-sort writes. Native cannot: the state is kept in JS.
- `core/data-table.js:222-233` click and turn handlers. Native cannot: a button has no sort, and `marccent:page` is a custom event.
- `core/data-table.js:234-248` filter, listeners and stop. Native cannot: no native element resets a page on a search, and no markup attribute attaches these behaviors.

## Open for Marcos
1. **Support (every `support: unclear` row):** `docs/SUPPORT-MATRIX.md` lists no browser feature. Its only browser row is "Browser in automated tests: Chromium only". So every `support: unclear` row (`<data>`, `localeCompare`/`Intl.Collator`, `aria-sort`, CSS `th[aria-sort]`, `<output>`, `<nav>`, `hidden`, `<input type="search">` and its `input` event, `<button>`) is undecided. Question: should the matrix list these features, and in which browsers? Not decided here.
2. **Where DataTable's markup is defined:** `components/ui/data-table.js` is not on master, and `markup/reference.json:1156` is the only DataTable markup in the repo. Question: is `markup/reference.json` the source the adapters translate for DataTable? The Changes for the status, the `data-value` cells, the sort icons and the pager need this answer before they can be placed.
3. **Pager as `<nav>`:** MDN `nav` is for a major block of navigation links. The pager is a set of links to pages. Options: (a) keep `<nav>`, which is common for pagination; (b) another element chosen by Marcos. Recommendation: (a). Marcos's call.
4. **Pagination's JS:** `drawPagination` and `wirePagination` (`core/pagination.js`) are called from DataTable (`:150`, `:191`). Pagination has no row in `docs/audits/native-first/README.md`. Question: should Pagination get its own audit task? Not decided here.
