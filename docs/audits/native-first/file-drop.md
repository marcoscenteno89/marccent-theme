MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file (also read: https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API and https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/files)
Task: 186 (issue #1728). Head: c1460fc21c1a0d0df643c57c59b1a3ea9a82ffd4 (master, checked 2026-12-29). Date: 2026-12-29.

Blocked by: task 185 (TagInput audit) is PR #1740, still open (issue #1727), so this audit must not merge before #1740 merges. See "Open for Marcos".

Files read (not changed): core/file-drop.js (127 lines); core/removable-list.js (the shared list helper it calls); the FileDrop entry in markup/settings.json; the FileDrop markup in scripts/markup-renderers/forms.mjs (lines 47-55); the FileDrop styles in styles/components/form.css (lines 78-86); docs/SUPPORT-MATRIX.md.

## Searched

Step 2 (`grep -n` over the JS file, the task's pattern):

```
$ grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/file-drop.js
6:const fileSize = (bytes) => {
13:const accepts = (file, accept) => !accept || accept.split(',').map(s => s.trim().toLowerCase()).some((rule) =>
23:const checkFiles = (list, { accept, maximumSize } = {}) => {
35:const setFiles = (input, files) => {
37:  files.forEach(f => transfer.items.add(f));
43: * dropped files, and nothing else is decided here. Returns a function that stops it.
44: * @param {HTMLElement} zone @param {(files: File[]) => void} onFiles
45: * @returns {() => void}
47:const dropZone = (zone, onFiles) => {
49:  const leave = () => zone.classList.remove('over');
50:  done.listen(zone, 'dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
52:  done.listen(zone, 'drop', (e) => {
57:  return () => done.undo();
64: * The refused files are an Alert (danger, role="alert"). Returns a function that stops.
66: * @returns {() => void}
68:const fileDrop = (root) => {
71:  if (!input || !zone) return () => {};
81:  const preview = (f) => {
87:  const row = (f) => {
93:  const draw = (rejected) => {
94:    alert.replaceChildren(...rejected.map(r => make('div', null, {}, r)));
100:      label: f => f.name,
101:      onRemove: (_item, index) => use(files.filter((_f, j) => j !== index), []),
105:  const use = (next, rejected) => {
111:  const take = (incoming) => {
117:  done.listen(input, 'change', () => take([ ...input.files ]));
118:  done.add(dropZone(zone, (dropped) => { if (!input.disabled) take(dropped); }));
119:  return () => {
```

Task's grep (`grep -rn "FileDrop" core components styles markup | head -80`). `components/` exists on master and has no FileDrop hit:

```
core/components.js:178:// FileDrop: drop zone, checks and the list of chosen files (core/file-drop.js).
core/file-drop.js:61: * fileDrop: FileDrop's behavior (components/ui/file-drop.js) on its server-rendered markup, for the plain-JS engine:
styles/components/form.css:78:/* FILE DROP (FileDrop in components/ui/file-drop.js): a dashed zone ([data-drop-zone]: border border-dashed bg-muted
markup/settings.json:31:  "FileDrop": {"kind": "component", "admin": [], "settings": {"name": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "label": {"type": "text", "about": "The zone's text", "default": "Drop files here or click to choose", "sanitize": "text"}, "hint": {"type": "text", "about": "A line under it: the limits, e.g. \"PNG or JPG, up to 5 MB\"", "sanitize": "text"}, "accept": {"type": "text", "about": "As the input's: \".pdf, image/*\"", "sanitize": "text"}, "multiple": {"type": "boolean", "about": "Several files; each drop or pick adds to the list", "default": false, "sanitize": "boolean"}, "maximumSize": {"type": "number", "about": "Largest file, in bytes", "sanitize": "number"}}, "version": 2},
```

Found by a wider grep (not in the task's list, so noted here): the server markup is `scripts/markup-renderers/forms.mjs:47-55`, and the e2e specs are `tests/e2e/file-drop.spec.mjs`, `tests/e2e/lazy-setups-forms-theme.spec.mjs` (line 55) and `tests/e2e/touch-targets.spec.mjs` (line 12). `core/components.js:179` loads `fileDrop` lazily. `core/removable-list.js` (shared with TagInput, `core/tag-input.js:6`) draws the chosen-files rows.

## Table

Support column: `docs/SUPPORT-MATRIX.md` lists no browser feature. Part 1 lists Chromium only for the automated tests, and the browser choice (Q1) is open in Part 2. So every `yes` or `partly` row says `support: unclear`. Rows marked `no` have no native feature to check (`n/a`).

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/file-drop.js:6 `fileSize` | Formats a byte count as "2.4 MB" | no | none | n/a | No HTML element or attribute formats a byte count. |
| core/file-drop.js:13 `accepts` | Tests one file's name or MIME type against the `accept` list | partly | `accept` attribute on `input type="file"` | support: unclear | MDN (input/file): "The `accept` attribute doesn't validate the types of the selected files; it provides hints". So the check stays in JS. |
| core/file-drop.js:23 `checkFiles` (type part) | Refuses a file whose type is not in `accept` | partly | `accept` attribute | support: unclear | Same as `accepts`: the picker hints only, and drops never pass through the picker. |
| core/file-drop.js:23 `checkFiles` (size part, line 28) | Refuses a file larger than `maximumSize` and gives the reason | no | none | n/a | No HTML attribute limits a file's size. The reason text is ours. |
| core/file-drop.js:35-39 `setFiles` | Copies the files into `input.files` through `new DataTransfer()` and `items.add`, so the form post sends them | no | none | n/a | MDN (input/file): "You cannot set the value of a file picker from a script." MDN (HTMLInputElement/files) does not say whether `files` can be assigned. The `DataTransfer` page was not read. See "Open for Marcos". |
| core/file-drop.js:47-49 `dropZone` (start, `leave`) | Keeps the drag handling of the zone, and removes the `over` class | partly | `dragleave` event (HTML Drag and Drop API) | support: unclear | The event is native. The class change is JS (no HTML state for "a file is over this element" was found in the pages checked). |
| core/file-drop.js:50 `dragover` handler | Calls `preventDefault` and adds the `over` class | partly | HTML Drag and Drop API: canceling `dragover` makes an element a drop target (MDN: "Any element can become a drop target by canceling the `dragover` event that fires on it with `preventDefault()`") | support: unclear | The drop-target part is native. The `over` class that styles the zone (form.css line 82) is JS. |
| core/file-drop.js:51 `dragleave` handler | Removes the `over` class when the drag leaves the zone | partly | `dragleave` event (HTML Drag and Drop API) | support: unclear | Event is native; the class change is JS. |
| core/file-drop.js:52-56 `drop` handler | Calls `preventDefault`, removes `over`, and passes `dataTransfer.files` to `onFiles` | partly | `drop` event and `DataTransfer.files` (HTML Drag and Drop API) | support: unclear | MDN: "The `drop` event only fires on drop targets, and it is the only time you can read the drag data store." Its `files` property is not described on the HTML Drag and Drop page (not read on its own page). |
| core/file-drop.js:68-71 `fileDrop` (start) | Finds the input and the zone; returns a no-op stop if either is missing | no | none | n/a | Lookup of the component's parts. |
| core/file-drop.js:72 `rules` | Reads `accept` from the input and `data-maximum-size` from the root | no | none | n/a | Reading the component's settings. |
| core/file-drop.js:76 alert (`make('div', ..., { role: 'alert', hidden: true })`) | Creates the refused-files Alert, hidden | partly | `hidden` attribute and `role="alert"` written in the server markup | support: unclear | The element and its attributes can be in the server markup (see Changes). Its text is JS. |
| core/file-drop.js:77-78 chosen-files list (`make('ul', ..., { hidden: true })`, `aria-label="Chosen files"`) | Creates the list of chosen files, hidden | partly | `hidden` attribute and `aria-label` written in the server markup | support: unclear | Same as the alert: the element can be server markup; its rows are JS. |
| core/file-drop.js:79 `root.append(alert, list)` | Adds the alert and the list under the root | no | none | n/a | Only needed because the elements are made in JS (see Changes). |
| core/file-drop.js:81-86 `preview` (non-image branch) | Shows an `<i class="fa-solid fa-file" aria-hidden="true">` for a file that is not an image | partly | `aria-hidden="true"` on a native element | support: unclear | The icon element is native; choosing it per file is JS. |
| core/file-drop.js:83-85 `preview` (image branch) | Makes an object URL for the image and shows an `<img alt="">` | partly | `img` element with `alt=""` | support: unclear | The `img` is native; its `src` is a script-made URL. `URL.createObjectURL` was not read on MDN; the reason it stays is that `img src` takes a URL, not a `File`. |
| core/file-drop.js:84 `urls.push(url)` and :96, :121 `URL.revokeObjectURL` | Keeps the object URLs and frees them on each redraw and on stop | no | none | n/a | Object URLs have to be made and freed by script (`URL.revokeObjectURL` not read on MDN). |
| core/file-drop.js:87-91 `row` | Builds a row with the preview, the file name (`text-truncate`) and its size from `fileSize` | no | none | n/a | No HTML element lists the chosen files of a file input. The rows exist only for the current selection. |
| core/file-drop.js:94 `alert.replaceChildren` | Writes one `div` per refused file, with its reason | no | none | n/a | The reasons come from `checkFiles`. Written from state. |
| core/file-drop.js:95 and :103 `alert.hidden`, `list.hidden` | Shows or hides the alert and the list from the state | partly | `hidden` attribute (MDN global attribute `hidden`) | support: unclear | The attribute is native; the state that sets it is JS. |
| core/file-drop.js:98-102 `removableList` (shared with TagInput) | Draws one row per chosen file, each with a remove button (`aria-label` "Remove <name>"); calls `onRemove` | no | none | n/a | Draws from the current files; the remove buttons and their labels are built by `core/removable-list.js` and `iconButton`. Not audited here (shared helper, see Open). |
| core/file-drop.js:101 `onRemove` | Removes one file and calls `use` | no | none | n/a | A file input cannot drop one file from its selection. Not stated on the MDN page checked for `input/file`; the reason rests on the page's "You cannot set the value of a file picker from a script". |
| core/file-drop.js:105-110 `use` (`setFiles` call, :107) | Stores the list, sets the input's files | no | none | n/a | See `setFiles` above. |
| core/file-drop.js:109 `marccent:files` CustomEvent | Tells the page the chosen files changed (bubbles) | no | none | n/a | The event name and detail are ours. A native `change` event exists (row for :117) but does not fire on a script's assignment, not confirmed on the pages checked. |
| core/file-drop.js:111-113 `take`, `multiple` branch | With `multiple`, adds to the list; without it, keeps one file | partly | `multiple` attribute on `input type="file"` (MDN: "the file input allows the user to select more than one file") | support: unclear | The attribute decides one or several files. The merge with earlier files is JS. |
| core/file-drop.js:112-114 `checkFiles` call in `take`, `draw` for no accepted files | Passes the accepted and refused files on | partly | `accept` (see :13) | support: unclear | Same as `checkFiles`. |
| core/file-drop.js:117 `change` listener | Runs `take` on the input's files after a pick | partly | `change` event on `input type="file"` (MDN lists `change`, `input`, `cancel`) | support: unclear | The native event fires on a pick. The check and the merge are JS. |
| core/file-drop.js:118 `!input.disabled` check on drop | Ignores a drop while the input is disabled | partly | `disabled` attribute on the input | support: unclear | The attribute is native. That a disabled input does not stop drops on its label is inferred from the DOM; not stated on the MDN pages checked. |
| core/file-drop.js:119-124 stop (`done.undo`, URL revoke, `alert.remove`, `list.remove`) | Removes the listeners, revokes the URLs, removes the alert and the list | no | none | n/a | Lifecycle. `core/components.js:179` calls the stop function. |
| Zone click and keyboard (markup, forms.mjs:51-54; form.css:83-86) | Clicking the zone, or pressing a key on the focused input, opens the picker | yes | `label for` the input, with the input visually hidden (`class="visually-hidden"`) | support: unclear | Already native, no JS in this path. The focus ring is CSS (`:has(> input:focus-visible)`, form.css line 85). |

## Changes

- `scripts/markup-renderers/forms.mjs:47-55` (server markup) and `core/file-drop.js:76-79`: the alert and the chosen-files list are created by `make()` in JS, with `hidden`, `role` and `aria-label` set by script. Now: JS creates both when the component starts. Replacement: the server markup writes `<div hidden role="alert" ...></div>` and `<ul hidden aria-label="Chosen files" ...></ul>` once, and JS only fills them and toggles `hidden` (rows 76-79, 95, 103). Support: `support: unclear`, see "Open for Marcos".
- No other change. The zone (`label for` the input over a visually hidden input) is already the native part. Everything else stays JS (see the next list).

Not a native change, named here so it is not lost (rule 3: not fixed in this audit):
- `core/file-drop.js:61` and `styles/components/form.css:78` name `components/ui/file-drop.js`, which does not exist on master. Comment fix only.

## JS still needed

- core/file-drop.js:6 `fileSize`: no HTML element or attribute formats a byte count.
- core/file-drop.js:13 `accepts` and :23 `checkFiles`: `accept` is a hint for the picker only (MDN), drops never use the picker, and no HTML attribute limits file size.
- core/file-drop.js:35-39 `setFiles`: needed so the form post sends a dropped or changed selection. The only route in the pages checked is `DataTransfer` (its page not read, see "Open for Marcos").
- core/file-drop.js:47-57 `dropZone`: the `over` class and the drop handling. A drop target can be made native with `dragover` cancelation, but the `over` styling is JS; no HTML state for "a file is over this element" was found.
- core/file-drop.js:81-96 `preview`, `row`, `draw`, object URLs: the rows and previews depend on the current files, and an image preview needs a script-made URL.
- core/file-drop.js:98-101 `removableList` and `onRemove`: one file cannot be removed from an input's selection; the rows are JS.
- core/file-drop.js:105-115 `use`, `take`, the `marccent:files` event, and the `change` listener: the check, the merge with earlier files, and the event are ours.
- core/file-drop.js:118 `!input.disabled` check: the native attribute exists; the check on the drop path is JS.
- core/file-drop.js:119-124 stop: lifecycle.

## Open for Marcos

- **support: unclear, every `yes` and `partly` row.** `docs/SUPPORT-MATRIX.md` lists no browser feature (`hidden`, `accept`, `multiple`, `aria-label`, `role`, `label for`, HTML drag and drop, `DataTransfer`, `input type="file"`). Its browser choice (Q1) is open. Options: (A) add a browser-feature list to SUPPORT-MATRIX.md, with the browsers that have each feature, and check these rows against it. (B) Decide each feature alone. **Recommendation: A**, because rule 13.3 says a feature is used only when the matrix lists it. This is a rule question, so it is Marcos's to decide.
- **Setting `input.files` (lines 35-39).** MDN (HTMLInputElement/files) does not say whether `files` can be assigned, and the `DataTransfer` page (which should show `items.add` and `files`) was not read. `setFiles` depends on both. Needs those two MDN pages read, or Marcos's decision.
- **Blocker: task 185 (TagInput audit) is not merged.** On 2026-12-29 `gh pr list` shows PR #1740 "Task 185: Native-HTML audit of TagInput" OPEN (branch `agentq/issue-1727`), and issue #1727 OPEN. This audit must not merge before #1740 merges, per `docs/audits/native-first/README.md`.
- **Old audit on master.** `docs/audits/native-first/file-drop.md` on master (head 31130e33, 2026-12-24) was written against an older `core/file-drop.js` (its line numbers, `draw` and the `hidden` toggles, do not match the current file). This version replaces it.
- **Bug, found, not fixed (rule 3).** `markup/settings.json` gives FileDrop a `maximumSize` setting, and `core/file-drop.js:72` reads `data-maximum-size`, but `scripts/markup-renderers/forms.mjs:47-55` never writes that attribute. So for server-rendered FileDrop the size check never runs. Suggested: a `bug` issue in marccent-theme. Marcos decides whether to file it.
- **Not read on MDN:** `DataTransfer` and `DataTransfer.items.add`, `URL.createObjectURL`, `URL.revokeObjectURL`, the `role` and `aria-label` attributes, and the exact firing rules of `change`. The rows that name them say so.
- **Shared helper not audited:** `core/removable-list.js` (used by TagInput too) is outside this task's file list. Its rows are `no` here; its own audit is TagInput's (task 185).
