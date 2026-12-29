MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input, https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation and https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid
# Native-HTML audit: Form (and StepForm)
Task: 178. Issue: marcoscenteno89/marccent-theme#1720. Head: 5424cdf18ec81709a3d93b944b53db80795c5609 (master). Date: 2026-12-29.

Scope: `core/forms.js` (define `form` at line 78, define `step-form` at line 89), `core/file-drop.js` and `core/tag-input.js` (only the parts that validate or submit a form), `scripts/markup-renderers/forms.mjs` (the Field, Form and StepForm markup), the Field, Form, Step and StepForm entries in `markup/settings.json`, `styles/components/form.css`, `styles/components/button.css` (the disabled selectors only) and `docs/SUPPORT-MATRIX.md`.

What was verified and what was inferred:
- Verified by reading the files at the head above, and by the grep output below: every line number, setting name, attribute and class in this audit. Line numbers differ from the earlier audit of this component (on master as `docs/audits/native-first/form.md`, written at head f9801e89): the code moved, and this file replaces it.
- Read from the MDN pages named on line 1 (fetched as text with curl on 2026-12-29, not in a browser): `form` (`novalidate` and its overrides), `input` (the `type` values `email`, `tel`, `url`, `number`; `inputmode`), the Constraint validation guide (intrinsic and basic constraints; `checkValidity()`, `reportValidity()`), and `:user-invalid` ("after the user has interacted with it"; it matches between a failed submit attempt and the next interaction). The fetched text has no browser-support table, and no statement that the browser focuses the first invalid control.
- Inferred, not verified: that the browser focuses the first invalid field on submit (question f). The MDN text read does not say so.
- Inferred, not verified: that on a StepForm, a field in a `hidden` step still takes part in the native submit check, and that the browser cannot focus it. Question d relies on this; it needs a browser run.
- Not checked: any browser run (no Playwright run was made for this audit), the rest of `lib/`, and `components/ui/` (absent, see Searched).

## Searched
Command (run from the repo root at the head above):
`grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>\|validity\|checkValidity\|setCustomValidity\|preventDefault\|FormData\|fetch(" components/ui/form.js components/ui/field.js core/forms.js core/file-drop.js core/tag-input.js`

