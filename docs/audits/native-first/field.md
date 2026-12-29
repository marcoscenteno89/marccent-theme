MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input, https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation, https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid
# Native-HTML audit: Field
Task: 190 (issue #1522). Head: 95977e0d39c0184fc9adf939226aa0e8b4bcf497 (master). Date: 2026-12-29.

Scope: the JS that builds and reads a Field on master. Field has no file of its own (`components/ui/field.js` is not on master). Its JS is the admin's settings form (`core/settings-panel.js`, which draws each setting as a Field row, and `core/settings-fields.js`, which turns settings data into those rows), plus the part of `core/forms.js` that reads a Field's controls (StepForm's step check, row 1 below). Field's server markup (`scripts/markup-renderers/forms.mjs:32-39`) is not JS behavior; it is listed under "Already native".

MDN read on 2026-12-29 by fetching the text of each page (not in a browser): `label` (`for` links a label to a control by its `id`; a label can also wrap its control), `input` (`required`, `pattern`, `min`, `max`, `step`), the Constraint validation guide (`reportValidity()`), and `:user-invalid` (matches after the user has interacted with the control). `HTMLInputElement.valueAsNumber` is not checked on MDN this round (see "Not checked").

Task 189 (Typeset, `docs/audits/native-first/typeset.md`) is on master (last commit 975a9724), so the "Blocked by" line is met. Task 178 (Form, `docs/audits/native-first/form.md`) is also on master; this audit cites its rows where they overlap (Field's `required` and `type`, and the `as: select` gap).

## Searched
Command: `grep -rn "Field" core components styles markup | head -80`. Output (`components` does not exist on master; grep reports it and continues):
```
ugrep: warning: components: No such file or directory
core/settings-panel.js:2: * SettingsPanel (#1231, #21): draws a component's generated fields (settingsFields, core/settings-fields.js) as a form
core/settings-panel.js:8:import { settingsFields } from './settings-fields';
core/settings-panel.js:45:// The row is Field's markup (scripts/markup-renderers/forms.mjs): data-component="field", classes field joined sub-x,
core/settings-panel.js:83: * @param {Object} [options.overrides] - Passed to settingsFields: by setting name, fields to set on it, or false to leave it out.
core/settings-panel.js:95:  const fields = settingsFields(component, overrides);
core/settings-fields.js:4: * settingsFields (#1230, #21): a component's settings (markup/settings.json) as form fields, in the file's order, so no
core/settings-fields.js:5: * admin types a field list by hand. Plain JS: the same semantics as the React version (settingsFields in
core/settings-fields.js:26: * settingsFields: a component's settings as form fields, in settings.json's order.
core/settings-fields.js:34:export function settingsFields(component, overrides = {}) {
markup/outputs.json:10:      "wp": "Marccent Content: Fields → Field groups (rows) or Fields → Post types, shown with a Loop",
markup/outputs.json:30:      "wp": "Forms → Entries, or a post type made in Fields (\"Keep entries in\")",
markup/settings.json:30:  "Field": {"kind": "component", "admin": [], "settings": {"name": {…}, "label": {…}, "as": {…, "choices": ["input", "textarea", "select"]}, "content": {…}}, "version": 1},
styles/utilities.css:218:   (a Field's label and input). The focused child's border stays on top. */
styles/components/form.css:3:/* FORMS (Form / StepForm in components/ui/form.js, Field in ui/field.js).
styles/components/form.css:28:/* Field: label | input on one row, joined into one box (.joined on the markup: one shared border, only the outer
styles/components/form.css:57:   Fields share the width; the button sizes to its content. The field count is read from the children
styles/components/form.css:69:  /* Inner corners square. A Field's corners are on its label and input, so its children are included. */
styles/themes/apple.css:60:/* Buttons: pills, and a gentle press. Fields keep --radius (a label can wrap to two lines; a pill would bulge). */
```
(Output of the exact command above, run on 2026-12-29 at the head named above. Not cut: under 80 lines.)

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/forms.js core/settings-panel.js core/settings-fields.js` — the hits that belong to Field are these; the rest of `core/forms.js` (lines 24–44, 46–79, 82–96, 98–108, 111–124) is Form and StepForm, audited in task 178:
```
core/forms.js:97:  const valid = (i) => [ ...steps[i].elements ].every((el) => el.reportValidity());
core/forms.js:109:  const go = (to) => {
core/forms.js:110:    for (let i = current; i < to; i++) if (!valid(i)) return show(i); // stop at the first invalid step
core/settings-panel.js:13:const control = (field, id, current) => {
core/settings-panel.js:47:const row = (field, id, current) => {
core/settings-panel.js:89:export function setupSettingsPanel(root, component, { overrides = {}, values = {}, onChange } = {}) {
core/settings-panel.js:93:  form.addEventListener('submit', (event) => event.preventDefault());
core/settings-panel.js:97:  const read = (field, input) => {
core/settings-panel.js:110:    input.addEventListener('input', () => {
core/settings-fields.js:10:const labelOf = (key) => {
core/settings-fields.js:15:const choiceLabel = (value) => {
core/settings-fields.js:21:const helpOf = (about) => (typeof about === 'string' && /[a-z]/i.test(about) ? about : undefined);
core/settings-fields.js:34:export function settingsFields(component, overrides = {}) {
core/settings-fields.js:37:  return Object.entries(entry.settings).flatMap(([ key, s ]) => {
```
Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" scripts/markup-renderers/forms.mjs` (the Field markup, read-only, not JS behavior): hits at lines 32 (`field()`), 42 (`idCounter`), 62 (`form()`), 69 (`stepForm()`), 77 (its fieldset), 86 (`tagInput()`); `field()` is at `scripts/markup-renderers/forms.mjs:32-39`.

Other hits checked: `styles/components/form.css:3` and `scripts/markup-renderers/forms.mjs:31` name `components/ui/field.js`, which is gone (task 129). Those are stale comments, listed under Changes.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/forms.js:97 (`valid`), 110 (`go`) | Calls `reportValidity()` on every control of a step before moving on, and stops at the first invalid step (StepForm) | partly | Constraint validation: `reportValidity()` and the constraint attributes (`required`, `type`) | support: unclear | The check is native. JS decides to block the move to the next step: no HTML attribute does that across fieldsets. |
| core/settings-panel.js:13–42 (`control`) | Creates a `select` with `option`s, a checkbox, or a text or number `input`; sets `value`, `checked`, `min`, `max`, `step` | partly | `<select>`, `<option>`, `<input type="checkbox">`, `<input type="number" min max step>`, `value`, `checked` | support: unclear | The element is picked from settings data at runtime (core/settings-fields.js), so JS writes it. |
| core/settings-panel.js:55 (`label.htmlFor = id`) | Points each row's label at its control | partly | `<label for>` (explicit association by `id`) | support: unclear | `for` is native. The id is made at runtime, so JS sets it. See row 6 for the alternative. |
| core/settings-panel.js:59–68 (gap branch), 61 (`removeAttribute('for')`) | For `list`, `object` and `content` settings: removes `for`, adds a `span.input` that says "editor not built yet" | partly | A `label` with no `for` labels no control (native). The placeholder text is written by JS. | support: unclear | Which settings are gaps is decided from settings data at runtime. Removing `for` is needed only because row 1 set it first (see Changes 1). |
| core/settings-panel.js:72 (`input.required = true`) | Sets `required` when the setting has `validate: "required"` | partly | `required` attribute: checked by the browser on submit; `:user-invalid` styles it (styles/components/form.css:47) | support: unclear | JS copies a flag from settings data (core/settings-fields.js:46). The check and its styling are native. |
| core/settings-panel.js:73 (`input.title = field.help`) | Sets a tooltip from the setting's `about` text | yes | `title` attribute (global) | support: unclear | Native already. JS only copies the text from settings data. |
| core/settings-panel.js:71 (`input.id = id`), 10 (`panels` counter), 104 (`settings-panel-N-key` id) | Makes a unique id for every control, so the label's `for` can point at it | partly | Implicit association: a `label` that wraps its control needs no id | support: unclear | The counter and ids are needed only while `for` is used. Wrapping the control changes the layout (Changes 4). |
| core/settings-panel.js:97–101 (`read`) | Toggle → `checked`; number → `Number(value)`, or `null` when empty; otherwise the text | partly | `HTMLInputElement.valueAsNumber` (NaN when empty), `checked` | support: unclear | `null` for an empty number is this component's own choice, so it stays JS. `valueAsNumber` is not checked on MDN this round. |
| core/settings-panel.js:110–113 (`input` listener) | One `input` listener per control; updates `current` and calls `onChange` with a copy of all values | partly | The `input` event bubbles: one listener on the `form` sees every control | support: unclear | Building the change object and calling `onChange` stay JS. |
| core/settings-panel.js:93 (`submit` listener, `preventDefault()`) | Stops the form's submit, so the page does not navigate | no | None: no attribute on `form` stops the submit and its navigation | — | The page must not navigate: JS is needed. |
| core/settings-panel.js:47–52 (`row`: `wrap` class, `data-*`) | Sets `data-component="field"`, `class="field joined sub-x"`, `data-field`, `data-type` on each row | no | None for the `data-*` attributes. The classes are the theme's own (styles/components/form.css:32). | — | Attributes the theme and the tests read; no native element does it. |
| core/settings-panel.js:89–118 (`setupSettingsPanel`): `replaceChildren` (116), the `current` copy (96) | Replaces the root's children with the new form; keeps the values | no | None | — | The rows come from data at runtime, so JS builds them. |
| core/settings-fields.js:10–13 (`labelOf`) | Splits camelCase and lowercases, then capitalizes the first letter ("minimumColumnWidth" → "Minimum column width") | partly | CSS `::first-letter { text-transform: uppercase }` (styles/components/form.css:42) capitalizes the displayed label | support: unclear | CSS can capitalize the first letter but cannot split words, so the split stays JS. |
| core/settings-fields.js:15–19 (`choiceLabel`) | Removes `hover-`, `bg-`, `pad-`, `gap-` prefixes and turns dashes into spaces | no | None | — | A transform of data values. HTML and CSS have no equivalent. |
| core/settings-fields.js:21 (`helpOf`) | Drops an `about` text with no letters (a stray comment mark) | no | None | — | A check on data. |
| core/settings-fields.js:34–50 (`settingsFields`: type mapping at 41, `options` at 45, `required` at 46) | Turns settings data into field objects: `select` when there are choices, `required` from `validate` | no | None | — | Reads settings data at runtime. The native attribute that results is row 5 (`required`). |

Already native, no JS (`scripts/markup-renderers/forms.mjs:32-39`, Field's server markup): `<label class="field-label" for>`, `<input>` or `<textarea>` with `id`, `name`, `type`, and `required` (the flag). The required marker `.field:has(> :required) > .field-label::after` and the invalid state `.input:user-invalid` (styles/components/form.css:47, 50) are CSS.

## Changes
1. core/settings-panel.js:55 and 61: `label.htmlFor = id` is set on every row, then removed for gap rows. Now: two writes for a gap. Replacement: set `for` only on rows that create a control, so a gap's label has no `for` from the start.
2. core/settings-panel.js:99: `Number(input.value)` with an empty check. Replacement: `input.valueAsNumber` (NaN for an empty number input), keeping the `null` for NaN. Native: the browser parses the number. (`valueAsNumber` still to be checked on MDN before this change.)
3. core/settings-panel.js:110: one `input` listener per control. Replacement: one `input` listener on `form`, reading `event.target`. Native: the `input` event bubbles.
4. core/settings-panel.js:47–76, 10, 71, 104: `for` plus generated ids. Replacement: a `label` that wraps its control, with no id and no counter. This changes Field's markup and its layout: the label and the control stop being siblings of `.field` (styles/components/form.css:32–41). Waits for Marcos (Open 2).
5. core/settings-fields.js:12: the first-letter capitalization in `labelOf`. Now: JS capitalizes it, and styles/components/form.css:42 capitalizes the label again on display. Replacement: drop the JS capitalization and keep CSS's. Caveat: the stored label text becomes lowercase; anything that reads the label as data (tests, the React-era API) must be checked first.
6. Not native, found while reading: stale comments. `styles/components/form.css:3` and `scripts/markup-renderers/forms.mjs:31` name `components/ui/field.js`, which task 129 removed. Replacement: the comment names the file that exists (`scripts/markup-renderers/forms.mjs`). No behavior.
7. Field's markup gaps (`required`, `type`, `as: select`) are Form's Changes 1–3 (docs/audits/native-first/form.md). They are not repeated here.

## JS still needed
- core/forms.js:97, 109–110 (`valid`, `go`): stops StepForm at the first invalid step. Native cannot: no attribute moves a multi-step form only after each step is valid.
- core/settings-panel.js:13–42 and 47–76: build the Field controls and rows from settings data at runtime. Native cannot: the rows are not in the HTML until the settings are read.
- core/settings-panel.js:93: prevents the form's submit. Native cannot: no attribute on `form` stops the submit and its navigation.
- core/settings-panel.js:97–101 (only the `null` for an empty number) and 110–113 (the change object and `onChange`): Native cannot: the callback and the object shape are this component's API.
- core/settings-panel.js:47–52 (`data-*` and the theme classes): Native cannot: no element writes these.
- core/settings-fields.js:10–13 (the word split): Native cannot: CSS does not split words.
- core/settings-fields.js:15–21 and 34–50 (choice labels, help text, type, options, `required`): Native cannot: the input is settings data read at runtime.

## Open for Marcos
1. `support: unclear` on every `yes` or `partly` row: 10 rows, for core/forms.js:97, core/settings-panel.js:13, 55, 59, 71, 72, 73, 97, 110, and core/settings-fields.js:10 (the count is of this file's table, checked 2026-12-29). `docs/SUPPORT-MATRIX.md` (read 2026-12-29) lists Node, npm, Playwright, the three screen widths, WordPress, PHP, React and Marccent Blocks. Browsers: Chromium only in the tests (Q1 is still open). It lists no HTML, CSS or API feature, so per rule 13.3 these answers are Marcos's, not this audit's.
2. Changes 4 (wrap the control in its label) changes Field's layout (styles/components/form.css:32–41). Should Field's layout stay as it is, so Change 4 waits?
3. The settings-panel `read()` and `valueAsNumber` (Change 2): is `null` for an empty number kept? Recommended: yes, since the admin needs "no value" to be different from 0.
4. Field's settings (`markup/settings.json`:30) lack `required` and `type`, which the renderer reads (form.md Change 1). And `as: select` renders an `input` (form.md Change 3). Those are Form's questions (form.md Open 3 and 4); noted here so they are not lost.

## Not checked
- The browser: nothing was run in Playwright or in a browser. Every behavior above is from reading the code and the MDN text.
- `HTMLInputElement.valueAsNumber` on MDN: not read this round. Change 2 depends on it.
- `components/ui/field.js` (task 014, named in the task): not on master; not read.
- The grep for `Field` was run without the `components` folder, which is absent (above).
