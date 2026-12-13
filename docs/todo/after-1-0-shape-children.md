# After 1.0: a shape that takes children (components, HTML or plain text)

Status: not started. Waits until the freeze ends (1.0.0 released, PRODUCT-LINE.md section 3). Documentation first (AGENTS.md, "Idle agents"); draft code only after this todo is merged. The issue is in marccent-theme, labeled `after 1.0`, `feature`, `code`, `project: marccent-theme`.

## What is wanted

A shape (a clip-path cut, such as a hexagon, ring, blob or arrow) that holds content. The content can be:
1. child components (a card, a button, an icon),
2. HTML, from a settings field, sanitized like every other content field,
3. plain text.

## What exists today (checked on master, 2026-12-03)

- **There is no `Shapes` component.** The shapes are CSS classes: 39 `.shape-*` classes in `styles/utilities.css` (section "SHAPES"). A class holds no children. So this todo starts by defining a component, not by changing a class.
  - Count (checked on master 861dc52, 2026-12-04): `grep -c "shape-" styles/utilities.css` gives 41 lines, but two of them are not class selectors (line 306, a comment, and line 311, `:where([class*="shape-"])`). `grep -c "^\.shape-" styles/utilities.css` gives 39 lines, and `grep -o "^\.shape-[a-z-]*" styles/utilities.css | sort -u | wc -l` gives 39 distinct classes. The correct count is 39.
- **Not the same as `Divider`'s `shape` setting.** `markup/settings.json:24` (the `Divider` component) has a setting named `shape` whose values are edge shapes (hills, mountains, forest, skyline). That is an edge drawing for a section, not the `.shape-*` class family, and it does not hold children. Do not count it as a shape class.
- The shape classes cut the element with `clip-path`. Content inside a clipped element is cut too, so the component must keep the content inside the shape's safe area.
- Shapes already used in components: `shape-hexagon` (layout.js, the hex flip), `shape-ring` (effects.js and layout.js), `shape-chevron-right` (nav.js).

## Relation to #354

Marcos asked for the same approach as the Orbit children container. Orbit's children are `OrbitItem` components (T-034), not a generic children slot. #354 is a different item: a Parallax that takes child layers, each with its own speed. Both need one shared rule: a container that accepts child components, HTML, or plain text, under one settings shape. Decide that rule once, in the shape todo, and make #354 use it.

## Candidates: other components that can take the same pattern

Confirmed against each file on master at 861dc52 (2026-12-04). "Takes children" means the component's own props take `children` as a slot; "content in settings" means `markup/settings.json` has a `content`, `children` or `html` field (the line numbers are in that file). Each row's file:line is in its Component cell. Each candidate still needs Code to re-check its file before any work starts.

| Component (file:line) | Takes children today | Content in settings | Why it fits | Risk |
|---|---|---|---|---|
| Card (`components/widgets/section.js:92`, not a `ui/card` file) | yes: `children` at section.js:92, kind `container` in `markup/settings.json:10` | yes (`content`, settings.json:10) | A card cut to a shape (a notched or ring card) | The shape must not clip the card's text or buttons |
| Button (`components/ui/button.js:41`) | yes: `children` at button.js:41 (the label) | yes (`content`, settings.json:8) | A button in a pill, notch or arrow shape | Clipped corners lose hit area; keep the tap target at 24 px at least (WCAG 2.2, 2.5.8) |
| Section (`components/widgets/section.js:35`) | yes: `children` at section.js:35 | yes (`content`, settings.json:56) | A section with a shaped top or bottom edge | Layout: the shape must not change the section's width (PRODUCT-LINE.md 4, rule 9) |
| Carousel (`components/widgets/carousel.js:14`) | yes: `children` at carousel.js:14 | yes (`content`, settings.json:12) | A slide cut to a shape | Slide widths and the pager must stay the same |
| Marquee (`components/widgets/marquee.js:20`) | yes: `children` at marquee.js:20 is a slot, rendered twice at lines 25-26 (the second copy is `aria-hidden` and `inert`) | yes (`content`, settings.json:41, required) | Shaped items in a scrolling row | Low; check the animation's clip. A shape around each item is drawn twice, once hidden |
| Board (`components/ui/board.js:13`) | **render function**, not a slot: `children` is `(cell, index) => ReactNode` (board.js:10, used at line 15) | yes (`content`, settings.json:7) | Not a candidate until a slot rule is decided | Its children are a render function, so it does not fit the children rule as written |

## Steps for Code (after the freeze)

1. Confirm the candidate table against each file. Mark any row wrong.
2. **Decided (Marcos, 2026-12-07, issue #476, option a):** the rule is in `docs/PRODUCT-LINE.md` rule 12 (section 4). One `content` setting (type `content`, `sanitize: "html"`) holds any number of child blocks and containers (edited 2026-12-11; a canvas's children are the `layers` list in `docs/specs/canvas.md`); plain text is a separate `text` setting (`sanitize: "text"`). A shape's content stays inside its clip-path safe area. The `markup/settings.json` entry for Shape is written when the Shape component is built (no Shape component exists yet, and conformance reads props from source). Still open for #354: whether Parallax's child layers use the same `content` setting or their own fields.
3. Build the Shape component in `components/`, with a markup case and a test under `tests/e2e`.
4. Only then move the candidates, one per PR, core first.

## Must not

- Do not copy a shape's CSS into a component. Use the classes in `styles/utilities.css`.
- Do not allow HTML without the settings' sanitize step.
- Do not start this before the freeze ends.