Output (the two `ugrep` warnings are the files that do not exist on master):
```
ugrep: warning: components/ui/form.js: No such file or directory
ugrep: warning: components/ui/field.js: No such file or directory
core/file-drop.js:6:const fileSize = (bytes) => {
core/file-drop.js:13:const accepts = (file, accept) => !accept || accept.split(',').map(s => s.trim().toLowerCase()).some((rule) =>
core/file-drop.js:23:const checkFiles = (list, { accept, maximumSize } = {}) => {
core/file-drop.js:35:const setFiles = (input, files) => {
core/file-drop.js:37:  files.forEach(f => transfer.items.add(f));
core/file-drop.js:43: * dropped files, and nothing else is decided here. Returns a function that stops it.
core/file-drop.js:44: * @param {HTMLElement} zone @param {(files: File[]) => void} onFiles
core/file-drop.js:45: * @returns {() => void}
core/file-drop.js:47:const dropZone = (zone, onFiles) => {
core/file-drop.js:49:  const leave = () => zone.classList.remove('over');
core/file-drop.js:50:  done.listen(zone, 'dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
core/file-drop.js:52:  done.listen(zone, 'drop', (e) => {
core/file-drop.js:53:    e.preventDefault();
core/file-drop.js:57:  return () => done.undo();
core/file-drop.js:64: * The refused files are an Alert (danger, role="alert"). Returns a function that stops.
core/file-drop.js:66: * @returns {() => void}
core/file-drop.js:68:const fileDrop = (root) => {
core/file-drop.js:71:  if (!input || !zone) return () => {};
core/file-drop.js:81:  const preview = (f) => {
core/file-drop.js:87:  const row = (f) => {
core/file-drop.js:93:  const draw = (rejected) => {
core/file-drop.js:94:    alert.replaceChildren(...rejected.map(r => make('div', null, {}, r)));
core/file-drop.js:100:      label: f => f.name,
core/file-drop.js:101:      onRemove: (_item, index) => use(files.filter((_f, j) => j !== index), []),
core/file-drop.js:105:  const use = (next, rejected) => {
core/file-drop.js:111:  const take = (incoming) => {
core/file-drop.js:117:  done.listen(input, 'change', () => take([ ...input.files ]));
core/file-drop.js:118:  done.add(dropZone(zone, (dropped) => { if (!input.disabled) take(dropped); }));
core/file-drop.js:119:  return () => {
core/forms.js:26:const setState = (form, button, state) => {
core/forms.js:45:const submitter = (form) => {
core/forms.js:48:  return async (e) => {
core/forms.js:49:    e.preventDefault();
core/forms.js:55:    const detail = { values: formValues(form), form, wait: (promise) => { pending = promise; } };
core/forms.js:68:        timer = setTimeout(() => setState(form, button, undefined), SETTLED_MS);
core/forms.js:78:define('form', (form) => {
core/forms.js:89:define('step-form', (form) => {
core/forms.js:95:  let current = Math.max(0, steps.findIndex((s) => !s.hidden));
core/forms.js:97:  const valid = (i) => [ ...steps[i].elements ].every((el) => el.reportValidity());
core/forms.js:98:  const show = (to) => {
core/forms.js:100:    steps.forEach((s, i) => { s.hidden = i !== to; });
core/forms.js:101:    tabs.forEach((t, i) => (i === to ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current')));
core/forms.js:109:  const go = (to) => {
core/forms.js:119:    ...tabs.map((t, i) => listen(t, 'click', () => go(i))),
core/forms.js:120:    listen(back, 'click', () => go(current - 1)),
core/forms.js:121:    listen(next, 'click', () => { if (current < last) go(current + 1); }),
core/forms.js:124:  return () => undo.forEach((stop) => stop());
core/tag-input.js:16:const addTags = (tags, text, maximum = 0) => {
core/tag-input.js:26:    if (out.some((t) => t.toLowerCase() === tag.toLowerCase())) {
core/tag-input.js:35:const isCommit = (e) => e.key === 'Enter' || e.key === ',';
core/tag-input.js:41: * input in step. Says so with a marccent:tags event (detail: the tags). Returns a function that stops.
core/tag-input.js:43: * @returns {() => void}
core/tag-input.js:45:const tagInput = (root) => {
core/tag-input.js:50:    return () => {};
core/tag-input.js:55:  const use = (next) => {
core/tag-input.js:59:      render: (tag) => {
core/tag-input.js:64:      onRemove: (_tag, index) => {
core/tag-input.js:65:        use(tags.filter((_, j) => j !== index));
core/tag-input.js:70:      rowAttributes: (tag) => ({ 'data-component': 'tag', 'data-name': tag }),
core/tag-input.js:75:  const commit = () => {
core/tag-input.js:79:  const key = (e) => {
core/tag-input.js:81:      e.preventDefault();
core/tag-input.js:88:  const paste = (e) => {
core/tag-input.js:93:    e.preventDefault();
core/tag-input.js:97:  const focus = (e) => {
core/tag-input.js:109:  return () => {
```

Also searched, with the result:
- `components/ui/form.js`, `components/ui/field.js`, `components/ui/date-time.js`, `components/ui/button.js`: the `components/ui/` folder does not exist on master. `core/forms.js:1-4` says Form and StepForm were in `components/ui/form.js`, removed by task 129. The date-time and button pieces are `core/date-time.js` and `core/set-button.js`; `core/date-time.js` does not touch a form, and `core/set-button.js` (used by `core/forms.js:106-107`) is covered in row 7.
- `SUPPORT-MATRIX.md` at the repo root: does not exist. The file is `docs/SUPPORT-MATRIX.md`, which is used here.
- `scripts/markup-renderers/forms.mjs` (named in the task): not in the grep, because the grep names the files above. It is read for Field, Form and StepForm: `field()` at lines 32-39, `submit()` at 58-59, `form()` at 62-66, `stepForm()` at 69-83.
- `setCustomValidity`, `checkValidity`, `novalidate`: no hit in `core`, `lib`, `scripts`, `components`, `styles` or `markup` (`grep -rln`). So no form on a page is `novalidate`, and no custom message is set.
- `marccent:submit` and `marccent:step`: defined and dispatched only in `core/forms.js` (the docs of the events are in the same file). No other file listens for them.
- Form `success` (`markup/settings.json`, Form entry): no code renders it or focuses it. The only `success` hits in `core`, `lib` and `scripts` are class names (`btn success`, `bg-success`, the toast tone) and `core/forms.js:19` and `:33` (the Done state of the submit button).
- `styles/components/form.css:45-50`: `.input:user-invalid` (border and focus), `.input:disabled`, and `.field:has(> :required)` (the required marker). Nothing in form.css validates.

