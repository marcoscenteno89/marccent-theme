# After 1.0: a shape that takes children (components, HTML or plain text)

Status: not started. Waits until the freeze ends (1.0.0 released, PRODUCT-LINE.md section 3). Documentation first (AGENTS.md, "Idle agents"); draft code only after this todo is merged. The issue is in marccent-theme, labeled `after 1.0`, `feature`, `code`, `project: marccent-theme`.

## What is wanted

A shape (a clip-path cut, such as a hexagon, ring, blob or arrow) that holds content. The content can be:
1. child components (a card, a button, an icon),
2. HTML, from a settings field, sanitized like every other content field,
3. plain text.

## What exists today (checked on master, 2026-12-03)

- **There is no `Shapes` component.** The shapes are CSS classes: 41 `shape-*` classes in `styles/utilities.css` (section "SHAPES"). A class holds no children. So this todo starts by defining a component, not by changing a class.
- The shape classes cut the element with `clip-path`. Content inside a clipped element is cut too, so the component must keep the content inside the shape's safe area.
- Shapes already used in components: `shape-hexagon` (layout.js, the hex flip), `shape-ring` (effects.js and layout.js), `shape-chevron-right` (nav.js).

## Relation to #354

Marcos asked for the same approach as the Orbit children container. Orbit's children are `OrbitItem` components (T-034), not a generic children slot. #354 is a different item: a Parallax that takes child layers, each with its own speed. Both need one shared rule: a container that accepts child components, HTML, or plain text, under one settings shape. Decide that rule once, in the shape todo, and make #354 use it.

## Candidates: other components that can take the same pattern

Checked by grep on master (2026-12-03). "Takes children" means the component file uses `children`; "content in settings" means `markup/settings.json` has a `content`, `children` or `html` field. Each candidate needs Code to confirm the details in its file before any work starts.

| Component | Takes children today | Content in settings | Why it fits | Risk |
|---|---|---|---|---|
| Card | yes (`components/ui/card` family) | yes | A card cut to a shape (a notched or ring card) | The shape must not clip the card's text or buttons |
| Button | yes (`components/ui/button.js`) | yes | A button in a pill, notch or arrow shape | Clipped corners lose hit area; keep the tap target at 24 px at least (WCAG 2.2, 2.5.8) |
| Section | yes (`components/widgets/section.js`) | yes | A section with a shaped top or bottom edge | Layout: the shape must not change the section's width (PRODUCT-LINE.md 4, rule 9) |
| Carousel | yes (`components/widgets/carousel.js`) | yes | A slide cut to a shape | Slide widths and the pager must stay the same |
| Marquee | yes (`components/widgets/marquee.js`) | yes | Shaped items in a scrolling row | Low; check the animation's clip |
| Board | yes (`components/ui/board.js`) | yes | A shaped tile in a board | Board layout is a grid; shapes must not break the grid |

## Steps for Code (after the freeze)

1. Confirm the candidate table against each file. Mark any row wrong.
2. Decide the one children rule (components, HTML or plain text) and its settings shape. Write it in `markup/settings.json` and `docs/PRODUCT-LINE.md` section 12, as a new utility family if it is one.
3. Build the Shape component in `components/`, with a markup case and a test under `tests/e2e`.
4. Only then move the candidates, one per PR, core first.

## Must not

- Do not copy a shape's CSS into a component. Use the classes in `styles/utilities.css`.
- Do not allow HTML without the settings' sanitize step.
- Do not start this before the freeze ends.
