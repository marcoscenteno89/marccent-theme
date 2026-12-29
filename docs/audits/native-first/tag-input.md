MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist
# Native-HTML audit: TagInput
Task: 185 (issue #1727). Also checked on MDN: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input (for `list`, `disabled`, `enterkeyhint`). Head: f666b1a038dc99f91c7b7019d6e8c3298ef04d3b. Date: 2026-12-29.

How the MDN pages were read: both were fetched by a web-fetch subagent (HTTP 200 for both URLs), not read by hand in a browser. The datalist page, as fetched, says "Limited availability" and "not Baseline". The input page, as fetched, says "Widely available" for the element. The `enterkeyhint` attribute was not verified: the verbatim part of the input page read did not reach it. See "Open for Marcos".

## Searched

Command 1: `grep -rn "TagInput" core components styles markup 2>/dev/null | head -80` (run from the repo root; `components/` does not exist on master, so its error was hidden by `2>/dev/null`; the hits in `styles/` are none):
```
core/components.js:383:// TagInput: typed text becomes tags, with a hidden input that holds them (core/tag-input.js).
core/tag-input.js:2: * TagInput's rules, for the plain-JS engine: typed text becomes tags.
core/tag-input.js:38: * tagInput: TagInput's behavior on its server-rendered markup, for the plain-JS engine: a
markup/settings.json:67:  "TagInput": {"kind": "component", "admin": [], "settings": {"name": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "label": {"type": "text", "about": "The text field's placeholder and accessible name", "default": "Add a tag", "sanitize": "text"}, "defaultValue": {"type": "list", "about": "The tags at first", "sanitize": "each item"}, "suggestions": {"type": "list", "about": "Offered while typing", "sanitize": "each item"}, "maximum": {"type": "number", "about": "The most tags; the field turns off at the limit", "default": 0, "sanitize": "number"}}, "version": 1},
```

Command 2: `grep -rn "tag-input" styles` (the TagInput styles are keyed by its `data-component` value, so the name search finds them, not "TagInput"):
```
styles/components/form.css:24:[data-component="tag-input"] > input:focus-visible { box-shadow: none; }
styles/components/form.css:26:[data-component="tag-input"] > [data-tag-entry] { min-height: 44px; margin-block: calc(var(--space-xs) * -1); }
```

Command 3: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/tag-input.js`:
```
16:const addTags = (tags, text, maximum = 0) => {
26:    if (out.some((t) => t.toLowerCase() === tag.toLowerCase())) {
35:const isCommit = (e) => e.key === 'Enter' || e.key === ',';
45:const tagInput = (root) => {
50:    return () => {};
55:  const use = (next) => {
59:      render: (tag) => {
64:      onRemove: (_tag, index) => {
65:        use(tags.filter((_, j) => j !== index));
70:      rowAttributes: (tag) => ({ 'data-component': 'tag', 'data-name': tag }),
75:  const commit = () => {
79:  const key = (e) => {
88:  const paste = (e) => {
97:  const focus = (e) => {
109:  return () => {
```

Files read (not changed): `core/tag-input.js` (115 lines), `markup/settings.json:67`, `styles/components/form.css:24-26`, `docs/SUPPORT-MATRIX.md`. Also read, because the component calls them: `core/removable-list.js` (its header and `removableList`, lines 1-30 and 30-45), `core/icon-button.js` (header), `core/cleanup.js` (whole file). The listeners at `core/tag-input.js:103-107` go through `Cleanup`.

Also read: `scripts/markup-renderers/forms.mjs:87-96` (the markup that the component's server side writes), and `core/components.js:383-384` (the lazy definition).

Note on the task's file list: the Files section names `audits/native-first/`, `tasks/templates/` and `core/tag-input.js`. On master the audits live under `docs/audits/native-first/` and the template under `docs/tasks/templates/`. This audit uses the `docs/` paths. `core/tag-input.js` exists on master.

## Already native (no JS piece, not in the table)
- The suggestions: `<datalist id="…-list">` with `<option>`s, bound by `list="…-list"` on the entry `<input>` (`scripts/markup-renderers/forms.mjs:92-95`). The browser draws the list and offers the values.
- The stored value: `<input type="hidden" name="…">` (`forms.mjs:95`). It submits with the form with no JS.
- The entry is a text `<input>` (`forms.mjs:94`), so typing, caret, selection, IME and mobile keyboards are the browser's.
- The tag list is a `<ul data-tags>` (`forms.mjs:93`); each tag is an `<li>` drawn by `removableList` (`core/removable-list.js`).
- Each remove control is a `<button>` with an `aria-label` ("Remove <tag>") made by `iconButton` (`core/icon-button.js`).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/tag-input.js:16-32 `addTags` | Splits text on commas, trims, drops empty parts, drops duplicates (case ignored), stops at the maximum | no | none | n/a | No native tag list. `input type="email" multiple` splits on commas, but only for email, with no count limit and no duplicate check. |
| core/tag-input.js:35 `isCommit` and :79-87 `key` (listener :104) | Enter or comma: adds the text and cancels the key (`preventDefault`). Backspace on an empty entry: removes the last tag | no | none | n/a | Native Enter submits the form when the entry is in a form, and only JS can cancel that per entry. Only JS can remove the last tag on Backspace. |
| core/tag-input.js:88-96 `paste` (listener :105) | A paste with a comma becomes tags at once | no | `paste` event (the trigger only) | n/a | The event is native. Splitting the pasted text into tags is JS. |
| core/tag-input.js:106 `done.listen(entry, 'blur', commit)` with :75-78 `commit` | Adds the typed text when the entry loses focus, then clears the entry | no | `blur` event (the trigger only) | n/a | The event is native. Adding the text is JS (see `addTags`). |
| core/tag-input.js:97-101 `focus` (listener :107) | A click on the box, outside a tag, focuses the entry | no | `<label for="…">` was considered | n/a | Not possible for the current markup: the tags sit in a `<ul>`, which a `<label>` does not allow (phrasing content only), and a label on the entry alone does not cover the box's padding. |
| core/tag-input.js:45-53 start: reads `[data-component]`'s `data-maximum`, the list, the entry and `input[type="hidden"]`, then parses the starting value | Finds the parts; turns the hidden value into tags with `addTags` | no | none | n/a | Parsing the comma text and dropping duplicates is JS (see `addTags`). |
| core/tag-input.js:52 `Number(root.dataset.maximum)` and :72 `entry.disabled = …` | Reads the limit; turns the entry off at the limit | partly | `disabled` attribute on `<input>` | support: unclear | The `disabled` attribute is native, but it is set by script from the count. Counting tags is JS. `maxlength` limits characters per entry, not the number of tags, so it does not replace the count. |
| core/tag-input.js:57 `hidden.value = tags.join(',')` | Writes the comma-joined tags into the hidden input | partly | `<input type="hidden">` (submits with the form) | support: unclear | The hidden input is native and already in the markup. Joining the tags is JS. |
| core/tag-input.js:58-71 `removableList(list, tags, …)` | Redraws the tag list from the tags after each change: one `<li>` per tag with its text and a remove button | no | none (the `<li>` and `<button>` are native; the redraw is not) | n/a | Drawing the list at run time needs JS. A `<template>` still needs a script to clone it. |
| core/tag-input.js:59-63 `render` | Puts the tag's text in a `<span>`, with `textContent` | no | none | n/a | The tag is created while the page runs, so JS builds it. `textContent` keeps user text as text. |
| core/tag-input.js:64-67 `onRemove` (the remove button's click, wired by `removableList`) | Removes one tag from the state, redraws, and focuses the entry | no | none | n/a | No HTML element removes an item from a list on click. |
| core/tag-input.js:70 `rowAttributes` | Sets `data-component="tag"` and `data-name` on each row | no | none | n/a | Attributes of run-time rows are JS. Not a behavior, so it has no native feature to name. |
| core/tag-input.js:73 `root.dispatchEvent(new CustomEvent('marccent:tags', …))` | Tells the page the tags changed | partly | `Event('change', { bubbles: true })` dispatched on the hidden `<input>`: the native `change` event | support: unclear | A native `change` event does not fire when a script sets an input's value. The custom event is still needed for the detail (the tag list). Whether the hidden input should also fire `change` is open (see Changes). |
| core/tag-input.js:55-74 `use` (state change) | Sets the tags, the hidden value, the list, the disabled flag and fires the event | no | none | n/a | The state and its drawing are JS. |
| core/tag-input.js:103 `new Cleanup()`, :104-107 `done.listen(…)`, :109-112 the returned stop function | Adds listeners and removes them on stop (`done.undo()`), and empties the list | partly | `addEventListener(type, fn, { signal })` with an `AbortController`: one `abort()` removes every listener | support: unclear | The listener removal is native. `Cleanup` (core/cleanup.js) is a plain-JS helper that does the same work with `removeEventListener`. The engine's own `listen` (core/listen.js) is also in the chain; not read for this audit. |

## Not JS behavior (grep hits that are not behavior)
- core/tag-input.js:2, :9-15, :37-44: comments.
- core/tag-input.js:4-6, :115: imports and export (module wiring).
- core/tag-input.js:9-15 `@param`, `@returns` in comments: docs only.
- core/components.js:383-384: the comment and the lazy `defineLazy('tag-input', …)` registration.
- markup/settings.json:67: settings. Not JS.
- styles/components/form.css:24, :26: CSS, not JS.
- scripts/markup-renderers/forms.mjs:87-96: server-side markup (not run in the browser). Its comment names `components/widgets/tag-input.js`, which is not on master. It is markup, not a behavior.

## Changes
Result: no `yes` row. No JS piece can be removed in favor of native HTML, so no JS file's behavior goes. Each change below is a candidate. None is decided here and none is made.
- `scripts/markup-renderers/forms.mjs:94` and `markup/reference.json` (the entry): now has no `enterkeyhint` → add one (for example `enterkeyhint="done"`) to set the Enter key's label on virtual keyboards. It does not change what Enter does, so the JS at core/tag-input.js:79-87 stays. Support: unclear. The attribute's behavior was not verified on MDN in this run.
- `core/tag-input.js:73` (`marccent:tags` event only) → also dispatch a native `change` event on the hidden `<input>`, so a form's own listeners (and the browser's form events) see the value change. The custom event with the tag list stays. Support: unclear.
- `core/tag-input.js:103-112` (`Cleanup` with `removeEventListener` through `core/listen.js`) → `AbortController`, with each listener given `{ signal }`, and `abort()` on stop. Removes the separate removal code. Support: unclear. Scope: this is inside the Cleanup helper's shared use; if changed here, the other components that use `Cleanup` are a separate decision (not audited here).

## JS still needed
- core/tag-input.js:16-32 `addTags`: comma split, trim, empty and duplicate checks, maximum. Native cannot: no HTML element splits and dedupes into a tag list with a count limit.
- core/tag-input.js:35 `isCommit`, :79-87 `key`: Enter and comma add tags and cancel the default; Backspace removes the last tag. Native cannot: no attribute stops a form submit per entry, and none removes a tag on Backspace.
- core/tag-input.js:88-96 `paste`: a comma paste becomes tags. Native cannot: no attribute splits pasted text into tags.
- core/tag-input.js:75-78 `commit` with :106 `blur`: add the typed text on blur. Native cannot: the add is the state change; `blur` only tells us when.
- core/tag-input.js:55-74 `use`: the state and its drawing (:57 hidden value join, :58-71 redraw through `removableList`, :72 disabled at the limit, :73 event). Native cannot: the list is redrawn from state at run time, `disabled` is set by script from the count, and the event carries the tags.
- core/tag-input.js:59-67 `render` and `onRemove`: one tag's text, and remove one tag on click. Native cannot: no HTML element removes an item from a list on click.
- core/tag-input.js:97-101 `focus` with :107 click listener: a click on the box focuses the entry. Native cannot: see the table row (a `<label>` cannot wrap the `<ul>`, and the padding case).
- core/tag-input.js:45-53 start parse, :108 first draw: starting tags. Native cannot: parsing the comma value into tags is JS.
- core/tag-input.js:103-112 listeners and stop: adds and removes listeners on the entry and the box. Native cannot: the setup and stop lifecycle is the plain-JS engine's; the native removal (`signal`) is a candidate under Changes.

## Open for Marcos
- support: unclear (rule 13.3). `docs/SUPPORT-MATRIX.md` (checked on master at f666b1a0, 2026-12-29) is marked "PROPOSAL, 2026-12-11". It lists the browsers Chromium only in tests, with Firefox and WebKit still a pending code task (issue #744), and has no per-feature support table. So every `yes` or `partly` row here is unclear: `<datalist>` and `list` (already in use, not a change), `<input type="hidden">`, `<button>`, `disabled`, `AbortController` with `addEventListener`'s `signal`, the `change` event, and the `enterkeyhint` candidate. Question: once the matrix is decided (Part 2 of the file), do these basic HTML features count as covered? Recommendation: treat them as unclear until the matrix is decided. Give to: Marcos.
- MDN status of `datalist`: the page as fetched reads "Limited availability" and "not Baseline". The input page as fetched reads "Widely available" for the element. These two disagree on the same feature's status as shown by the pages, so the reading should be checked by hand on the live MDN pages. The datalist is already in use (`forms.mjs:94-95`). Question: is the datalist's status a reason to change it? Recommendation: no change; it degrades to a plain text entry. Give to: Marcos.
- `enterkeyhint` (the Changes candidate): its behavior was not verified on MDN in this run. Question: should a check of its MDN text come before the decision? Recommendation: yes, and leave it out until the support question is answered. Give to: Marcos.
- Ordering: the README says this audit runs after the Toast audit (task 184). `docs/audits/native-first/toast.md` is on master, so that blocker is met. Give to: Hub.
- Not checked: nothing was run in a browser. The claims about how a browser draws or handles the datalist, the disabled attribute and the events come from the MDN text read above, not from a test. The grep was run on master at f666b1a0; the line numbers are from that commit.