## Table
The JS rows are the grep hits in `core/forms.js`, `core/file-drop.js` and `core/tag-input.js`, grouped by function; the line numbers in the first column list every hit that the row covers. Hits that are not behavior (comments, and drawing helpers that only build the list on screen) are listed under the table with their reason. Rows 1 to 11 are Form and StepForm, rows 12 to 20 are the parts of FileDrop and TagInput that submit or validate, and rows 21 to 29 answer the nine questions of step 4 of the task file.

Each `yes` or `partly` row names its feature. The `Support` column is taken from `docs/SUPPORT-MATRIX.md`: that file lists no HTML feature (only Node, Playwright, browsers, WordPress, PHP and screen widths; Part 1 of the file), so every such answer is `support: unclear`.

| # | JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|---|
| 1 | `core/forms.js:45-49, 55, 122` `submitter` and its `submit` listener | Calls `preventDefault()` (no page navigation), ignores a second submit while busy, builds `detail` (`values`, `form`, `wait`) and dispatches `marccent:submit`, then waits for the page's promise. The StepForm also attaches it on its own `submit` (line 122). | partly | `submit` event, `preventDefault()`, `FormData` (through `formValues`, `lib/helpers.js:37`) | support: unclear | The page's handler and the wait for its promise are our event contract; native has no event that waits for a promise. |
| 2 | `core/forms.js:26-42` `setState` | Swaps the submit button's icon, adds `success` or `danger`, sets `disabled` while loading, sets `data-state`, writes the text of the `role="status"` span, and sets or removes `aria-busy` on the form. | partly | `disabled` attribute, `aria-busy`, `role="status"` (live region) | support: unclear | The icon and color swap, and the text for each state, are not native. |
| 3 | `core/forms.js:52, 68` `clearTimeout` and `setTimeout(…, SETTLED_MS)` | After `SETTLED_MS` (2500 ms) puts the button back to idle; a new submit cancels the pending timer. | no | none | n/a | Native has no timer that resets a control's state. |
| 4 | `core/forms.js:78-81` `define('form')` | Binds the submit handler (row 1) to each `form` with `data-component="form"`, through `listen`. Returns the stop function. | no | n/a | n/a | Setup code that connects rows 1 and 2 to the markup. |
| 5 | `core/forms.js:89-93` `define('step-form')`: lookups and early return | Finds the steps (`fieldset[data-component~="step"]`, line 90), the tabs (`button[data-name]`, line 91) and Back and Next (line 92); returns if any is missing (line 93). | no | n/a | n/a | Setup code that connects rows 6 to 10 to the markup. |
| 6 | `core/forms.js:97` `valid(i)` | Calls `reportValidity()` on every element of step `i`; `every` stops at the first invalid one. | partly | `reportValidity()`, the constraint attributes (rows 21 to 25) | support: unclear | Choosing which steps are checked when moving forward is JS. Native has no multi-step check. |
| 7 | `core/forms.js:98-108` `show(to)` | Sets `hidden` on each step (line 100), `aria-current="step"` on the tabs (line 101), `disabled` on Back (line 102), the `disabled` class on Back (line 103), Next's `type` (submit on the last step, line 104), and its label and icon (lines 106-107, through `core/set-button.js`). | partly | `hidden` attribute, `aria-current`, `disabled`, `button` `type` | support: unclear | Switching which step shows, and the Next-to-Submit switch, are JS. The attributes are native. The `.disabled` class (line 103) is not needed (Change 5). |
| 8 | `core/forms.js:95` `current` (first visible step) | Reads which step the server-rendered markup shows first (the one without `hidden`), and starts from it. | partly | `hidden` attribute | support: unclear | Reading the state back is JS; the attribute itself is native. |
| 9 | `core/forms.js:109-115` `go(to)` | Calls row 6 for each step from `current` up to `to` (line 110), stops at the first invalid one by calling `show` on it; else calls `show(to)` (line 111) and dispatches `marccent:step` with `index` and `values` (lines 112-114). | no | n/a | n/a | No native multi-step form element. The `marccent:step` event is our contract. |
| 10 | `core/forms.js:119-121` click listeners on the tabs, Back and Next | A tab click calls `go(i)`; Back calls `go(current - 1)`; Next calls `go(current + 1)` only when not on the last step. | partly | `<button type="button">` and `click` | support: unclear | The buttons are native; what a click does to the steps is JS. |
| 11 | `core/forms.js:124` teardown (`undo`) | Removes every listener when the page drops the component. | no | n/a | n/a | Our lifecycle; no native equivalent. |
| 12 | `core/file-drop.js:13-16` `accepts` and `core/file-drop.js:23-32` `checkFiles` (lines 27-28: the type and the size) | Checks each dropped or picked file against the input's `accept` list and against `data-maximum-size`, and gives a reason for each refused file. | partly | `accept` attribute (rendered at `forms.mjs:54`) on the picker. No native maximum size. | support: unclear | The picker checks `accept`, but a drop does not, so JS checks both. No native attribute gives a maximum size. Owned by FileDrop (task 186). |
| 13 | `core/file-drop.js:35-39` `setFiles` (`DataTransfer`, lines 36-38) | Puts the accepted files into the file input (`input.files`), so the form posts them. | partly | `DataTransfer` and the `input.files` property | support: unclear | Setting the input's files from a drop needs `DataTransfer`; no attribute does it. Owned by FileDrop (task 186). |
| 14 | `core/file-drop.js:47-58` `dropZone` (lines 50-56: `dragover`, `dragleave`, `drop`, `preventDefault`) | Lights the zone (`.over`) while files are dragged over, and passes the dropped files on. | partly | `dragover`, `dragleave` and `drop` events (native events, no native drop zone) | support: unclear | There is no native drop zone; the events are native and the look is JS. Owned by FileDrop (task 186). |
| 15 | `core/file-drop.js:68-72` `fileDrop` setup | Finds the input and zone; reads `accept` and `data-maximum-size`; returns if either is missing. | no | n/a | n/a | Setup code. Owned by FileDrop (task 186). |
| 16 | `core/file-drop.js:105-118` `use`, `take` and the `change` listener (line 117) | Stores the chosen files, redraws the list and the refused-file Alert, and fires `marccent:files`. The `change` listener (line 117) is native. | partly | `change` event on `<input type="file">`, `role="alert"` | support: unclear | The list of chosen files, the refusal reasons and the removal are JS. Owned by FileDrop (task 186). |
| 17 | `core/file-drop.js:119-124` teardown | Removes the listeners and the list and Alert it added. | no | n/a | n/a | Our lifecycle. Owned by FileDrop (task 186). |
| 18 | `core/tag-input.js:16-32` `addTags` and `core/tag-input.js:35` `isCommit` | Splits typed text on commas, trims, drops empty tags, tags already there (case ignored, line 26) and tags past the maximum (line 23). `isCommit` (Enter or comma). | no | n/a (`datalist` gives suggestions, not rules) | n/a | No native tag list or per-item rule. Owned by TagInput (task 185). |
| 19 | `core/tag-input.js:55-74` `use` (hidden value, redraw, entry disabled, `marccent:tags`) and `core/tag-input.js:81, 93` `preventDefault` | Keeps the hidden `<input>` (the field the form posts) as the tags joined by commas (line 57), draws the list, disables the entry at the maximum (line 72), and dispatches `marccent:tags` (line 73). The hidden input is submitted by the form natively; nothing here submits. | partly | `<input type="hidden">` (submitted with the form), `<datalist>`, `keydown`, `paste` events | support: unclear | The chip list and the tag rules are JS. Owned by TagInput (task 185). |
| 20 | `core/tag-input.js:79-107` `key`, `paste`, `commit` (on `blur`), `focus` and their listeners | Enter or comma commits the text; Backspace on an empty entry removes the last tag; a paste with a comma becomes tags at once; blur commits; a click on the box focuses the entry. | partly | `keydown`, `paste`, `blur`, `click` events | support: unclear | The events are native; the tag rules they call are JS. Owned by TagInput (task 185). |
| 21 | (question a) required fields | `required` is rendered from `f.required` (`forms.mjs:36` for a textarea, `:38` for an input). `markup/settings.json` Field declares no `required` (Change 1, Open 3). | yes | `required` | support: unclear | n/a. Browser validates it on submit and in `reportValidity()`. |
| 22 | (question b) email, phone, URL and number types | `type` is rendered from `f.type` (`forms.mjs:36, 38`). `markup/settings.json` Field declares no `type` (Change 1). MDN text read: `email` and `url` have intrinsic constraints; `tel` has none (only `pattern`); `number` takes `min`, `max` and `step`. `inputmode` and `autocomplete` are not rendered. | yes | `type="email"`, `"tel"`, `"url"`, `"number"` | support: unclear | n/a. |
| 23 | (question c) pattern and length limits | Not rendered: no setting for them in `markup/settings.json`, and `forms.mjs:36, 38` do not write them. | yes (not rendered yet) | `pattern`, `min`, `max`, `minlength`, `maxlength` | support: unclear | n/a. Changes 1 and 2. MDN text read: `minlength` and `maxlength` limit what the user types, not a value set by script. |
| 24 | (question d) submit blocked while invalid | No JS. Forms have no `novalidate` (none in the repo, see Searched), so the browser checks the fields before a submit event and does not fire it while a field is invalid. The StepForm's Next before the last step is `type="button"` (row 7), so it is checked by row 6 instead. Inferred for a hidden step: see "Not checked". | yes (inferred) | Constraint validation on submit (blocked unless `novalidate` is set) | support: unclear | n/a. Not run in a browser. |
| 25 | (question e) error messages shown per field | No JS message. The browser's own message is shown by `reportValidity()` (row 6) and by a failed submit. Styling: `.input:user-invalid` (`styles/components/form.css:47-48`) after the user has interacted (MDN: `:user-invalid` matches after a submit attempt and until the next interaction). No `setCustomValidity` in the repo, so no custom text. | partly | Browser message (`reportValidity()`), `:user-invalid`, `setCustomValidity(message)` for custom text | support: unclear | Custom text needs `setCustomValidity()` in JS. None is used today. |
| 26 | (question f) focus moved to the first invalid field | No JS. Inferred: the browser focuses the first invalid control on submit and in `reportValidity()`. | yes (inferred) | Browser default focus on an invalid control | support: unclear | n/a. Not in the MDN text read; not run in a browser. Check before relying on it. |
| 27 | (question g) StepForm moving between steps | Rows 5 to 11. | partly | `hidden`, `aria-current`, `reportValidity()` | support: unclear | Moving between steps and checking only the steps passed through is JS. |
| 28 | (question h) success content shown in the form's place | Not implemented. `markup/settings.json` Form declares `success` ("Shown in the form's place once it's sent (a thank-you), and focused"). No code renders it or focuses it (see Searched). | partly | `hidden` attribute to hide the form, `tabindex="-1"` and `.focus()` to focus the success block | support: unclear | Hiding the form and focusing the success block after a submit needs JS. Open 1. |
| 29 | (question i) the submit button | `scripts/markup-renderers/forms.mjs:58-59` renders `<button type="submit" class="btn primary">` with `aria-label`, `title`, the paper-plane icon and an empty `role="status"` span. Its loading state is row 2. | yes | `<button type="submit">`, the `submit` event of `form` | support: unclear | The element is native. Its loading state is JS (row 2). |

