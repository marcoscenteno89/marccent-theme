# Form

## Purpose

The form elements: a form, the fields in it (a label and an input), a form that is split into steps, and the look of the inputs. Native HTML first: the form is a `<form>`, each field is a `<label>` with its `<input>`, `<select>` or `<textarea>`, and the steps are plain `<fieldset>` groups.

## Markup

```html
<div data-component="field" class="field joined sub-x">
  <label class="field-label" for="email">Email</label>
  <input id="email" class="input" type="email" name="email" required>
</div>
```

A field takes `.field`, with `.joined` (its parts share a border) and `.sub-x` (a two-part row that snaps) as the renderer writes them. Its label takes `.field-label`. An input, select or textarea takes `.input` (any of them): the look of the input is that class, and its focus ring is the theme's. `.inline-form` is the one-row form: its fields and its button share a row, the row's columns set by the number of fields (`--fields`, from the number of children, 2 to 4 fields plus the button). It is set as `grid inline-form` on the form. A `[data-drop-zone]` (a file drop area) takes the hover and the `.over` state while a file is dragged over it.

The form's own rules are in `components/form/form.css`. Its button (`.inline-form > .btn`) is styled by `components/button/button.css`, which this file imports, so the button comes after the plain button rules.

## Settings

Defined in `markup/settings.json`:

- `Form`: `submitLabel` (its text; `false` for no button), `submitIcon`, `content` (any other attribute goes on the `<form>`) and `success` (shown in the form's place once it is sent, and focused).
- `StepForm`: `content` (its steps, each a fieldset).
- `Field`: `name` (the label defaults from it: `first_name` gives "First name"), `label` (none takes it from the name), `as` (which input) and `content`.

The renderers (`scripts/markup-renderers/forms.mjs`) write the markup above from these settings.

## Shared hover and animation classes

The drop area's hover and dragged-over state is written in `components/form/form.css` (`[data-drop-zone]:is(:hover, .over)`), not in `styles/hovers.css`. The conformance check (`scripts/conformance.mjs`) does not count it, so it passes, but the rule (rule 49) puts hovers in `styles/hovers.css`. That is a known gap from the audit of 2026-12-28; Marcos decides whether it moves. The form has no keyframes of its own.

## MDN reference

- [`<form>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form)
- [`<label>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label)
- [`<fieldset>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/fieldset)
