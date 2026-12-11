# Task 060: shape classes that do not follow shape-[full name] (audit of 2026-12-09)
Status: open
Repo: marccent-theme
Issue: none yet (Hub opens one when Marcos answers the decisions below)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: decide D2 below (D1, D3, D4, D5 and D6 are closed). D2 is decided in part: see the 2026-12-10 ticket note. Renames and removals of existing class names need his OK (AGENTS.md rule 11).

## Why this task exists

Marcos's rule (2026-12-09, PRODUCT-LINE.md section 4, rule 12): every shape class is named `shape-[full name]`, with full names and no abbreviations. All 39 `.shape-*` rules in `styles/utilities.css` already follow it. This task lists the shapes that do not, found by a read-only search of master (`git grep` over `styles/`, `components/`, `core/`, `markup/`). The adapters' CSS (marccent-blocks, marccent-wp, and others) was NOT searched. Do that in a separate audit before any change there.

The search is a read-only check. Nothing in this task changes a file until Marcos decides.

## The table

| # | file:line | current name | what it is | proposed |
|---|---|---|---|---|
| 1 | `styles/utilities.css:71` | `.pill` (`border-radius: 100vmax`) | a border-radius helper: rounds the two ends of a box, sets no size and clips nothing. NOT a duplicate of `.shape-pill` (line 342: `aspect-ratio: 5 / 2`, `border-radius: 100vmax`, `overflow: clip`). Read 2026-12-09 | D1: keep |
| 2 | `styles/utilities.css:72` | `.circle` (`border-radius: 50%`) | a border-radius helper: rounds the corners to a circle, keeps the box's own size, border and shadow. NOT a duplicate of `.shape-circle` (line 312: `clip-path: circle(50%)`, which also cuts borders and shadows, and forces a square box via line 311). Read 2026-12-09 | D1: keep |
| 3 | `components/ui/compare.js:35,36,40`, `components/ui/tag-input.js:68,70`, `components/visuals/effects.js:138,140,176`, `components/theme/palette-cards.js:80` | `pill` and `circle` classes in JSX | the uses of rows 1 and 2. `core/orbit.js:42` also finds the orbit pointer by `:scope > .circle`, so a rename there moves that selector too | move with D1 |
| 4 | `styles/components/modal.css:33` | `.modal.ticket` (notched edge, `--notch`) | a shape drawn by a component's own class; `markup/settings.json` also has a Card variant `"ticket"` | a `shape-ticket` on the modal's own box, or the variant name stays and its shape is `shape-ticket` (D2) |
| 5 | `styles/designs.css:185,188`, `styles/designs/cyberpunk.css:13,16`, `styles/themes/cyberpunk.css:24,27` | `clip-path: polygon(...)` on `.btn` (cut corners, 1rem or .5rem) | a cut-corner shape set by a design theme, with its own size | `shape-bevel` (20% cut) is close but not the same size: a token and `shape-bevel`, or the design keeps it (D3) |
| 6 | `styles/components/gauge.css:27,67`, `styles/components/loading.css:16,36,40,49`, `styles/components/clock.css:35,55`, `styles/components/avatar.css:12`, `styles/components/calendar.css:45` | `border-radius: 50%` in component CSS | a circle drawn by a component (a gauge's dial, a spinner, a clock face, an avatar, a calendar dot) | `shape-circle` on the element, from the markup (D4); a markup change reaches every adapter |
| 7 | `styles/components/gauge.css:43` | `border-radius: 999px 999px 0 0` | a half dial, a semicircle, inside gauge | `shape-semicircle` (line 314) on the element (D4) |
| 8 | `styles/components/loading.css:18`, `styles/components/gauge.css:31,49`, `styles/components/orbit.css:15`, `styles/hovers.css:374,376` | `mask: radial-gradient(...)` / `mask: linear-gradient(...)` rings | a ring or a fade drawn by a mask | not a shape class: it is the drawing of a component or a hover. Listed for information only (no change) |
| 9 | `markup/reference.json:896,908`, `markup/dividers.json`, `lib/divider-shapes.js` (`SHAPES` and `MORPHS`) | `data-shape="wave"`, `"mountains"` and others (14 shapes: wave, waves, slant, curve, arc, notch, peaks, zigzag, torn, clouds, hills, mountains, forest, skyline) | a shape family under another attribute, drawn as a mask by Divider. Names overlap `shape-wave` and `shape-slant` in utilities.css | either it stays a family of its own with its own attribute (D5), or each becomes a `shape-*` class (a large change, 14 shapes) |
| 10 | `styles/utilities.css:63` and `:67` | `.round`, `.round-media` (corner radius) | corner radius, not a shape: out of scope of the rule | no change; listed so that nobody reads it as a shape (D6) |

Full names: all 39 `.shape-*` classes are full names. None is abbreviated. `hex` never appears as a shape name (`.hex` in `components/theme/palette-swatches.js:21` and `core/canvas.js:33` is a colour value).

## Decisions for Marcos (Needs Marcos above)

- **D1: closed, keep (Marcos, 2026-12-09: \"a. keep them all\").** `.pill`, `.circle` and `.round` stay as they are. They are border-radius helpers, not shapes, and not duplicates of `shape-pill` or `shape-circle` (the code differs: see rows 1 and 2). No change under D1. Rows 1, 2 and 3 are closed with it.
- **D2**: Modal `.ticket` and Card's variant `"ticket"`: keep the variant name and give the box `shape-ticket`?
- **D3: closed, keep (Marcos, 2026-12-10, card "Accept D3 and D5").** The cut corners on `.btn` in the design stay in the design. No token, no `shape-bevel`. No change.
- **D4: closed, CSS selector only (Marcos, 2026-12-10, card answer).** The `shape-*` classes are selector hooks only. No markup change for 1.0: component circles (#6, #7) keep their own CSS. No change.
- **D5: closed, keep (Marcos, 2026-12-10, card "Accept D3 and D5").** The Divider's `data-shape` values stay a family of their own under their own attribute. No change.
- **D6: closed, out of scope (Marcos, 2026-12-10: "d6 correct").** `.round` and `.round-media` are corner radius, not shapes. No change.

- **2026-12-10, ticket (Marcos):** `ticket` is a design utility (one design of a family of designs that Marcos plans to add to), not a shape. Its current places: the Card variant (`markup/variants.json`, `styles/variants.css`, `on: ["Card"]` only), the Modal look (`.modal.ticket` in `styles/components/modal.css`), and the shape `.shape-ticket` (`styles/utilities.css`). D2 decided (Marcos, 2026-12-10): ticket is a design utility used by Card and Modal. Modal's `.modal.ticket` look moves onto the ticket variant in a separate task (see Notes). D4 closed (CSS selector only).

## Steps (after the decisions)

1. Do only the decided rows. One goal per PR: rows 1 to 3 in one PR, row 4 in another, and so on.
2. For each rename, run `git grep -n "<old name>"` over `components/`, `core/`, `markup/`, `styles/` before the change, and paste the output into the PR body. Do the same after the change: the old name must not appear.
3. Run `npm test` in marccent-theme. Paste the last line of its output in the PR body.
4. Do not commit `dist/`.
5. Open the PR with `Closes #N` (the issue Hub opens) and stop. Hub merges.

## Pass when

- Every decided row is done, and `git grep` shows the old name gone in the repo.
- `npm test` passes on the PR head.

## Fail when

- A removed name is still used anywhere in the repo.
- A shape changes its look without a Chrome check (the cases page is the verifier: Hub writes the Chrome task).
