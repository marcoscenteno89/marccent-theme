# Consent

## Purpose

A cookie banner: a question about cookies with a yes and a no, fixed in the bottom corner over the page until the reader answers. Native HTML first: the banner is a `<div role="dialog">` holding a `<p>` and two `<button>`s. It is hidden until the page shows it.

## Markup

```html
<div data-component="consent" role="dialog" aria-label="Cookies" hidden class="consent bg border round shadow pad grid cols-1 gap-sm">
  <p>We use cookies to remember your choices. <a href="/privacy">Privacy policy</a></p>
  <div class="row-wrap grid-right gap-sm">
    <button type="button" class="btn" data-consent="no">No thanks</button>
    <button type="button" class="btn primary" data-consent="yes">Accept</button>
  </div>
</div>
```

The banner takes `.consent`, and its surface, padding and layout are classes on the markup (`.bg`, `.border`, `.round`, `.shadow`, `.pad`, `.grid`). It is fixed in the bottom corner over the page, at most 24rem wide; under 40rem it runs across the bottom. `[hidden]` hides it until the page shows it. Each answer button takes `data-consent` (`yes` or `no`), and is at least 44 px tall (the touch target size, rule 16). The question's text is a `<p>`, with its policy link after it.

The banner's own rules are in `components/consent/consent.css`. Its surface and layout classes come from `styles/layout.css` and the theme's other stylesheets.

## Settings

Defined in `markup/settings.json` under `Consent`:

- `text`: the question.
- `accept`: the yes button.
- `reject`: the no button.
- `policy`: the privacy policy's address, linked after the question.
- `label`: the panel's aria-label.

The renderer (`scripts/markup-renderers/data.mjs`, `consent`) writes the markup above from these settings.

## Shared hover and animation classes

None. The banner has no hover and no animation of its own.

## MDN reference

- [`role="dialog"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/dialog_role)
- [`position: fixed`](https://developer.mozilla.org/en-US/docs/Web/CSS/position)
- [`<button>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)
