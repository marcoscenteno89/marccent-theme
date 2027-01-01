# Avatar

## Purpose

A person's picture, or their initials, in a circle the size of an icon, so it lines up with the icons and buttons beside it. Native HTML first: the avatar is an `<img>`, or a `<span>` holding the initials as text.

## Markup

```html
<img class="avatar" src="/people/ada.webp" alt="Ada Lovelace" width="40" height="40">
```

```html
<span class="avatar bg-primary-tint place-center" aria-hidden="true">AL</span>
```

A picture takes `.avatar` on the `<img>`, which is cropped to the circle. Initials take `.avatar` on the element itself, with `.place-center` to center them, and a color class beside it (`.bg-primary-tint`, `.bg-muted` and the other `bg-*` classes), as Chip's do. Initials need no child element. To scale the avatar, set `font-size` (`.fs-lg`, `.display-sm` and the others); its size is `--icon-size` by default.

The initials' centering (`.place-center`) and the color classes come from `styles/layout.css` and the theme's color classes. The avatar's own rules are in `components/avatar/avatar.css`.

## Settings

None. The avatar has no entry in `markup/settings.json` and no renderer: it is written as the classes above.

## Shared hover and animation classes

None. The avatar has no hover and no animation.

## MDN reference

- [`<img>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img)
- [`object-fit`](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
