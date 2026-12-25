MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form and https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation
# Native-HTML audit: Form (and StepForm)
Task: 178. Head: f9801e89ee2ded0d4345925c6799ee87fd471c72 (master). Date: 2026-12-24. Issue: marcoscenteno89/marccent-theme#1497.

Scope: `components/form/form.js` (define `form` at line 76, define `step-form` at line 97), the Field and Form markup in `scripts/markup-renderers/forms.mjs`, the Form, StepForm, Step and Field entries in `markup/settings.json`, `components/form/form.css`, and `docs/SUPPORT-MATRIX.md`.

What was verified and what was inferred:
- Verified by reading the files at the head above: every line number, setting name and attribute in this audit.
- Read from the two MDN pages (fetched as text, not in a browser): `novalidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, the intrinsic constraints of `email` and `url`, and the `pattern`, `min`, `max`, `minlength`, `maxlength` attributes. The fetched text had no browser-support table for any of these, and no mention of `:user-invalid`.
- Inferred, not verified: that the browser focuses the first invalid field on submit (row f). The MDN text read did not say so.
- Not checked: any browser run, the rest of `lib/`, and the other files listed under Searched.

## Searched
Command (run from the repo root on master's head):
`grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>\|validity\|checkValidity\|setCustomValidity\|preventDefault\|FormData\|fetch(" components/ui/form.js components/ui/field.js components/form/form.js core/file-drop.js core/tag-input.js`

Output (the two `ugrep` warnings are the files that do not exist on master):
```
ugrep: warning: components/ui/form.js: No such file or directory
ugrep: warning: components/ui/field.js: No such file or directory
components/form/form.js:24:const setState = (form, button, state) => {
components/form/form.js:43:const submitter = (form) => {
components/form/form.js:46:  return async (e) => {
components/form/form.js:47:    e.preventDefault();
components/form/form.js:53:    const detail = { values: Object.fromEntries(new FormData(form)), form, wait: (promise) => { pending = promise; } };
components/form/form.js:66:        timer = setTimeout(() => setState(form, button, undefined), SETTLED_MS);
components/form/form.js:76:define('form', (form) => {
components/form/form.js:82:const setLabel = (button, text, icon) => {
components/form/form.js:97:define('step-form', (form) => {
components/form/form.js:103:  let current = Math.max(0, steps.findIndex((s) => !s.hidden));
components/form/form.js:105:  const valid = (i) => [ ...steps[i].elements ].every((el) => el.reportValidity());
components/form/form.js:106:  const show = (to) => {
components/form/form.js:108:    steps.forEach((s, i) => { s.hidden = i !== to; });
components/form/form.js:109:    tabs.forEach((t, i) => (i === to ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current')));
components/form/form.js:116:  const go = (to) => {
components/form/form.js:120:      detail: { index: to, values: Object.fromEntries(new FormData(form)) }, bubbles: true,
components/form/form.js:126:    ...tabs.map((t, i) => listen(t, 'click', () => go(i))),
components/form/form.js:127:    listen(back, 'click', () => go(current - 1)),
components/form/form.js:128:    listen(next, 'click', () => { if (current < last) go(current + 1); }),
components/form/form.js:131:  return () => undo.forEach((stop) => stop());
core/file-drop.js:2:const fileSize = (bytes) => {
core/file-drop.js:9:const accepts = (file, accept) => !accept || accept.split(',').map(s => s.trim().toLowerCase()).some((rule) =>
core/file-drop.js:19:const checkFiles = (list, { accept, maximumSize } = {}) => {
core/file-drop.js:31:const setFiles = (input, files) => {
core/file-drop.js:33:  files.forEach(f => transfer.items.add(f));
core/file-drop.js:38:const el = (tag, props = {}, ...children) => {
core/file-drop.js:48: * Returns a function that stops.
core/file-drop.js:50: * @returns {() => void}
core/file-drop.js:52:const fileDrop = (root) => {
core/file-drop.js:55:  if (!input || !zone) return () => {};
core/file-drop.js:65:  const draw = (rejected) => {
core/file-drop.js:66:    alert.replaceChildren(...rejected.map(r => el('li', { textContent: r })));
core/file-drop.js:70:    list.replaceChildren(...files.map((f, i) => {
core/file-drop.js:85:      remove.addEventListener('click', () => use(files.filter((_, j) => j !== i), []));
core/file-drop.js:92:  const use = (next, rejected) => {
core/file-drop.js:98:  const take = (incoming) => {
core/file-drop.js:104:  const change = () => take([ ...input.files ]);
core/file-drop.js:105:  const over = (e) => { e.preventDefault(); zone.classList.add('over'); };
core/file-drop.js:106:  const leave = () => zone.classList.remove('over');
core/file-drop.js:107:  const drop = (e) => {
core/file-drop.js:108:    e.preventDefault();
core/file-drop.js:112:  input.addEventListener('change', change);
core/file-drop.js:113:  zone.addEventListener('dragover', over);
core/file-drop.js:114:  zone.addEventListener('dragleave', leave);
core/file-drop.js:115:  zone.addEventListener('drop', drop);
core/file-drop.js:116:  return () => {
core/tag-input.js:13:const addTags = (tags, text, maximum = 0) => {
core/tag-input.js:23:    if (out.some((t) => t.toLowerCase() === tag.toLowerCase())) {
core/tag-input.js:32:const isCommit = (e) => e.key === 'Enter' || e.key === ',';
core/tag-input.js:35:const make = (tag, className, attrs = {}) => {
core/tag-input.js:45:const tagItem = (tag, remove) => {
core/tag-input.js:49:  button.addEventListener('click', remove);
core/tag-input.js:61: * input in step. Says so with a marccent:tags event (detail: the tags). Returns a function that stops.
core/tag-input.js:63: * @returns {() => void}
core/tag-input.js:65:const tagInput = (root) => {
core/tag-input.js:70:    return () => {};
core/tag-input.js:75:  const use = (next) => {
core/tag-input.js:78:    list.replaceChildren(...tags.map((tag, i) => tagItem(tag, () => {
core/tag-input.js:79:      use(tags.filter((_, j) => j !== i));
core/tag-input.js:85:  const commit = () => {
core/tag-input.js:89:  const key = (e) => {
core/tag-input.js:91:      e.preventDefault();
core/tag-input.js:98:  const paste = (e) => {
core/tag-input.js:103:    e.preventDefault();
core/tag-input.js:107:  const focus = (e) => {
core/tag-input.js:113:  entry.addEventListener('keydown', key);
core/tag-input.js:114:  entry.addEventListener('paste', paste);
core/tag-input.js:115:  entry.addEventListener('blur', commit);
core/tag-input.js:116:  root.addEventListener('click', focus);
core/tag-input.js:118:  return () => {

```

Also searched, with the result:
- `components/ui/form.js`, `components/ui/field.js`, `components/ui/date-time.js`, `components/ui/button.js`: do not exist on master (the `components/ui/` folder is gone). `components/form/form.js:1-4` says Form and StepForm were in `components/ui/form.js`, removed by task 129.
- `scripts/markup-renderers/forms.mjs` (named in the issue, not in the task file): its hits are template helpers (`=>` in the markup functions). It has no event handler, no timer, no validation. Its markup is covered in the table.
- `setCustomValidity`, `novalidate`, `checkValidity`: no hit in the repo's `.js`, `.mjs` or `.css` files (checked with `grep -rn`).
- `marccent:submit` and `marccent:step`: only defined and dispatched in `components/form/form.js`.
- `success`: in `core/`, `scripts/markup-renderers/forms.mjs`, `lib/`, `markup/`: no code renders or focuses the Form `success` content. The only hits are class names (`btn success`, `text-success`, `'success'` toast tone).

## Table
Rows 1 to 10 are the JS in `components/form/form.js` (Form and StepForm). Rows 11 and 12 are the native attributes in the markup. Rows 13 to 21 answer the nine questions of step 4 of the task file. Each `yes` or `partly` row has a support answer from `docs/SUPPORT-MATRIX.md`: that file lists no HTML feature (only Node, Playwright, browsers, WordPress, PHP, screen widths), so every such answer is `support: unclear`.

| # | JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|---|
| 1 | `components/form/form.js:43-66` `submitter`: the `submit` handler | Calls `preventDefault()` (no page navigation), ignores a second submit while busy, dispatches `marccent:submit` with `values`, `form` and `wait(promise)`, and runs the button state (row 2) | partly | `submit` event, `FormData`, `preventDefault()` | support: unclear | The page's own handler and the wait for its promise are our event contract; native has no way to hold a submit button in a loading state. |
| 2 | `components/form/form.js:24-41` `setState`: the submit button's state | Swaps the icon class, adds `success` or `danger`, sets `disabled` while loading, sets `data-state`, writes the `role="status"` text, sets or removes `aria-busy` on the form | partly | `disabled` attribute, `aria-busy`, `role="status"` (live region) | support: unclear | The icon and colour swap, and the text per state, are not native. |
| 3 | `components/form/form.js:66` `setTimeout(…, 2500)`: back to idle after done or error | After `SETTLED_MS` clears the state; a new submit clears the pending timer (`clearTimeout`, line 50) | no | none | n/a | Native has no timer that resets a control's state. |
| 4 | `components/form/form.js:76-78` `define('form')`: the setup that binds row 1 | Attaches the submit listener to each `form` on the page (`listen`, from `core/listen.js`) | no | n/a | n/a | This is the setup that connects rows 1 and 2 to the markup. |
| 5 | `components/form/form.js:82-89` `setLabel`: the Next button's label | Sets `aria-label`, `title`, the icon class and `.btn-text`; used for Next and Submit | partly | `aria-label`, `title` (native attributes) | support: unclear | Changing the label and icon on the last step needs JS. |
| 6 | `components/form/form.js:97-101` `define('step-form')`: lookup of steps, tabs, Back and Next | Finds the `fieldset[data-component~="step"]` steps, the `button[data-name]` tabs, Back and Next; returns if any is missing | no | n/a | n/a | The setup that connects rows 7 to 10 to the markup. |
| 7 | `components/form/form.js:105` `valid(i)`: check one step before moving on | Calls `reportValidity()` on every element of step `i` and stops at the first invalid step | partly | `reportValidity()`, constraint attributes (rows 13 to 17) | support: unclear | Choosing which steps to check when moving forward, and stopping at the first invalid one, is JS. Native has no multi-step check. |
| 8 | `components/form/form.js:106-115` `show(to)`: show one step | Sets `hidden` on each step's fieldset, `aria-current="step"` on the tabs, `disabled` and the `.disabled` class on Back, the Next button's `type` (submit on the last step), and its label (row 5) | partly | `hidden` attribute, `aria-current`, `disabled`, `button type` | support: unclear | Switching which step shows, and the Next/Submit switch, are JS. The attributes themselves are native. |
| 9 | `components/form/form.js:116-124` `go(to)`: move to a step | Runs row 7 for each step in between, calls `show` (row 8), then dispatches `marccent:step` with `index` and `values` | no | n/a | n/a | No native multi-step form element. The `marccent:step` event is our contract. |
| 10 | `components/form/form.js:126-130` click listeners on tabs, Back and Next; and the `submit` listener on the form for the last step | Tab click calls `go(i)`; Back calls `go(current - 1)`; Next calls `go(current + 1)` only if not on the last step; the last step's submit goes to row 1 | partly | `<button>` elements, `type="button"` and `type="submit"` | support: unclear | Native buttons exist already; the click that moves a step is JS. |
| 11 | `components/form/form.js:131` teardown (`undo`) | Removes every listener when the page drops the component | no | n/a | n/a | Our lifecycle; no native equivalent. |
| 12 | `scripts/markup-renderers/forms.mjs:34-41` `field()`: the input's constraint attributes | Renders `required` (`flag`) and `type` (`attr`) for `input` and `textarea`. Renders no `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete` or `inputmode`. | yes | `required`, `type`; not rendered: `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete`, `inputmode` | support: unclear | n/a (no JS). See Changes 1 and 2. |
| 13 | (question a) required fields | `required` is rendered from `f.required` (forms.mjs:38, 40). `markup/settings.json` Field does not declare `required` (see Open 3). | yes | `required` | support: unclear | n/a |
| 14 | (question b) email, phone, URL and number types | `type` is rendered from `f.type` (forms.mjs:38, 40). Field in `markup/settings.json` does not declare `type`. MDN text read: `email` and `url` have intrinsic constraints; `tel` has none (only `pattern`); `number` takes `min`, `max`, `step`. | yes | `type="email"`, `"tel"`, `"url"`, `"number"` | support: unclear | n/a. `inputmode` and `autocomplete` are not rendered (Change 2). |
| 15 | (question c) pattern and length limits | Not rendered. No setting for them in `markup/settings.json`. | yes | `pattern`, `min`, `max`, `minlength`, `maxlength` | support: unclear | n/a. MDN text read: `minlength` and `maxlength` apply to user input only. |
| 16 | (question d) submit blocked while invalid | No JS. The browser's interactive validation blocks the `submit` event on a form with an invalid field, so row 1 does not run; Next on a step is `type="button"` and is checked by row 7. | yes | Constraint validation on submit (unless `novalidate`) | support: unclear | n/a. Inferred from the MDN text (`novalidate` disables it); not run in a browser. |
| 17 | (question e) error messages per field | No JS message. The browser's own message bubble is shown by `reportValidity()` (row 7) and by submit. Styling: `.input:user-invalid` (`components/form/form.css:45-46`). No `setCustomValidity` anywhere in the repo. | partly | Browser message (`reportValidity`), `:user-invalid`, `setCustomValidity(message)` for custom text | support: unclear | Custom text needs `setCustomValidity` in JS. The MDN text read does not cover `:user-invalid`. |
| 18 | (question f) focus moved to the first invalid field | No JS. Inferred: the browser focuses the first invalid control on submit and in `reportValidity()`. | yes (inferred) | Browser default focus on invalid control | support: unclear | n/a. Not in the MDN text read; not run in a browser. Check before relying on it. |
| 19 | (question g) StepForm moving between steps | Rows 6 to 10. | partly | `hidden`, `aria-current`, `reportValidity()` | support: unclear | Moving between steps and validating only the steps passed through is JS. |
| 20 | (question h) success content in the form's place | Not implemented. `markup/settings.json:32` declares Form `success` ("Shown in the form's place once it's sent (a thank-you), and focused"). No code renders it or focuses it (see Searched). | partly | `hidden` attribute to show or hide, `tabindex="-1"` and `.focus()` to focus | support: unclear | Hiding the form and focusing the success block after a submit needs JS. See Open 1. |
| 21 | (question i) the submit button | `scripts/markup-renderers/forms.mjs:60-62` renders `<button type="submit" class="btn primary">` with `aria-label`, `title`, the paper-plane icon and a `role="status"` span. Its state is row 2. | yes | `<button type="submit">`, `form` submit | support: unclear | Its loading state is row 2 (JS). The element itself is native. |

Out of Form's scope (listed so the grep hits are all accounted for; the task file limits `core/file-drop.js` and `core/tag-input.js` to their parts that validate or submit a form):
- `core/file-drop.js:2-19` `fileSize`, `accepts`, `checkFiles`: size and `accept` checks on picked files. These check files, not the form's fields. Owned by FileDrop, task 186. Native note for that audit: the `accept` attribute (already rendered at forms.mjs:56) covers the picker, not the drop, and no native attribute gives a maximum size.
- `core/file-drop.js:31-127` (`setFiles`, `el`, `fileDrop`, drop and change handlers): drop zone behaviour. Owned by task 186.
- `core/tag-input.js:13-127` (all hits): tag entry, paste and blur handlers. Owned by task 185. The tag input's hidden `<input name=…>` (forms.mjs:95) is submitted by the form natively; nothing here validates or submits.

## Changes
1. `markup/settings.json` Field: declare `required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete` and `inputmode` as settings. Now: the renderer reads `required` and `type` (forms.mjs:38, 40), but Field declares neither, and the other five are not read. Replacement: the same attributes, declared, so a page can set them.
2. `scripts/markup-renderers/forms.mjs` `field()` (lines 34-41): render the attributes from Change 1 on the `<input>` and `<textarea>`. Now: only `required` and `type`. Replacement: the native attributes, with no JS.
3. `scripts/markup-renderers/forms.mjs` `field()`: render `as: select` as a `<select>` (Field's `as` lists `select` in its choices, `markup/settings.json`). Now: `as` other than `textarea` renders an `<input>`. Replacement: a native `<select>` with its options.
4. `scripts/markup-renderers/forms.mjs` `form()` (lines 64-69) and `submit()` (line 60): honour `submitLabel: false` (Form's `submitLabel` says "false for no button"; now `submit()` always renders the button, with `aria-label="false"`). Replacement: no button when false. Also read `submitIcon` (Form declares it, settings.json:32; now the icon is hard-coded to `paper-plane`, forms.mjs:61).
5. `components/form/form.js:106-115` `show()`: drop the `.disabled` class toggle on Back and keep `disabled`. Now: both are set. Replacement: `:disabled` alone, which `styles/components/button.css:115-116` already matches (`.btn:disabled`).

Nothing else changes: the native replacement is already in place for rows 1, 2, 5, 7, 8, 10, 11 and 21 (the elements and attributes), and what stays is in "JS still needed".

## JS still needed
- `components/form/form.js:43-66` (row 1): `preventDefault()` on submit, the `marccent:submit` event with `values`, and `wait(promise)`. Native cannot: a page's own handler must run on submit and the button must wait for its promise.
- `components/form/form.js:24-41` (row 2): the loading, done and error states of the submit button (icon, colour, `data-state`, live-region text). Native has `disabled` and `aria-busy` but no loading state for a button.
- `components/form/form.js:66` (row 3): the 2.5 s reset to idle, and the reset of that timer on a new submit. Native has no timer for a control.
- `components/form/form.js:82-89` (row 5): the Next to Submit label and icon switch on the last step.
- `components/form/form.js:97-131` (rows 7 to 10): moving between steps, checking only the steps passed through with `reportValidity()`, and the `marccent:step` event. Native has no multi-step form element.
- `core/file-drop.js:2-19` (out of scope, task 186): a maximum file size, which no native attribute gives.
- Custom messages (Field, row 17): `setCustomValidity(message)` is needed for any message other than the browser's. None is used today.
- Success content (row 20): hiding the form and focusing the success block, if Open 1 says it stays.

## Support answers needed (for Hub)
Every `yes` or `partly` row above is `support: unclear`, because `docs/SUPPORT-MATRIX.md` lists none of these features. Each needs Marcos's answer before its Change goes ahead (PRODUCT-LINE.md section 4, rule 13.3). The features:
- `required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`, `autocomplete`, `inputmode` (rows 12 to 16)
- constraint validation on submit, `reportValidity()`, `checkValidity()`, `setCustomValidity()` (rows 7, 16, 17)
- `:user-invalid` (rows 17; `components/form/form.css:45-46`)
- browser focus on the first invalid control (row 18; not verified)
- `hidden`, `aria-current`, `aria-busy`, `role="status"` (rows 2, 8, 20)
- `<select>` (Change 3)
- `<button type="submit">` and `form` submit events (rows 1, 21)

## Open for Marcos
1. Form `success` (`markup/settings.json:32`: "Shown in the form's place once it's sent, and focused") is declared, but no code renders it or focuses it. Is it meant to be built (a task), or should the setting be removed? Not decided here.
2. Support for the features listed under "Support answers needed". The matrix has none of them. Recommended: a support row for each, decided by Marcos.
3. Field's `required` and `type` are read by the renderer but not declared in `markup/settings.json` (Change 1). Confirm the settings are to be added, not removed.
