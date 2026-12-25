# Native-HTML audit: Field
Task: 190. MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label. Head: 31130e33ca6e7c229c6c905792c5e023a7275b1a. Date: 2026-12-24.

Also read on MDN (same check): Constraint validation guide (https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation), `input` (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input), `HTMLInputElement.reportValidity()` (https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/reportValidity), `:user-invalid` (https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid), `:required` (https://developer.mozilla.org/en-US/docs/Web/CSS/:required).

Notes on the inputs to this audit:
- `components/ui/field.js` (named in task 190) is not on master. Task 129 deleted the React Field (commits 041b0885 and 26f64837). Its plain markup now lives in `scripts/markup-renderers/forms.mjs:33-41` (the server markup, not JS).
- Field has no setup of its own: there is no `define('field', …)` in `core/`. Its JS is in `core/settings-panel.js` (the admin's form, which draws Field rows), `core/settings-fields.js` (the rows' data) and `components/form/form.js` (StepForm's check of each step's fields). The Form and StepForm parts of `components/form/form.js` belong to the Form audit (task 178), and only the rows that read Field's controls are listed below.
- `docs/audits/native-first/form.md` (task 178) is not on master yet. This audit does not depend on its content.

## Searched
Command: `grep -rn "Field" core components styles markup | head -80`. Output (`components` does not exist on master, so grep reports it and continues):
```
ugrep: warning: components: No such file or directory
core/settings-panel.js:2: * SettingsPanel (#1231, #21): draws a component's generated fields (settingsFields, core/settings-fields.js) as a form
core/settings-panel.js:8:import { settingsFields } from './settings-fields';
core/settings-panel.js:80: * @param {Object} [options.overrides] - Passed to settingsFields: by setting name, fields to set on it, or false to leave it out.
core/settings-panel.js:92:  const fields = settingsFields(component, overrides);
styles/utilities.css:218:   (a Field's label and input). The focused child's border stays on top. */
markup/settings.json:30:  "Field": {"kind": "component", "admin": [], "settings": {"name": {…}, "label": {…}, "as": {…, "choices": ["input", "textarea", "select"]}, "content": {…}}, "version": 1},
core/settings-fields.js:4: * settingsFields (#1230, #21): a component's settings (markup/settings.json) as form fields, in the file's order, so no
core/settings-fields.js:5: * admin types a field list by hand. Plain JS: the same semantics as the React version (settingsFields in
core/settings-fields.js:26: * settingsFields: a component's settings as form fields, in settings.json's order.
core/settings-fields.js:34:export function settingsFields(component, overrides = {}) {
styles/themes/apple.css:60:/* Buttons: pills, and a gentle press. Fields keep --radius (a label can wrap to two lines; a pill would bulge). */
components/form/form.css:3:/* FORMS (Form / StepForm in components/ui/form.js, Field in ui/field.js).
components/form/form.css:26:/* Field: label | input on one row, joined into one box (.joined on the markup: one shared border, only the outer
components/form/form.css:55:   Fields share the width; the button sizes to its content. The field count is read from the children
components/form/form.css:67:  /* Inner corners square. A Field's corners are on its label and input, so its children are included. */
markup/outputs.json:10:      "wp": "Marccent Content: Fields → Field groups (rows) or Fields → Post types, shown with a Loop"
markup/outputs.json:30:      "wp": "Forms → Entries, or a post type made in Fields (\"Keep entries in\")"
```
(18 lines in total, all shown above; the `head -80` cap was not reached.)

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" components/form/form.js core/settings-panel.js core/settings-fields.js`. Output:
```
core/settings-fields.js:10:const labelOf = (key) => {
core/settings-fields.js:15:const choiceLabel = (value) => {
core/settings-fields.js:21:const helpOf = (about) => (typeof about === 'string' && /[a-z]/i.test(about) ? about : undefined);
core/settings-fields.js:34:export function settingsFields(component, overrides = {}) {
core/settings-fields.js:37:  return Object.entries(entry.settings).flatMap(([ key, s ]) => {
core/settings-fields.js:45:      ...(s.choices && { options: s.choices.map((c) => [ choiceLabel(c), c ]) }),
core/settings-panel.js:13:const control = (field, id, current) => {
core/settings-panel.js:45:const row = (field, id, current) => {
core/settings-panel.js:82: * @param {(change: { key: string, value: any, values: Object }) => void} [options.onChange] - Called on each edit, with
core/settings-panel.js:86:export function setupSettingsPanel(root, component, { overrides = {}, values = {}, onChange } = {}) {
core/settings-panel.js:90:  form.addEventListener('submit', (event) => event.preventDefault());
core/settings-panel.js:94:  const read = (field, input) => {
core/settings-panel.js:107:    input.addEventListener('input', () => {
components/form/form.js:24:const setState = (form, button, state) => {
components/form/form.js:43:const submitter = (form) => {
components/form/form.js:46:  return async (e) => {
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
components/form/form.js:126:    ...tabs.map((t, i) => listen(t, 'click', () => go(i))),
components/form/form.js:127:    listen(back, 'click', () => go(current - 1)),
components/form/form.js:128:    listen(next, 'click', () => { if (current < last) go(current + 1); }),
components/form/form.js:131:  return () => undo.forEach((stop) => stop());
```
Lines 24–79 and 82–96 and 106–131 of `components/form/form.js` are Form or StepForm (task 178), not Field, except line 105 (row 1).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| components/form/form.js:105 (`valid`), 116–122 (`go`) | Calls `reportValidity()` on every control of a step before moving forward; stops at the first invalid step | partly | Constraint validation: `required`, `type`, and `HTMLInputElement.reportValidity()` | support: unclear | The check itself is native. JS decides to block the move to the next step: no HTML attribute does that across fieldsets. |
| core/settings-panel.js:12–42 (`control`) | Creates a `select` with `option`s, a checkbox, or a text or number `input`; sets value, checked, min, max, step | partly | `<select>`, `<option>`, `<input type="checkbox">`, `<input type="number" min max step>`, `value`, `checked` | support: unclear | The choices and bounds are read from settings data at runtime (core/settings-fields.js), so JS writes the elements. |
| core/settings-panel.js:45–53 (`row`) | Builds `div.field` with `label.field-label` and sets `label.htmlFor = id` | partly | `<label for>` (explicit association) | support: unclear | Explicit `for` is native. Setting it in JS is needed because the id is made at runtime. |
| core/settings-panel.js:56–64 (gap branch) | For `list`, `object` and `content` settings: removes `for`, adds a `span.input` that says "editor not built yet" | yes | A `label` with no `for` (no labelable control), and a `span` as its text | support: unclear | The `removeAttribute('for')` call is the only JS needed here; it undoes row 3 for gaps. See Changes. |
| core/settings-panel.js:69 | `input.required = true` when the setting says `validate: "required"` | partly | `required` attribute, checked by the browser on submit and styled with `:user-invalid` | support: unclear | JS copies a flag from settings data (core/settings-fields.js:46). The check is native. |
| core/settings-panel.js:70 | `input.title = field.help` | yes | `title` attribute | support: unclear | Native already. JS only copies the text from settings data. |
| core/settings-panel.js:94–98 (`read`) | toggle → `checked`; number → `Number(value)`, or `null` when empty; otherwise the text | partly | `HTMLInputElement.valueAsNumber` (NaN when empty), `checked` | support: unclear | `null` for an empty number is a choice of this component, and it stays JS. |
| core/settings-panel.js:10, 87, 101 (`panels` counter, `settings-panel-N-key` id) | Makes a unique id per control so `for` can point at it | partly | Implicit association: a `label` that wraps its control needs no id | support: unclear | The counter is needed only while `for` is used. Wrapping changes the layout: `.field` puts label and input side by side as siblings (components/form/form.css:30–48). See Open for Marcos. |
| core/settings-panel.js:107–110 | One `input` listener per control; updates `current` and calls `onChange` with a copy of all values | partly | `input` event, which bubbles: one listener on the form is enough | support: unclear | Building the change object and calling `onChange` stay JS. |
| core/settings-panel.js:90 | `submit` listener calls `preventDefault()` so Enter does not submit the page | no | None: a `form` with no `action` still submits on Enter, and no HTML attribute stops that | — | The page must not navigate: JS is needed. |
| core/settings-panel.js:86–115 (`setupSettingsPanel`) | Replaces the root's children with the new form and its rows | no | None | — | The rows come from data at runtime, so JS builds them. |
| core/settings-fields.js:10–13 (`labelOf`) | Splits camelCase and lowercases a key, then capitalizes the first letter (`minimumColumnWidth` → "Minimum column width") | partly | CSS `::first-letter { text-transform: uppercase }` (already in components/form/form.css:40) | support: unclear | CSS can capitalize the first letter but cannot split words, so the split stays JS. |
| core/settings-fields.js:15–19 (`choiceLabel`) | Removes `hover-`, `bg-`, `pad-`, `gap-` prefixes and turns dashes into spaces | no | None | — | A transform of data values. HTML and CSS have no equivalent. |
| core/settings-fields.js:21 (`helpOf`) | Drops an `about` text that has no letters (a stray comment mark) | no | None | — | A check on data. |
| core/settings-fields.js:45–46 | Sets `options` from `choices`, and `required` from `validate` | no | None | — | Reads settings data at runtime. The native attribute that results is row 5 (`required`). |
| components/form/form.js:43–79 (`submitter`, `setState`, `define('form')`) | Form: submit, loading, done and error states; `FormData` values in the event | — | — | — | Form (task 178), not Field. Listed for completeness. |
| components/form/form.js:82–96, 106–131 (`setLabel`, `show`, `go`'s tabs and buttons) | StepForm: shows one step at a time, moves between steps, Back and Next | — | — | — | StepForm (task 178), not Field. Listed for completeness. |

Already native, no JS: `scripts/markup-renderers/forms.mjs:33–41` (Field's server markup: `label for`, `input` or `textarea`, `required`, `name`, `type`); the required marker `.field:has(> :required) > .field-label::after` and the invalid state `.input:user-invalid` (components/form/form.css:45, 48).

## Changes
- core/settings-panel.js:52: `label.htmlFor = id` is set on every row, then removed for gap rows (core/settings-panel.js:58) → set `for` only on rows that have a control. Native: `for` is set only where it points at a control.
- core/settings-panel.js:94–98: `Number(input.value)` and the empty check → `input.valueAsNumber`, with `null` kept for NaN. Native: the browser parses the number.
- core/settings-panel.js:107–110: one `input` listener per control → one listener on the form. Native: the `input` event bubbles, so one listener sees every control.
- core/settings-panel.js:45–53 and 101: explicit `for` plus generated ids → a `label` that wraps its control. Native: no id is needed. This changes the Field markup and its CSS (form.css:30–48), so it waits for Marcos (see Open for Marcos).

## JS still needed
- components/form/form.js:105–122 (`valid`, `go`): stops StepForm at the first invalid step. Native cannot: no attribute moves a multi-step form only after each step is valid.
- core/settings-panel.js:12–42, 45–73, 86–115: builds the Field rows and their controls from settings data at runtime. Native cannot: the rows are not in the HTML until the settings are read.
- core/settings-panel.js:90: prevents the form's submit navigation. Native cannot: no attribute stops a form's Enter-key submit.
- core/settings-panel.js:94–98 (only the `null` for an empty number), 107–110 (the change object and `onChange`): Native cannot: the callback and the object shape are this component's API.
- core/settings-fields.js:10–13: splits camelCase into words. Native cannot: CSS does not split words.
- core/settings-fields.js:15–21, 34–50: turns settings data into fields (choices, prefixes, required). Native cannot: the input is data read at runtime.

## Open for Marcos
- `support: unclear`: every row marked `yes` or `partly` (rows for components/form/form.js:105, settings-panel.js:12, 45, 56, 69, 70, 94, 101, 107, settings-fields.js:10). `docs/SUPPORT-MATRIX.md` lists no HTML, CSS or API features: its Part 1 covers Node, npm, Playwright, the screen widths, WordPress, PHP, React and Marccent Blocks, and browsers are Chromium only (Q1 is open). Per rule 13.3, these are Marcos's to decide, not this audit's.
- Layout change (row for settings-panel.js:101, Changes item 4): wrapping the control in its label means the label and the control are no longer siblings of `.field`. Should the theme's Field layout (components/form/form.css:30–48) be kept as it is, so the change waits?
- Gap in the Field setting (not decided here): `markup/settings.json` offers `as: "select"` (choices: input, textarea, select), but `scripts/markup-renderers/forms.mjs:37–41` draws `input` for anything that is not `textarea`. So a Field with `as: "select"` renders as an input on the server. Should `select` get a markup and a case, or should the choice be removed from settings.json? Per rule 8, this is a question, not a change.
- Blocker order: task 190 is listed as blocked by #1521 (Typeset audit), which was open when this audit was written. This audit reads nothing from it, but the README order says it merges after it.
