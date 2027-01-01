# Code tabs

## Purpose

A code sample in several languages: one tab per language, and one code panel under each. The reader picks a tab, and the bar under the tabs slides to it. Native HTML first: the tabs are buttons, and each panel is a code block (a `<pre>`) in the caller's markup.

## Markup

```html
<div class="code-tabs">
  <div role="tablist" class="grid fixed gap-0" style="--cols:2">
    <button type="button" class="btn-plain center gap-sm pad-sm icon-only-sm text-primary fw-bold">HTML</button>
    <button type="button" class="btn-plain center gap-sm pad-sm icon-only-sm opacity-75">CSS</button>
  </div>
  <div class="bg-gradient code-tabs-indicator" aria-hidden="true" style="--cols:2;--code-tab-index:0"></div>
  <div class="code-tabs-source">…code panel…</div>
</div>
```

The root takes `.code-tabs`, and may be a grid item: a long line scrolls inside its code panel, not past the page. The indicator is `.code-tabs-indicator`: it is `1 / --cols` of the width wide, and it moves by `--code-tab-index`, which the runtime sets on every pick. Each panel is `.code-tabs-source`, at least 12em tall. The tab buttons and the indicator's gradient come from the shared button and gradient classes in the theme.

The code-tabs' own rules are in `components/code-tabs/code-tabs.css`. The tab row is written by the same renderer as Tab Bar (`scripts/markup-renderers/tabs.mjs`).

## Settings

Defined in `markup/settings.json` under `CodeTabs`, with the keys `value`, `languages`, `preview` and `minimumLines`. The descriptions in that file are incomplete (`languages` and `value` have no usable text), so this README does not restate them. The renderer `codeTabs` in `scripts/markup-renderers/data.mjs` is the reference for what each key does.

## Shared hover and animation classes

None. The code tabs have no hover of their own. The bar's slide is a transition on `translate` (`--duration-slow`), and the code tabs define no keyframes.

## MDN reference

- [`role="tablist"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/tablist_role)
- [`role="tabpanel"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/tabpanel_role)
- [`<pre>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/pre)
