MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file
Task: 186. Head: 31130e33ca6e7c229c6c905792c5e023a7275b1a. Date: 2026-12-24.
Also checked on MDN (read 2026-12-24): HTML Drag and Drop API (https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API), DataTransfer (https://developer.mozilla.org/en-US/docs/Web/API/DataTransfer), HTMLInputElement/files (https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/files), URL.createObjectURL_static (https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static), and the global attribute `hidden` (https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/hidden).

Files read (not changed): core/file-drop.js; the FileDrop entry in markup/settings.json; the FileDrop markup in scripts/markup-renderers/forms.mjs (lines 49-60); the FileDrop styles in styles/components/form.css (lines 76-83); docs/SUPPORT-MATRIX.md.

## Searched

Step 2 of the task (`grep -n` over the JS file):

```
$ grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/file-drop.js
2:const fileSize = (bytes) => {
9:const accepts = (file, accept) => !accept || accept.split(',').map(s => s.trim().toLowerCase()).some((rule) =>
19:const checkFiles = (list, { accept, maximumSize } = {}) => {
31:const setFiles = (input, files) => {
33:  files.forEach(f => transfer.items.add(f));
38:const el = (tag, props = {}, ...children) => {
48: * Returns a function that stops.
50: * @returns {() => void}
52:const fileDrop = (root) => {
55:  if (!input || !zone) return () => {};
65:  const draw = (rejected) => {
66:    alert.replaceChildren(...rejected.map(r => el('li', { textContent: r })));
70:    list.replaceChildren(...files.map((f, i) => {
85:      remove.addEventListener('click', () => use(files.filter((_, j) => j !== i), []));
92:  const use = (next, rejected) => {
98:  const take = (incoming) => {
104:  const change = () => take([ ...input.files ]);
105:  const over = (e) => { e.preventDefault(); zone.classList.add('over'); };
106:  const leave = () => zone.classList.remove('over');
107:  const drop = (e) => {
112:  input.addEventListener('change', change);
113:  zone.addEventListener('dragover', over);
114:  zone.addEventListener('dragleave', leave);
115:  zone.addEventListener('drop', drop);
116:  return () => {
```

Task's grep of FileDrop (`grep -rn "FileDrop" core components styles markup | head -80`). `components/` does not exist on master (`ugrep: warning: components: No such file or directory`); `components/ui/file-drop.js`, named in the comments, does not exist on master either. Output:

```
ugrep: warning: components: No such file or directory
core/components.js:199:// FileDrop: drop zone, checks and the list of chosen files (core/file-drop.js).
core/file-drop.js:45: * fileDrop: FileDrop's behavior (components/ui/file-drop.js) on its server-rendered markup, for the plain-JS engine:
markup/settings.json:31:  "FileDrop": {"kind": "component", "admin": [], "settings": {"name": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "label": {"type": "text", "about": "The zone's text", "default": "Drop files here or click to choose", "sanitize": "text"}, "hint": {"type": "text", "about": "A line under it: the limits, e.g. \"PNG or JPG, up to 5 MB\"", "sanitize": "text"}, "accept": {"type": "text", "about": "As the input's: \".pdf, image/*\"", "sanitize": "text"}, "multiple": {"type": "boolean", "about": "Several files; each drop or pick adds to the list", "default": false, "sanitize": "boolean"}, "maximumSize": {"type": "number", "about": "Largest file, in bytes", "sanitize": "number"}}, "version": 2},
styles/components/form.css:76:/* FILE DROP (FileDrop in components/ui/file-drop.js): a dashed zone ([data-drop-zone]: border border-dashed bg-muted
```

Found by a further grep (not in the task's list): the markup is written by `scripts/markup-renderers/forms.mjs` (its header comment and `fileDrop` at line 49), and the e2e specs `tests/e2e/file-drop.spec.mjs` and `tests/e2e/lazy-setups-forms-theme.spec.mjs` mention it. `core/components.js:200` loads `fileDrop` lazily.

## Table

Support column: `docs/SUPPORT-MATRIX.md` has no browser-feature list. Part 1 lists only Chromium for the automated tests, and the browser choice is question Q1 in Part 2, not decided. So every `yes` or `partly` row says `support: unclear`. Rows marked `no` have no native feature to check (`n/a`).

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/file-drop.js:2 `fileSize` | Formats a byte count as "2.4 MB" | no | none | n/a | No HTML element or attribute formats a byte count. Intl.NumberFormat could format the number; it is not an HTML feature and was not checked on MDN, so it is not named as a change. |
| core/file-drop.js:9 `accepts` | Tests one file's name or MIME type against the `accept` list | partly | `accept` attribute on `input type="file"` | support: unclear | The picker applies `accept`. The MDN page checked says `accept` gives hints and that the picker "doesn't validate the types of the selected files". Drops never reach the picker, so the check stays. |
| core/file-drop.js:19 `checkFiles` | Splits the files into accepted and rejected, with a reason; checks size with `maximumSize` | partly | `accept` (the type part only) | support: unclear | No HTML attribute limits a file's size. The reason text is ours. |
| core/file-drop.js:31-35 `setFiles` | Copies the files into the input's `files` through `new DataTransfer()` and `items.add`, so the form post sends them | no | none | n/a | MDN (input/file) says "You cannot set the value of a file picker from a script." The `DataTransfer` route is the code's only way in. Whether `input.files` can be assigned is not stated on the pages checked (see Open for Marcos). |
| core/file-drop.js:38 `el` | Builds an element with properties and children | no | none | n/a | Builds rows that depend on the chosen files at run time. |
| core/file-drop.js:52-55 `fileDrop` (start) | Finds the input and the zone; returns a no-op stop when either is missing | no | none | n/a | Lookup and setup of the component. |
| core/file-drop.js:59-63 | Creates the alert list (`role="alert"`, `hidden`) and the chosen-files list (`aria-label="Chosen files"`, `hidden`), and appends them to the root | partly | `hidden` attribute, `role` and `aria-label` written in the server markup | support: unclear | The elements could be in the server markup (see Changes). Their text is written by JS. |
| core/file-drop.js:67 and :90 (`alert.hidden`, `list.hidden`) | Shows or hides the alert and the list from the state | partly | `hidden` attribute (MDN global attribute page: `hidden` may use display none, and CSS display overrides it) | support: unclear | Show and hide follow the state, so JS sets them. |
| core/file-drop.js:65-90 `draw` (rows) | Rebuilds the alert items and the list rows: preview, name, size, remove button | no | none | n/a | No HTML element lists the chosen files of a file input. The rows exist only for the current files. |
| core/file-drop.js:73, :68, :121 `URL.createObjectURL` and `URL.revokeObjectURL` | Makes an object URL for each image preview and frees the old URLs | no | none | n/a | `img src` takes a URL, not a `File`. The URL has to be made by script and freed after use. |
| core/file-drop.js:70-89 (preview) | Shows an `img` with `alt=""` for images, or an icon with `aria-hidden` for other files | partly | `img` element with `alt=""`; `aria-hidden="true"` | support: unclear | The `img` and icon are native; their `src` and their existence per file are JS. |
| core/file-drop.js:80-84 (remove button) | A `button type="button"` with an icon (`aria-hidden`) and `aria-label="Remove <name>"`, and `data-component="button"` | partly | `button` element with `type="button"`; `aria-label` | support: unclear | The button is native. Its label and the file it removes come from JS. |
| core/file-drop.js:85 (remove click) | Removes one file from the list and calls `use` | no | none | n/a | A file input cannot drop one file from its selection; it can only be given a new selection. (Not stated on the MDN page checked; this is the reason.) |
| core/file-drop.js:92-97 `use` | Stores the list, sets the input's files, draws, and dispatches the `marccent:files` CustomEvent (bubbles) | partly | `change` event on `input type="file"` (MDN: the input fires `change`, `input` and `cancel`) | support: unclear | A `change` event does not come from a drop, and the spec says it does not come from a script's assignment (not confirmed on the pages checked). The event's detail is ours. |
| core/file-drop.js:98-101 `take` | With `multiple`, adds to the list; without it, keeps one file; passes the rejected reasons to `draw` | partly | `multiple` attribute | support: unclear | The attribute decides single or several files. The merge with earlier files is ours. The MDN page checked does not say whether a second pick replaces the first selection (not confirmed). |
| core/file-drop.js:104 `change` | Runs `take` on the input's files after a pick | partly | `change` event on `input type="file"` | support: unclear | The native event fires on a pick. The check and merge are JS. |
| core/file-drop.js:105 `over` | Calls `preventDefault` on `dragover` and adds the `over` class | partly | HTML Drag and Drop API: canceling `dragover` makes an element a drop target (MDN: "Any element can become a drop target by canceling the dragover event") | support: unclear | The `over` class styles the zone while files are dragged over it (form.css line 82). No HTML attribute or CSS pseudo-class for "a file is over this element" was found in the pages checked. |
| core/file-drop.js:106 and :114 `leave`, `dragleave` | Removes the `over` class when the drag leaves the zone | partly | `dragleave` event (HTML Drag and Drop API) | support: unclear | The event is native. The class change is JS. |
| core/file-drop.js:107-111 `drop` | Calls `preventDefault`, removes `over`, ignores the drop when the input is disabled, and passes `dataTransfer.files` to `take` | partly | `drop` event and `DataTransfer.files` (HTML Drag and Drop API) | support: unclear | A native file input does not take a drop on the zone (the handler is on the `label`). The `disabled` check is ours: the input's `disabled` state does not stop events on the label (inferred from the DOM, not on the MDN pages checked). |
| core/file-drop.js:112-115 (registration) | Attaches `change`, `dragover`, `dragleave` and `drop` handlers | no | none | n/a | The handlers are the JS above. |
| core/file-drop.js:116-123 (stop) | Removes the listeners, revokes the URLs, and removes the alert and list | no | none | n/a | Lifecycle. `core/components.js:200` calls the stop function. |
| markup/CSS: click and keyboard on the zone | Clicking the zone, or pressing a key on the input, opens the picker | already native | `label for` the input, with the input visually hidden | n/a | No JS and no change. Focus ring: form.css line 83 uses `:has(> input:focus-visible)`, which is CSS. |

## Changes

- `scripts/markup-renderers/forms.mjs` (FileDrop markup, lines 49-60) and `core/file-drop.js:59-63`: the alert list and the chosen-files list are made by `el()` in JS, with `hidden`, `role` and `aria-label` set by script. Now: JS creates both at start. Replacement: the server markup writes `<ul hidden role="alert"></ul>` and `<ul hidden aria-label="Chosen files"></ul>` once, and JS only fills them and toggles `hidden`. Support: `support: unclear`, see Open for Marcos.
- No other change. The zone (`label for` the input, visually hidden input) is already the native part. The rest stays JS, listed below.

## JS still needed

- core/file-drop.js:2 `fileSize`: no HTML element or attribute formats a byte count.
- core/file-drop.js:9 `accepts` and :19 `checkFiles`: `accept` is applied by the picker only and does not validate the chosen files (MDN); drops never use the picker; no HTML attribute limits file size.
- core/file-drop.js:31-35 `setFiles`: needed so a dropped or changed selection is what the form post sends (the `DataTransfer` route is the only one in the page checked).
- core/file-drop.js:65-90 `draw`, and :59-67 and :90 `hidden` toggles: the rows and the show-or-hide depend on the current files and the rejected reasons.
- core/file-drop.js:68, :73, :121 object URLs: a `File` preview needs a script-made URL.
- core/file-drop.js:85 remove: one file cannot be removed from a file input's selection.
- core/file-drop.js:92-101 `use` and `take`, :104 `change`: the check, the merge and the `marccent:files` event.
- core/file-drop.js:105-111 `over`, `leave`, `drop`: drop targets and the `over` class (no native state for a drag over an element was found).
- core/file-drop.js:116-123 stop: lifecycle.

## Open for Marcos

- **support: unclear, all `yes` and `partly` rows.** `docs/SUPPORT-MATRIX.md` lists no browser feature (`hidden`, `accept`, `multiple`, `aria-label`, HTML drag and drop, `DataTransfer`, `input type="file"`). Its browser choice (Q1) is still open. Options: (A) add a browser-feature list to SUPPORT-MATRIX.md, with the browsers that have each feature, then this audit's rows can be checked against it. (B) Decide each feature alone. **Recommendation: A**, because rule 13.3 says a feature is used only when the matrix lists it. This is a rule question, so it is Marcos's to decide.
- **Assignment to `input.files`.** The page checked for `HTMLInputElement/files` does not say whether `files` can be set, so `setFiles` (lines 31-35) relies on a feature not confirmed here. Needs the MDN page for that setter, or Marcos's decision on it.
- **Bug found, not fixed here (rule 3):** `markup/settings.json` gives FileDrop a `maximumSize` setting, and `core/file-drop.js:56` reads `data-maximum-size`, but `scripts/markup-renderers/forms.mjs` (lines 49-60) never writes that attribute. So for server-rendered FileDrop, the size check (`checkFiles`, line 24) never runs. Suggested: a `bug` issue in marccent-theme. Marcos decides whether to file it.
- **Blocker:** issue #1515 (task 185, TagInput audit) is still open on 2026-12-24, and `docs/audits/native-first/` holds only the README. This audit does not read TagInput's output. Per `docs/audits/native-first/README.md`, do not merge this audit before #1515 merges.
- **Not checked:** the `role` and `aria-label` attributes, the `change` event's firing rules, `DataTransfer.items.add`, and Intl.NumberFormat were not read on MDN; the rows that name them say so.