Hits in the grep that are not behavior (listed so every hit is accounted for):
- `core/file-drop.js:6-10` `fileSize`: formats a size for a message ("2.4 MB"). Text only. Not form behavior.
- `core/file-drop.js:43-45` and `:64-66`: the `=>` in JSDoc comments. Comments. Not behavior.
- `core/file-drop.js:81-91` `preview` and `row`: build the image or icon and the name cell of each chosen file. Drawing only; the rules are in row 12 and 16.
- `core/file-drop.js:94` (`make('div', null, {}, r)`) and `:100` (`label: f => f.name`): drawing the refusal text and the file label. Drawing only.
- `core/tag-input.js:41-43`: JSDoc comment. Comment.
- `core/tag-input.js:59-70` (`render`, `rowAttributes`): draw each tag and its attributes. Drawing only; the rules are in row 18.

## Changes
1. `markup/settings.json` Field (line 30): declare `required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete` and `inputmode`. Now: Field declares only `name`, `label`, `as` and `content`, but the renderer reads `f.required` and `f.type` (`forms.mjs:36, 38`) and the other seven are not read. Replacement: the same attributes as settings, so a page can set them.
2. `scripts/markup-renderers/forms.mjs:35-38` `field()`: render the attributes of Change 1 on the `<input>` and the `<textarea>`, with the existing `attr()` and `flag()` helpers. Now: only `required` and `type`. Replacement: the native attributes, no JS.
3. `scripts/markup-renderers/forms.mjs:35-38` `field()`: render `as: select` as a native `<select>`. Now: any `as` other than `textarea` renders an `<input>`, although Field's `as` lists `select` among its choices (`markup/settings.json`, Field). Replacement: a native `<select>`. It needs a way to give the options, which Field does not have; that is a design choice for Marcos (Open 4).
4. Not native, found while reading: `scripts/markup-renderers/forms.mjs:59` `submit()` hard-codes the `paper-plane` icon, though Form declares `submitIcon` (default `paper-plane`, `markup/settings.json` Form); and `forms.mjs:65` `form()` always renders the button, so Form's `submitLabel: false` ("false for no button") renders a button labelled `false` (`esc(false)` is `"false"`, `lib/util/escape.js:3`; not run in a browser). Replacement: read `submitIcon`, and render no button when `submitLabel` is `false`.
5. `core/forms.js:103` `show()` and `scripts/markup-renderers/forms.mjs:79` (the Back button's markup): remove the `.disabled` class from Back (`classList.toggle('disabled', …)` and `class="btn-link disabled"`). Now: `disabled` (line 102) and the class are both set. Replacement: the `disabled` attribute alone. `styles/components/button.css:121` already matches `.btn-link:disabled`.

Nothing else changes. The native part is already in place for rows 1, 2, 6, 7, 10, 12 to 14, 16, 19, 20 and 29 (the elements, attributes and APIs), and what remains is in "JS still needed".

## JS still needed
- `core/forms.js:45-55, 122` (row 1): `preventDefault()` on submit, the `marccent:submit` event with `values`, `form` and `wait(promise)`. Native cannot: the page's own handler must run on submit, and the submit button must wait for its promise.
- `core/forms.js:26-42` (row 2): the loading, done and error states of the submit button (icon, color, `data-state`, live-region text). Native has `disabled` and `aria-busy`, but no loading state for a button.
- `core/forms.js:52, 68` (row 3): the 2.5 s reset to idle, and the cancel of that timer on a new submit. Native has no timer for a control.
- `core/forms.js:95-108` (rows 7 and 8): the step on show, the Next-to-Submit label and icon switch on the last step. Native has no multi-step form and no label switch.
- `core/forms.js:97, 109-115` (rows 6 and 9): checking only the steps passed through, with `reportValidity()`, and the `marccent:step` event. Native has no multi-step check.
- `core/forms.js:119-121` (row 10): what a tab, Back or Next click does to the steps.
- `core/file-drop.js:13-32` (row 12): the maximum file size, which no native attribute gives; and the check of `accept` on a drop, which the picker does not do.
- `core/file-drop.js:35-124` (rows 13 to 17, Owned by task 186): the drop, the file list, the refusal Alert and its reasons.
- `core/tag-input.js:16-113` (rows 18 to 20, Owned by task 185): the tag rules, the chip list, the commit on Enter, comma and blur, the paste split and the Backspace removal.
- Custom messages (row 25): `setCustomValidity(message)` is needed for any message other than the browser's. None is used today.
- Success content (row 28): hiding the form and focusing the success block, if Open 1 says it stays.

## Support answers needed (for Hub)
Every `yes` or `partly` row above is `support: unclear`, because `docs/SUPPORT-MATRIX.md` lists none of these features. Each needs Marcos's answer before its Change goes ahead (PRODUCT-LINE.md section 4, rule 13.3). The features:
- `required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete`, `inputmode` (rows 21 to 23)
- constraint validation on submit, `reportValidity()`, `checkValidity()`, `setCustomValidity()` (rows 6, 24, 25)
- `:user-invalid` (row 25; `styles/components/form.css:47-48`)
- browser focus on the first invalid control (row 26; not verified)
- `hidden`, `aria-current`, `aria-busy`, `role="status"`, `role="alert"` (rows 2, 7, 8, 16, 28)
- `<select>` (Change 3)
- `<button type="submit">` and the `form` `submit` event (rows 1, 29)
- `DataTransfer`, the file input's `accept`, and `dragover` / `drop` (rows 12 to 14)
- `<input type="hidden">` and `<datalist>` (rows 19, 20)

## Open for Marcos
1. Form `success` (`markup/settings.json`, Form: "Shown in the form's place once it's sent, and focused") is declared, but no code renders it or focuses it. Build it as a task, or remove the setting? Not decided here.
2. Support for each feature under "Support answers needed". The matrix has none of them. Recommended: one support row per feature, decided by Marcos.
3. Field's `required` and `type` are read by the renderer but not declared in `markup/settings.json` (Change 1). Confirm the settings are to be added, not removed.
4. Change 3: how a `select` gets its options (Field has no options setting). Recommended: a choices list on Field, decided by Marcos.

## Not checked
- No browser run. Rows 24 and 26, and the hidden-step case in "What was verified", need one before a change relies on them. A check of a StepForm whose hidden step has an empty required field would show whether the browser blocks the submit and whether it can focus that field.
- Browser support of every feature named above (SUPPORT-MATRIX has no HTML rows, and the MDN text read has no support tables).
