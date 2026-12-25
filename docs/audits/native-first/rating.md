MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio
# Native-HTML audit: Rating (no JS left)
Task: 191 (issue #1524). Head: 31130e33ca6e7c229c6c905792c5e023a7275b1a. Date: 2026-12-24.
Note: the URL above returned HTTP 200. Its breadcrumb gives the canonical page as https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio. The MDN page used says radios share a `name` to form a group, and says what `checked` and `required` do on a group. It does not cover arrow keys, `disabled`, or `:checked` as a selector. Those are not verified from MDN here; they are marked below.

**Result:** Rating has no JavaScript on master. `components/ui/rating.js` was deleted by task 146 (commit a327bcc0). Every Rating behavior is done by markup or CSS today. The audit lists those behaviors, and three settings the renderer does not write to the markup.

## Searched
Command 1, from the task file (`grep -rn "Rating" core components styles markup`). The `components` folder is gone, so grep prints a warning and searches the other three:
```
ugrep: warning: components: No such file or directory
styles/components/rating.css:2:/* RATING (Rating and Stars in components/ui/rating.js).
styles/components/rating.css:3:   Rating: a fieldset of labels, each holding a hidden radio and an icon. The picked star and every star before it
markup/settings.json:56:  "Rating": {"kind": "component", "admin": [], "settings": {"name": {"type": "text", "about": "*", ... (line cut at 120 characters)
```

Command 2: a case-insensitive search for `rating` in every JS file on master (`git ls-files '*.js' '*.mjs'`, then `grep -n -i "radio\|fieldset\|stars\|--value\|rating\|checked"`), without tests and the markup script. Hits that are not Rating's: `core/count-up.js:23` (a comment about reduced motion), `components/form/form.js:92, 98` (StepForm's fieldsets), `core/settings-panel.js:29, 95` (the settings panel's own checkboxes). No `.js` file names Rating. Zero handlers, timers or state changes belong to Rating.

Command 3, the audit template's step 2 on the generic JS that every form and component runs through (`grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" components/form/form.js core/enhance.js core/components.js core/listen.js`). Hits that touch a Rating input: `components/form/form.js:53` only (`Object.fromEntries(new FormData(form))`). Every other hit is generic and does not name Rating, so it is marked "not JS for Rating" below.

Command 4, the renderer that writes Rating's markup: `scripts/markup-renderers/data.mjs:250-267` (the `rating` function). Its settings are read from `f.name`, `f.maximum`, `f.icon`, `f.label` and `f.links`. `f.required`, `f.defaultValue` and `f.disabled` are not read anywhere in the function (grep for `f.required`, `f.disabled`, `f.defaultValue` in `data.mjs` returns nothing).

## Table
Each row is a behavior of Rating. None is a JS piece on master, so the "Where now" column names the markup or CSS that does it. `Support` is `unclear` for every native feature: `docs/SUPPORT-MATRIX.md` lists Node, WordPress, PHP, browsers and screen widths; it does not list any HTML element, attribute or CSS selector.

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| none: `components/ui/rating.js` (deleted, a327bcc0) | No JS. The file is gone. | n/a | n/a | n/a | Not a JS piece on master. |
| not JS: `scripts/markup-renderers/data.mjs:263` (radio per star) | Picking a star: a radio with the shared `name`, so one star is picked at a time. | yes | `input type="radio"` sharing a `name` (MDN: "giving each of the radio buttons in the group the same name") | support: unclear | n/a |
| not JS: `styles/components/rating.css:22-24` | Stars up to the picked one fill: `.rating-star:has(:checked)`, `:has(~ .rating-star :checked)`. | yes | `:has()` and `:checked` (CSS). MDN for `:checked` was not checked in this audit. | support: unclear | n/a |
| not JS: `styles/components/rating.css:12, 25-27` | Hover preview: stars up to the pointer fill while the row is hovered. | yes | `:hover` and `:has()` (CSS) | support: unclear | n/a |
| not JS: `styles/components/rating.css:13-14` | Focus ring on the star with keyboard focus. | yes | `:focus-visible` (CSS) | support: unclear | n/a |
| not JS: `styles/components/rating.css:17` (`.stars-fill`) | The display-only stars fill to the value: a clip of a second row of icons, the width from `--value`. | partly | `<meter min max value>` gives the value to assistive tech; the clip stays CSS. MDN for `meter` was not checked in this audit. | support: unclear | The visual fill is a CSS clip, which no native element draws. |
| not JS: `scripts/markup-renderers/data.mjs:270-275` (the `stars` renderer, `style="--value:…%"`) | Sets the fill width from the value, as an inline custom property, and says the value in `aria-label` on a `role="img"` span. | partly | `<meter>` (see row above) | support: unclear | As above. |
| not JS: `markup/settings.json:56` (`required`) and `scripts/markup-renderers/data.mjs:252-266` | Setting: "A star must be picked before the form sends". The renderer does not write `required`, so the setting has no effect in the markup. | yes | `required` on the radio inputs. MDN (radio page): "If any radio button in a same-named group of radio buttons has the required attribute, a radio button in that group must be checked". | support: unclear | n/a |
| not JS: `markup/settings.json:56` (`defaultValue`) and `scripts/markup-renderers/data.mjs:263` | Setting: "The star picked at first". The renderer does not write `checked`, so the setting has no effect. | yes | `checked` on the radio whose `value` is the default. MDN (radio page): `checked` marks "the default selected one in the group". | support: unclear | n/a |
| not JS: `markup/settings.json:56` (`disabled`) and `styles/components/rating.css:11` (`.rating:disabled`) | Setting: "Can't be changed". The renderer does not write `disabled`, so the setting has no effect; the CSS already expects a disabled row. | yes | `disabled` on the radios, or on the fieldset (a disabled fieldset disables its controls). MDN for `disabled` was not checked in this audit. | support: unclear | n/a |
| not JS: `scripts/markup-renderers/data.mjs:257-259` (links mode) | With `links`, each star is an `<a href>` in a `role="group"` div. No script. | yes | `<a href>`, `role="group"` (already in use) | support: unclear | n/a |
| `components/form/form.js:53` (generic form submit, not Rating's) | Reads the form's values with `new FormData(form)`, which includes the picked star. | yes | `FormData` over the form's controls (the radio group's value is sent natively) | support: unclear | n/a |
| not JS: `styles/components/rating.css:10, 12, 29-31` (`prefers-reduced-motion`) | Transitions and hover scale, turned off for reduced motion. | yes | `prefers-reduced-motion` media query (CSS) | support: unclear | n/a |

## Changes
- `scripts/markup-renderers/data.mjs:263` (the `rating` function, radio branch): now writes `id`, `type`, `class`, `name` and `value` only. Replacement: also write `required` on each radio when `f.required` is set (one radio in the group is enough for the browser to require a pick), `checked` on the radio whose value equals `f.defaultValue`, and `disabled` when `f.disabled` is set.
- `scripts/markup-renderers/data.mjs:270-275` (the `stars` renderer): now a `span role="img"` with `aria-label` and an inline `--value`. Replacement, for Marcos to decide: a `<meter min="0" max="{maximum}" value="{value}">` for the value, with the fill kept as CSS. Support is unclear; see Open for Marcos.

No change is made in this PR. Each item above becomes a `code` issue only after Marcos OKs it.

## JS still needed
- none on master. Native cannot do this part, but none is needed: the stars, their hover preview, their focus ring and their reduced-motion handling are all CSS over native radios and links, and the form value is read by `FormData` in `components/form/form.js:53`, which is native.

## Open for Marcos
- Support, in one question: `docs/SUPPORT-MATRIX.md` covers Node, WordPress, PHP, browsers and screen widths, and has no row for HTML elements, attributes or CSS selectors (`input type="radio"`, `required`, `checked`, `disabled`, `:has()`, `:checked`, `:hover`, `:focus-visible`, `meter`, `FormData`). Every such row above is `support: unclear` and is not decided here. Should the matrix list the browser features Marccent relies on, and with which browsers' minimum versions? Owner: Marcos. Give to: Hub.
- Ordering: task 191 is blocked by task 190 (issue #1522, Field), which is still open on GitHub when this audit was written. This audit reads nothing from Field's audit, so it does not depend on the content of #1522, but the README table row for Rating stays unchanged until #1522 merges.
