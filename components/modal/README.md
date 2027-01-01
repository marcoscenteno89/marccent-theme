# Modal

## Purpose

A dialog that sits over the page and asks for the reader's attention: a title, some content, and the buttons to answer it. Native HTML first: the modal is a native `<dialog>`, so the browser handles the focus, the Escape key and the backdrop. Its two looks (the default box and the ticket) share one behavior.

## Markup

```html
<dialog data-component="modal" class="modal bg-page border round shadow" aria-labelledby="id-1">
  <div data-component="modal-panel" class="grid cols-1 gap-0 divide">
    <div class="header pad"><h2 id="id-1" class="h5">Delete this page?</h2><button type="button" aria-label="Close">…icon…</button></div>
    <div class="pad grid cols-1">…content…</div>
    <div class="grid auto-cols grid-right items-center gap-sm pad"><button type="button" class="btn">Close</button></div>
  </div>
</dialog>
```

The modal takes `.modal`, and its look: the default takes `.bg-page .border .round .shadow` (a bordered box). The ticket look takes `.bg .variant-ticket` instead. The dialog has no padding, so a click on it (not on its content) is a click on the backdrop. Inside, the title row is `.header`, the body is `.pad`, and the footer is `.pad`, with `.divide` lines between them. The ticket's width is `--modal-ticket-width` (750px).

The modal's own rules are in `components/modal/modal.css`. The header, the body and the footer use the shared `.header`, `.pad` and `.divide` classes.

## Settings

Defined in `markup/settings.json` under `Modal`: `title` (the heading), `footer` (extra buttons, before Close), `variant` (`ticket` gives the ticket look, from `markup/variants.json`; empty is the default) and `content` (the body). The renderer `modal` in `scripts/markup-renderers/overlays.mjs` writes the markup above from these settings.

## Shared hover and animation classes

None. The modal has no hover and no animation of its own.

## MDN reference

- [`<dialog>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)
- [`aria-labelledby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-labelledby)
- [`::backdrop`](https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop)
