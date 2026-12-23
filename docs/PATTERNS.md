# Patterns

A pattern is an arrangement of the theme's components and classes with nothing of its own: no behavior, no CSS, no
markup a component doesn't already write. A component is a single unit that has one of those (PRODUCT-LINE.md 4.7).
A site arranges a pattern its own way, so the theme doesn't ship it as a component: this list says what each pattern is
made of, the admin data it needs, and its markup as the reference, and each output builds it from its own parts
(WordPress: a block pattern of Marccent blocks; html: the markup, or the components in JSX).

One entry per pattern: what it's for, its parts, the admin data it needs (`markup/outputs.json`'s kinds), its markup
(a file in the marccent-patterns repository, whose `npm test` fails on a class the theme doesn't define; the theme's
`npm test` runs the same check against the theme as it's being changed) and where it's built (wp, html). The converter
to each output's blocks and tags: not built yet (TICKETS.md T-037).

## Footer

A site's footer: the brand and a line about the site, link columns, then a legal row (copyright, policy links) and the
social icons. Every part is optional. One column on phones; the brand beside the columns from 40rem, the columns side
by side as they fit. `id="footer"`, so the theme pauses its animations while it's scrolled away (core/offscreen.js).
It was a component (Footer) until 1.0.0-rc.17.

- **Parts:** Grid classes (`layout-1-2`, `layout-ends`, `cols-1`), Menu (a column's links: `cols-1`, `gap-0`; the
  legal links: `auto-cols`; the social links: icon only, `auto-cols`), text.
- **Admin data:** menu (each column, the legal links, the social links: a menu each), site (the brand: the site's
  name and logo; the line about it).
- **Built in:** html (marccent.com's own footer, `marccent/next/components/layout/footer.tsx`); wp: a Footer block
  pattern (TICKETS.md T-032).

Markup: [footer.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/footer.html) (marccent-patterns).

## Image card

A photo filling a card, its text and buttons in front, always readable: a fade up from the bottom, a tint, frosted
glass, or a blur on part of the photo; or a live animation instead of (or over) the photo. It was the ImageCard
component (removed 2026-11-10, TICKETS.md T-033).

- **Parts:** Card (`pad-0`, `.stack`: the layers on one cell), the image (`.media-cover`), an overlay (`.overlay`,
  `.overlay-blur` for the lower part blurred, `.overlay-focus` for all but the middle, `.overlay-tint` for the theme's
  gradient), the content (`self-end`, a badge as `.chip`). For a live animation, an animation element
  (`data-component="animation"`) in the image's place.
- **Admin data:** none (the image from the Media Library, like any image).
- **Built in:** html (the theme's animation player, `components/visuals/animations.js`; marccent.com's cards, still
  on the component until it takes this release); wp: a block pattern of Card, Image and text blocks.

Markup: [image-card.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/image-card.html) (marccent-patterns).

## Collage

Tiles of different sizes packed on one grid: photos, animations, cards. It was the Collage component (removed
2026-11-10, TICKETS.md T-033).

- **Parts:** Grid (`dense`, `minimumRowHeight`: `.dense .rows-min`), Cards or Image cards with size classes
  (`span-2`, `span-3`, `.row-span-2` to `-4`), border variants (a frame, an accent ring) when needed.
- **Admin data:** rows (the tiles, when they're data).
- **Built in:** html (marccent.com's Images and Animations pages, still on the component until it takes this
  release); wp: a Grid of Cards.

## Header

A site's header: the brand at the start; at the end the main menu, folding behind a menu button where the header is
under 64rem (Menu `fold`), a call to action and the theme controls. Sticky at the top. It was the NavBar component
(removed 2026-11-10); its floating pill variant is the Floating header (below).

- **Parts:** Section (`as` header, `wrap wrap-fluid` outside, `.wrap` inside: the fold's container), Grid
  (`auto-cols cols-between`: the brand at the start, the rest at the end), Menu (`fold`, `auto-cols`, `.menu-quiet`),
  Button, the theme controls (MiniThemeEditor, or a Popover holding it).
- **Admin data:** menu (the main menu), site (the brand), theme (what visitors may change).
- **Built in:** wp (marccent-wp's Header block pattern, the header template part); html: marccent.com (inactive; it
  still uses NavBar, T-032).

Markup: [header.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/header.html) (marccent-patterns).

## Floating header

The Header over the top of the page, a pill that lets the hero show through: see-through while the page is at its
top, solid (its background, border and shadow) once it scrolls. It takes no room, so the page's first section (a hero)
starts under it, and takes `.pad-top-header` so its content starts below the bar. It was NavBar's floating variant
(removed 2026-11-10).

- **Parts:** the Header's (above); `.fixed-top` and `.pe-none` on the frame (clicks beside the pill reach the page),
  `.pill`, `.bg border shadow`, `.solid-on-scroll` and `.pe-auto` on the bar; `.pad-top-header` on the page's first
  section (the bar's height, `--header-height`, which the engine measures, plus the section's rhythm).
- **Admin data:** the Header's.
- **Built in:** wp (marccent-wp's Floating header block pattern).

Markup: [header-floating.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/header-floating.html) (marccent-patterns).

## App frame

An app or docs page: a Sidebar down the side, the page beside it; below 64rem the Sidebar is a top bar and the page
under it. Was the AppShell component (removed 2026-11-10).

- **Parts:** Grid (`layout-ends` with `--start: 1`, in a `.cq`), Sidebar (its content a Menu with `cols-1` and
  `.menu-vertical`, then anything for the bottom), the page.
- **Admin data:** menu (the sidebar's links), site (the brand).

Markup: [app-frame.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/app-frame.html) (marccent-patterns).

## Section heading

The heading over a section: a small label (the eyebrow), the title and a line of text, centered by default. Its text
keeps a readable width (`.measure`) and is centered under the title. Put it as the first child of a Section.

- **Parts:** Grid (`cols-1 gap-sm`, `justify-center text-center` to center; without them it starts at the
  start), `.eyebrow`, a heading (`h2`, sized by `.display-*` or `h1`…), a paragraph (`.fs-lg .opacity-75`,
  `.measure`).
- **Admin data:** none (its text is the page's).
- **Built in:** wp: a block pattern (Marccent Blocks' Grid and core Heading and Paragraph blocks); html: the markup.

Markup: [section-heading.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/section-heading.html) (marccent-patterns).

## Announcement row

One line above the Header: a short notice and a link (a sale, an opening, a new service), on a color fill. On phones
it wraps under itself, still centered.

- **Parts:** a band (`bg-primary` or another fill; its links take the fill's text color, colors.css), `.wrap`,
  `.fs-sm`, `.text-center`, `pad-y-xs`; a link.
- **Admin data:** none (or site: a notice set for the whole site).
- **Built in:** wp: a block pattern placed before the Header in the header template part.

Markup: [announcement.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/announcement.html) (marccent-patterns).

## Back to top

A round button in the bottom corner that takes the visitor back to the top of the page. Hidden while the page is at
its top, it fades in once the page scrolls (`.scrolled-only`).

- **Parts:** Button (icon only, `arrow-up`, `href="#"`, an `aria-label`), `.position-fixed .bottom-0 .end-0
  .z-sticky` and a padding class on a frame (`.pe-none`, so clicks beside it reach the page; the button `.pe-auto`),
  `.scrolled-only`.
- **Admin data:** none.
- **Built in:** wp: a block pattern in the footer template part.

Markup: [back-to-top.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/back-to-top.html) (marccent-patterns).

## Hero

A page's first section: an eyebrow, the title, a line and a call to action, centered over a band (a gradient, an
image as in the Image card, or an animation playing behind it, layered with `.stack`). At least 70% of the window
tall.

- **Parts:** Section (`wrap wrap-fluid`, `.stack`, a fill class), Animation (optional, behind), the Section
  heading's parts, Button (`light` on a fill) and a link.
- **Admin data:** none.
- **Built in:** wp: a block pattern.

Markup: [hero.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/hero.html) (marccent-patterns).

## Pricing table

Plans side by side, the featured one raised (`.shadow-lg`, a `.chip` over it); each its name, a Price, its features
and a button. A TabBar over them switches the period: a Tab per period (Monthly, Yearly), each holding the plans with
that period's Prices. Plans wrap under each other below 16rem each.

- **Parts:** TabBar and Tab (the periods), Grid (`--min: 16rem`), Card, Price, Chip, Button (`justify-self-start`).
- **Admin data:** none (or rows: a plan per row).
- **Built in:** wp: a block pattern.

Markup: [pricing.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/pricing.html) (marccent-patterns).

## Bento grid

Cards of different sizes packed into one grid: some over two rows (`.row-span-2`), the holes filled (`.dense`), every
row at least `--row` tall (`.rows-min`).

- **Parts:** Grid (`dense`, `rows-min`, `--cols`, `--row`), Card.
- **Admin data:** none.
- **Built in:** wp: a block pattern.

Markup: [bento.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/bento.html) (marccent-patterns).

## Bar sparkline

A few bars to show a trend at a glance, inside a card or beside a number: each bar's height is its value's share of
the largest, its label for screen readers on the whole (`role="img"`). For a chart with axes and values: no theme component (Graph was removed by task 064, 2026-12-10; the way back is in docs/wishlist-components.md).

- **Parts:** Grid (`fixed`, `items-end`, `--cols` one per bar, a height), a fill class and `.round` on each bar.
- **Admin data:** none (or rows).
- **Built in:** wp: a block pattern.

Markup: [bar-sparkline.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/bar-sparkline.html) (marccent-patterns).

## Call to action

A band near the end of a page: a title and a line, and a button at the end; on phones the button goes under them.

- **Parts:** Section (`wrap wrap-fluid`, a fill class), `.row-wrap` with `.grow` on the text, Button (`light` on a
  fill).
- **Admin data:** none.
- **Built in:** wp: a block pattern.

Markup: [call-to-action.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/call-to-action.html) (marccent-patterns).

## Call bar

On phones, Call and Get a quote buttons fixed along the bottom of the window, always in reach; from 48rem it's gone
(the header's call to action takes over). A spacer of its height ends the page, so the bar never covers the footer's
last line.

- **Parts:** `.fixed-bottom`, `.d-md-none`, `.bg .border-top`, Grid (`fixed`, `--cols: 2`), Button (`.w-100`, one a `tel:`
  link: Contact's number); a spacer (`.d-md-none`, the bar's height).
- **Admin data:** site (the phone number, the quote page).
- **Built in:** wp: a block pattern in the footer template part (it replaces Marccent Local's `inc/callbar.php`).

Markup: [call-bar.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/call-bar.html) (marccent-patterns).

## Atom

A nucleus of five balls with three electrons, each on its own tilted ring: the rings are squashed to 38% of their height
and turned by -30, 30 and 90 degrees, so they cross, and each electron turns on its ring (periods of 3, 4 and 5
seconds) and stays round. It waits while the pointer is over it, and stays still for reduced motion. Built on Orbit's
`period` and `tilt`.

- **Parts:** a Stack (`stack square cq`, `role="img"` and an `aria-label` such as "An atom") holding, back to front: three
  Orbits (`period` 3, 4 and 5, `tilt` -30, 30 and 90 as the Orbit's rotation and squash, `--pointer` transparent, one
  Orbit item each, a span that isn't a button, so it can't be clicked, and each electron starts at 0, 120 and 240 degrees
  so the three start apart), then the nucleus: a Stack of five circles (`bg-danger`, `bg-primary`, `bg-gradient`).
- **Admin data:** none.
- **Built in:** wp: a block pattern of Marccent blocks (Orbit, with its period and tilt); html: its markup. Its speed
  and label were settings of the Atom component; in the pattern they are the periods and the `aria-label`.

Markup: [atom.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/atom.html) (marccent-patterns).

## Orbit clock

A clock in three rings, each synced to the clock so it never drifts: the hours outside (12 numbers, the current hour
lit), the minutes and seconds inside, each with its pointer as a hand, and the time on a panel in the middle. Synced
rings are displays: their items are not buttons and can't be clicked. Built on Orbit's `sync` (core/orbit.js).

- **Parts:** a Stack (`stack square cq`) holding, back to front: an Orbit for the hours (`sync`, `autoPlay`,
  `interval` 3600000, `startAngle` -90 so 12 is at the top, `hub` false, 12 Orbit items, each a numbered span), an
  Orbit for the minutes and one for the seconds (`sync`, `autoPlay`, `positions` 60, `startAngle` -90, `interval`
  60000 and 1000, their rings at 72% and 50% of the box, `--wedge` 10deg and 6deg for the hands); then a panel (`bg
  border round shadow-sm pad-sm`) with a Clock.
- **Admin data:** none.
- **Built in:** wp: a block pattern of Marccent blocks (Orbit, Clock); html: its markup, once the Clock has a vanilla
  port (the time is blank until then: the Clock has no vanilla engine yet, #348).

Markup: [orbit-clock.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/orbit-clock.html) (marccent-patterns).

## Solar system

The Sun in the middle and eight planets, each going round its own track at its own speed: one Orbit per planet, with
`period` (seconds per turn: Mercury 5, Neptune 131, the rest slower by the square root of their orbital period). A
click on a planet picks it (the Orbit's pick: its outline in the theme gradient); the rings pause on hover and focus,
and stay still for reduced motion.

- **Parts:** a Stack (`stack square cq`) holding, back to front: the Sun (a `circle bg-gradient pe-none`, in the
  middle, so the planets pass over it), then one Orbit per planet: `period`, `--orbit-radius` 50cqi (the track is the
  Orbit's full box), its width twice its track's radius (a percentage of the Stack), `--pointer` transparent (no
  wedge), `hub` false, and one Orbit item: the planet, a button (`circle orbit-button`, `--item` its size, `aria-label`
  and `data-name` its name, `data-text` its fact). Saturn's ring is a shape-ring inside its planet.
- **Admin data:** none.
- **Built in:** wp: a block pattern of Marccent blocks (Orbit, one per planet); html: its markup. Its facts are kept
  in `data-text`, shown only by an Orbit with a hub, which these don't have (one hub per planet would overlap in the
  middle).

Markup: [solar-system.html](https://github.com/marcoscenteno89/marccent-patterns/blob/main/patterns/solar-system.html) (marccent-patterns).

## To check: components that may be patterns (TICKETS.md T-033)

The audit of 2026-11-09 (every component in `markup/settings.json`): these only arrange other components and classes.

| Component | Made of | Note |
|---|---|---|
| CodeTabs | TabBar, Code | decided: a component (its editors are one value: 4.5.1) |
| AppShell | Sidebar, a Menu, the page, Grid classes | done 2026-11-10: removed; its collapse is the Sidebar component's, the frame the App frame pattern (above) |
| Collage | Grid (dense packing, a minimum row height), Cards with an image, size classes on them (`span-2`, a row span), border variants (a frame, an accent ring) | done 2026-11-10: removed; the Collage pattern (above) |
| HexWall | HexGrid (a component: it places each child by its place), its HexFlip children | removed (1.0.0-rc.21): not a pattern; a HexGrid with HexFlip children (marked with their parent) is the wall; in WordPress a Loop of HexFlip inside HexGrid |
| ImageCard | Card, an image, overlay classes | done 2026-11-10: removed; the Image card pattern (above) |
| StatCard | a ring (progress), Icon, the number, a label | moved (task 134): now the pattern `stat-card` in marccent-patterns (`patterns/stat-card.html`); removed from the theme's components and markup. It goes inside a Card (the Card is the box) |
| TicketCard | Card, `.shape-ticket`, a list | done: Card + the ticket variant (1.0.0-rc.18) |
| Timeline | a list, Icon, Button, classes | decided: a component (its line depends on each row's place: 4.5.2), and its events become children: a Timeline item component, marked with Timeline as its parent; in WordPress a Loop of them (to build) |

Borderline, kept as components for now: Dock (a Menu of icons with a magnify effect; maybe a Menu look),
ThemeEditor and MiniThemeEditor (arrangements of the theme controls, but used whole).
