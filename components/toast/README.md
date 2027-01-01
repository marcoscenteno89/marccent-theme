# Toast

## Purpose

A short message that pops up over the page to say something happened ("Saved", "Sent"), stacks with the others, and goes away by itself. Native HTML first: the toast is a `<div>` holding the toast boxes, and each box has its heading and its text. The page's script (`core/toasts.js`) adds and removes them.

## Markup

```html
<div data-component="toast" data-title="Notices" data-maximum="3" class="grid gap-sm">
  <button type="button" class="btn primary" data-name="show-toast" data-message="Saved" data-tone="success"><span class="btn-text">Show toast</span></button>
</div>
```

The toast's stack takes the toast's own classes: each toast box is `.toast`, with the title row (`.header`) and its text, and the box's look comes from the classes beside it (`.bg`, `.border`, `.round`, `.shadow`, `.pad`). Its colors are in `styles/tokens/colors.css`. The stack is placed by the script (`core/toasts.js`); `--pad` on `.toast` sets the padding the box's parts use (see `styles/tokens/defaults.css`).

The toast's own rules are in `components/toast/toast.css`. Its title row is the shared Header (`components/header/`).

## Settings

Defined in `markup/settings.json` under `Toast`: `title` (each toast's heading) and `maximum` (how many to keep). The renderer `toast` in `scripts/markup-renderers/overlays.mjs` writes the stack from these settings.

## Shared hover and animation classes

None. The toast has no hover and no keyframes of its own.

## MDN reference

- [ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)
- [`role="status"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role)
