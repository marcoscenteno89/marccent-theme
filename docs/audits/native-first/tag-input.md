MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist
# Native-HTML audit: TagInput
Task: 185 (issue #1515). Also checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input (for `list`, `type`, `disabled`, `maxlength`, `enterkeyhint`). Head: 31130e33ca6e7c229c6c905792c5e023a7275b1a. Date: 2026-12-24.

Note on the MDN reading: both pages were read through a fetch (HTTP 200 for both URLs). The fetch returned the first part of the `input` page verbatim and a model summary for the rest, so the `input` attribute notes below rely on the verbatim part. The `datalist` page, as fetched, is marked "Limited availability" (not Baseline). That mark was not checked on MDN by hand. See "Open for Marcos".

## Searched

Command: `grep -rn "TagInput" core components styles markup | head -80` (`components/` does not exist on master; errors hidden with `2>/dev/null`):
```
core/components.js:378:// TagInput: typed text becomes tags, with a hidden input that holds them (core/tag-input.js).
core/tag-input.js:2: * TagInput's rules, for the plain-JS engine: typed text becomes tags.
core/tag-input.js:44:// One tag as TagInput renders it: its text and a remove button.
core/tag-input.js:58: * tagInput: TagInput's behavior on its server-rendered markup, for the plain-JS engine: a
markup/settings.json:67:  "TagInput": {"kind": "component", ...}
```
Also matched by `tag-input` (hyphen), in styles: `styles/components/form.css:24: [data-component="tag-input"] > input:focus-visible { box-shadow: none; }`. The markup renderer that prints the component is `scripts/markup-renderers/forms.mjs:87-96` (its comment names `components/widgets/tag-input.js`, which is not on master).

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/tag-input.js`:
```
13:const addTags = (tags, text, maximum = 0) => {
23:    if (out.some((t) => t.toLowerCase() === tag.toLowerCase())) {
32:const isCommit = (e) => e.key === 'Enter' || e.key === ',';
35:const make = (tag, className, attrs = {}) => {
45:const tagItem = (tag, remove) => {
49:  button.addEventListener('click', remove);
61: * input in step. Says so with a marccent:tags event (detail: the tags). Returns a function that stops.
63: * @returns {() => void}
65:const tagInput = (root) => {
70:    return () => {};
75:  const use = (next) => {
78:    list.replaceChildren(...tags.map((tag, i) => tagItem(tag, () => {
79:      use(tags.filter((_, j) => j !== i));
85:  const commit = () => {
89:  const key = (e) => {
98:  const paste = (e) => {
107:  const focus = (e) => {
113:  entry.addEventListener('keydown', key);
114:  entry.addEventListener('paste', paste);
115:  entry.addEventListener('blur', commit);
116:  root.addEventListener('click', focus);
118:  return () => {
```
Other files read: `markup/settings.json:67` (TagInput settings: name, label, defaultValue, suggestions, maximum); `markup/reference.json:1925` (rendered markup with `data-maximum="2"`, a `<datalist>` and a hidden input); `tests/e2e/tag-input.spec.mjs` (the APG combobox test and the focus test); `docs/SUPPORT-MATRIX.md` (Part 2 decisions; it lists browsers, PHP, WordPress and Node, and no per-feature support).

## Already native (no JS piece, not in the table)
- The suggestions: `<datalist id="…-list">` with `<option>`s, bound by `list="…-list"` on the entry `<input>` (`scripts/markup-renderers/forms.mjs:94-95`). The browser draws the list and picks a value.
- The stored value: `<input type="hidden" name="…">` (`forms.mjs:95`). It submits with the form with no JS.
- The entry is a text `<input>` (`forms.mjs:94`), so typing, caret, selection, IME and mobile keyboards are the browser's.
- The tag list is a `<ul>` (`forms.mjs:93`) with `<li>` items (`core/tag-input.js:52`).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/tag-input.js:13-29 `addTags` | Splits text on commas, trims, drops empty parts, drops duplicates (case ignored), stops at the maximum | no | none | n/a | No native tag list. `input type="email" multiple` splits on commas, but only for email, with no count limit and no duplicate check. |
| core/tag-input.js:32 `isCommit` | Says whether a key (Enter or comma) turns the text into tags | no | none | n/a | Native keys only do their default action. `enterkeyhint` changes the label of the Enter key on a virtual keyboard; it does not change what Enter does. |
| core/tag-input.js:45-55 `tagItem` | Builds one tag: `<li>` with text and a remove `<button>` | partly | `<button type="button">` with `aria-label` for the remove control | support: unclear | The tag is created while the page runs, so JS builds it. The button is native already. |
| core/tag-input.js:49 `button.addEventListener('click', remove)` | Calls the remove function when the remove button is clicked | no | none | n/a | Removing a value from the state and redrawing the list needs JS. No HTML element removes an item on click. |
| core/tag-input.js:65-73 `tagInput` start: reads `[data-tags]`, `[data-tag-entry]`, the hidden input, and parses the starting value | Finds the parts and turns the hidden value into tags (`addTags`) | no | none | n/a | Parsing the comma text and dropping duplicates is JS (see `addTags`). |
| core/tag-input.js:72 and :82 `maximum` / `entry.disabled` | Reads `data-maximum`; turns the entry off at the limit | partly | `disabled` attribute on `<input>` | support: unclear | Native `disabled` is set by script. Counting tags is JS. `maxlength` limits characters per entry, not the number of tags, so it does not replace the count. |
| core/tag-input.js:77 `hidden.value = tags.join(',')` | Writes the comma-joined tags into the hidden input | partly | `<input type="hidden">` (submits with the form) | support: unclear | The hidden input is native and already in the markup. Joining the tags is JS. |
| core/tag-input.js:78-81 `list.replaceChildren(...)` | Redraws the tag list from the tags after each change | no | none | n/a | Drawing the list at run time needs JS. A `<template>` still needs a script to clone it. |
| core/tag-input.js:83 `root.dispatchEvent(new CustomEvent('marccent:tags'))` | Tells the page the tags changed | no | none | n/a | A custom event. Native `input` and `change` events do not fire when a script sets a hidden input's value. |
| core/tag-input.js:85-88 `commit` | Turns the typed text into tags and clears the entry | no | none | n/a | Adding tags is JS (see `addTags`). |
| core/tag-input.js:89-96 `key` (listener :113) | Enter or comma: adds the text, cancels the key (`preventDefault`). Backspace on an empty entry: removes the last tag | no | none | n/a | Native Enter submits the form when the entry is in a form. Only JS can cancel that per entry, and only JS can remove the last tag. `enterkeyhint` is a label only. |
| core/tag-input.js:98-106 `paste` (listener :114) | A paste with a comma becomes tags at once | no | `paste` event (the trigger only) | n/a | The event is native. Splitting the pasted text into tags is JS. |
| core/tag-input.js:115 `entry.addEventListener('blur', commit)` | Adds the typed text when the entry loses focus | no | `blur` event (the trigger only) | n/a | The event is native. Adding the text is JS. |
| core/tag-input.js:107-111 `focus` (listener :116) | A click on the box, outside a tag, focuses the entry | no | `<label for="…">` was considered | n/a | Not possible for the current markup. A `<label>` allows only phrasing content, and the tags are in a `<ul>`. A label wrapping only the entry does not cover the box's padding. A label's first labelable descendant would be a remove `<button>`, so the `for` form is needed. |
| core/tag-input.js:117 `use(tags)` (first call) | Draws the starting tags | no | none | n/a | Drawing at start is JS (see :78-81). |
| core/tag-input.js:118-124 returned stop function | Removes the listeners and empties the list | no | none | n/a | Listener cleanup is a plain-JS engine rule; no native lifecycle exists for this. |

## Not JS behavior (grep hits that are not behavior)
- core/tag-input.js:2, :44, :58: comments.
- core/tag-input.js:35-42 `make`: a helper that creates an element with attributes (no behavior).
- core/tag-input.js:46 (icon `<i>`), :47 (button attributes), :50-51 (`textContent` of the tag text): markup written by script. Native alternative is none for run-time markup; the text write is what keeps user text safe.
- core/tag-input.js:127 `export`: module wiring.
- core/components.js:378-379: the lazy `define('tag-input', …)` registration.
- markup/settings.json:67: settings. It is not JS.

## Changes
Result: no `yes` row. No JS piece can be removed in favor of native HTML, so no file's JS would go. The candidate below is not decided here.
- scripts/markup-renderers/forms.mjs:94 (and markup/reference.json:1925): the entry has no `enterkeyhint`. Candidate: add one (for example `enterkeyhint="done"`) to change the Enter key's label on virtual keyboards. It does not change what Enter does, so the JS in core/tag-input.js:89-96 stays. Support: unclear (see "Open for Marcos"). Not decided.

## JS still needed
- core/tag-input.js:13-29 `addTags`: comma split, trim, empty and duplicate checks, maximum. Native cannot: no HTML element splits and dedupes into a tag list with a count limit.
- core/tag-input.js:32 `isCommit` and :89-96 `key`: Enter and comma add tags and cancel the default; Backspace removes the last tag. Native cannot: no attribute stops a form submit per entry or removes a tag on Backspace.
- core/tag-input.js:98-106 `paste`: a comma paste becomes tags. Native cannot: no attribute splits pasted text into tags.
- core/tag-input.js:85-88 `commit` and :115 `blur`: add the typed text on blur. Native cannot: the add is the state change; `blur` only tells us when.
- core/tag-input.js:75-84 `use` (:77 hidden value join, :78-81 redraw, :82 disabled at limit, :83 event): the state and its drawing. Native cannot: the list is redrawn from state at run time; `disabled` is set by script from the count; the event is custom.
- core/tag-input.js:49 remove click and :79 remove handler: remove one tag. Native cannot: no HTML element removes an item from a list on click.
- core/tag-input.js:107-111 `focus` and :116 click listener: click on the box focuses the entry. Native cannot: see the table row (label needs a `ul` that is not allowed in it, and the padding case).
- core/tag-input.js:65-73 start parse and :117 first draw: starting tags. Native cannot: parsing the comma value into tags is JS.
- core/tag-input.js:118-124 stop function: removes listeners. Native cannot: the plain-JS engine's lifecycle.

## Open for Marcos
- support: unclear (rule 13.3 and rule 62). `docs/SUPPORT-MATRIX.md` lists browsers, PHP, WordPress and Node. It has no per-feature support table. The browser list is Chromium only; Firefox and Safari are declared but not tested (task 070, issue #744). So every `yes` or `partly` row here is unclear: `<datalist>` (already in use, not a change), `list`, `<input type="hidden">`, `<button type="button">`, `disabled`, and the `enterkeyhint` candidate. Question: do basic HTML features count as covered by the matrix now, or only after task 070? Recommendation: wait for task 070 and treat these as unclear until then. Give to: Marcos.
- MDN status: the fetched `datalist` page says "Limited availability (not Baseline)". Check the live page before any decision that uses `datalist`. Question: is the datalist already in use (it is, `forms.mjs:94-95`) a problem to note? Recommendation: keep it, since it degrades to a plain text entry. Give to: Marcos.
- The `enterkeyhint` candidate (Changes, forms.mjs:94): change the Enter key label or leave it at the default? Recommendation: leave it unless the support question above is answered yes. Give to: Marcos.
- Ordering: the README says this audit runs after the Toast audit (#1513, task 184), which was still open when this audit was written. The Toast audit file is not on master. This audit was written on a branch from master, and its PR should not merge before #1513's audit merges. Give to: Hub.
