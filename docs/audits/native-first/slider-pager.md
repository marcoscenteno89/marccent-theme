MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range
Task: 188. Head: 31130e33ca6e7c229c6c905792c5e023a7275b1a. Date: 2026-12-24.

Other MDN pages checked (each returned HTTP 200 on 2026-12-24, with no redirect, except the last):
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button (the `disabled` attribute: "prevents the user from interacting with the button")
- https://developer.mozilla.org/en-US/docs/Web/CSS/:disabled (matches disabled elements, which "can't be activated")
- https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert (the element and its descendants "cannot receive focus or be clicked")
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/output (a container for "the results of a calculation or the outcome of a user action")
- https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API (the URL `.../API/IntersectionObserver_API` returned 404; this is the current page, HTTP 200. It reports whether a target is visible in the viewport or in a scroll container.)

What the input range page says, for this audit: `input type=range` lets the user pick one value between min and max, "typically represented using a slider or dial control". The SliderPager is not that: it is three controls (previous button, a count, next button) that step between discrete positions. So no native element replaces the whole pager, and the rows below are about its pieces.

## Searched
Command 1 (the task's grep, run on master at the head above):
```
$ grep -rn "SliderPager" core components styles markup
core/components.js:11:import { connectPager, setupSliderPager } from './slider-pager';
core/components.js:184:// SliderPager on its own: the Swiper before it is the slider it pages (core/slider-pager.js). Inside a carousel, the carousel's.
core/components.js:185:define('slider-pager', setupSliderPager);
core/palette-swatches.js:20:// The slider's pager (the SliderPager twin's markup, core/slider-pager.js connects it to the Swiper).
core/slider-pager.js:2: * The slider pager (SliderPager, removed by task 164): previous | "2 / 8" | next, wired to the Swiper
core/slider-pager.js:4: * (core/components.js startCarousel, whose pager sits after its Swiper) and the pager on its own (setupSliderPager).
core/slider-pager.js:67: * SliderPager on its own: a .swiper directly before it is the slider it pages, and this makes that Swiper (a dynamic
core/slider-pager.js:71:export const setupSliderPager = (pager) => {
markup/settings.json:59:  "SliderPager": {"kind": "component", "parent": "Carousel", "admin": [], "settings": {"compact": ...}, "version": 1},
```
Notes on command 1: there is no `components/` folder on master (`ls components`: no such file), so the grep reads nothing there; the grep was run with its errors hidden. There is no `styles/components/slider-pager*` file: the pager's CSS is in `styles/components/carousel.css` (lines 26-28), which the grep does not match because it names the pager by `data-component="slider-pager"`. `markup/settings.json` has the SliderPager entry (line 59). `markup/reference.json` has its HTML under `sliderPager` (line 809) and inside the carousel cases.

Command 2 (JS hooks in the component's file, `core/slider-pager.js`):
```
$ grep -n "addEventListener\|removeEventListener\|setTimeout\|setInterval\|function \|=>\|\.on('" core/slider-pager.js
10:const inertHidden = (s) => {
24:export const connectPager = (swiper, { container, pager }) => {
28:  const show = () => {
36:  swiper.on('snapIndexChange', show);
37:  swiper.on('slideChange', show);
38:  swiper.on('snapGridLengthChange', show); // a resize can change the number of positions (it depends on the width)
40:  const onPrev = () => swiper.slideTo(Math.max(swiper.snapIndex - 1, 0));
41:  const onNext = () => swiper.slideTo(Math.min(swiper.snapIndex + 1, swiper.snapGrid.length - 1));
43:  const onKey = (e) => {
49:  prev?.addEventListener('click', onPrev);
50:  next?.addEventListener('click', onNext);
51:  window.addEventListener('keydown', onKey);
54:  swiper.on('progress', inertHidden);
55:  swiper.on('resize', inertHidden);
56:  swiper.on('slidesUpdated', inertHidden);
57:  return () => {
58:    prev?.removeEventListener('click', onPrev);
59:    next?.removeEventListener('click', onNext);
60:    window.removeEventListener('keydown', onKey);
71:export const setupSliderPager = (pager) => {
75:  let stop = () => {};
77:  import('swiper').then(({ default: Swiper }) => {
81:    stop = () => {
86:  return () => {
```

Command 3 (where the pager is wired, `core/components.js`):
```
$ grep -n "startCarousel\|connectPager\|setupSliderPager\|dataset.pager\|new Swiper" core/components.js
11:import { connectPager, setupSliderPager } from './slider-pager';
163:const startCarousel = (root, Swiper, { A11y }) => {
167:  root.dataset.pager = 'positions';
169:  const swiper = new Swiper(container, {
177:  const undo = connectPager(swiper, { container, pager });
185:define('slider-pager', setupSliderPager);
191:    if (!gone) stop = startCarousel(root, Swiper, modules);
```
`startCarousel` is the Carousel's wiring (its Swiper and `root.dataset.pager`, line 167). It is not SliderPager's JS, so it is not in the table. Its call to `connectPager` is in the table.

Command 4 (pager markup writers, found by `grep -rln "pad-x-sm" scripts core markup`): `scripts/markup-renderers/motion.mjs:24`, `scripts/markup-renderers/forms.mjs:179`, `core/design-cards.js:34`, `core/palette-cards.js:41`, `markup/reference.json`. Each writes the count as `<span class="fs-sm fw-bold pad-x-sm"></span>`.

## Support basis
`docs/SUPPORT-MATRIX.md` (read on master) lists tool versions and screen widths. It names no browser feature. Its browser row is "Chromium only" in tests, and the browser choice (its Q1) is still open for Marcos. So no native feature in this audit has a support answer in that file. Every `yes` or `partly` row below is therefore `support: unclear`, and stays open for Marcos (PRODUCT-LINE.md section 4, rule 13.3).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/slider-pager.js:10-14` `inertHidden` | Sets each slide's `inert` from Swiper's `swiper-slide-visible` class | partly | `inert` global attribute (already used, through the property) | support: unclear | Swiper decides which slides are visible; native has no link to the slider's position. |
| `core/slider-pager.js:30` count text | Writes "n / m" into the `<span>` from `snapIndex` and `snapGrid.length` | partly | `output` element (MDN: "the outcome of a user action"), in place of the `<span>` | support: unclear | Native cannot count the slider's snap positions; JS computes n and m. |
| `core/slider-pager.js:31-32` `prev.disabled`, `next.disabled` | Disables Previous at the first position and Next at the last | partly | `button` `disabled` attribute (already used) | support: unclear | JS decides "first" and "last" from the Swiper position. |
| `core/slider-pager.js:31-32` `classList.toggle('opacity-25')` | Dims the disabled button with the theme class | partly | `:disabled` CSS pseudo-class (matches the disabled button) | support: unclear | JS still sets `disabled`; only the dimming could move to CSS (see Changes). |
| `core/slider-pager.js:36-38` `swiper.on(snapIndexChange, slideChange, snapGridLengthChange)` | Calls `show` when the position or the count changes | no | none | n/a | These events come from Swiper; no native element reports the slider's position. |
| `core/slider-pager.js:40-41` `onPrev`, `onNext` | Calls `swiper.slideTo` one position back or forward, clamped | partly | `button` click (already native: the click event fires on activation) | support: unclear | The click is native; the move is Swiper's `slideTo`. |
| `core/slider-pager.js:43-48` `onKey` (window `keydown`) | Moves on ArrowLeft and ArrowRight while the slider is on screen | no | none | n/a | No native element takes the arrow keys for the whole window; a button gets keys only while it has focus (inferred; the button page does not say this in the lines read). |
| `core/slider-pager.js:45-47` `getBoundingClientRect()` and `window.innerHeight` in `onKey` | Tests whether the slider is on screen, on each key press | partly | `IntersectionObserver` (MDN: reports a target's visibility in the viewport) | support: unclear | The test is synchronous on each key press; an observer would report visibility asynchronously, and JS would still act on it. |
| `core/slider-pager.js:49-51` and `58-60` `addEventListener` / `removeEventListener` (click, keydown) | Wires and unwires the buttons and the window | no | none | n/a | Listener wiring is the mechanism for the rows above; it has no native replacement. |
| `core/slider-pager.js:54-56` `swiper.on(progress, resize, slidesUpdated)` | Calls `inertHidden` when the slides move, resize or change | no | none | n/a | Events from Swiper; see row 1. |
| `core/slider-pager.js:57-63` the undo function | Removes the listeners and resets `disabled` and the dimming class | no | none | n/a | Lifecycle of the wiring; the caller destroys the Swiper. |
| `core/slider-pager.js:25-27` reads of the count `span`, `[data-name="prev"]`, `[data-name="next"]` | Finds the three pager parts by query | no | none | n/a | DOM reads, not behavior. The `data-name` attributes are how the JS finds the parts. |
| `core/slider-pager.js:71-75` `setupSliderPager`: `closest('[data-component="carousel"]')`, `previousElementSibling` check | Does nothing inside a carousel; otherwise finds the `.swiper` before the pager | no | none | n/a | A check between two components in the DOM; no native element does it. |
| `core/slider-pager.js:77` `import('swiper')` | Loads Swiper as its own chunk, only when a pager needs it | no | none | n/a | A JS module load; native HTML has no loader for a library. |
| `core/slider-pager.js:78-79` `new Swiper(container, { slidesPerView: 'auto', spaceBetween: 24, watchSlidesProgress: true })` | Makes the slider the pager moves | no | none | n/a | The slider is Swiper. Replacing it with native scroll is a change to the Carousel, not to the pager, and is not decided here (see Open for Marcos). |
| `core/slider-pager.js:81-84` `stop` (destroys the Swiper) | Tears down the Swiper and the wiring | no | none | n/a | Lifecycle, as the undo row. |

Not JS, found while reading (not in the table): the pager's inline `style` attributes in the markup writers listed under Searched (`border:0;background:none;color:inherit;cursor:pointer` on each button, and `justify-self:center;margin-top:-2rem;border-radius:99px;position:relative;z-index:2` on the bar). See Open for Marcos.

## Changes
- `core/slider-pager.js:33-34` (the `classList.toggle('opacity-25', ...)` calls in `show`) and `:61-62` (the reset in the undo function): remove. Replace with a rule in `styles/components/carousel.css`, next to the TOUCH TARGETS rule (line 28): `[data-component="slider-pager"] > [data-component="button"]:disabled { opacity: .25; }`. The dimming then follows the `disabled` attribute the JS already sets. Visible result: the same (`.opacity-25` is `opacity: .25`, `styles/utilities.css:47`). Browser support of `:disabled` is unclear (row 4).
- `core/slider-pager.js:30` count text, and the `<span class="fs-sm fw-bold pad-x-sm">` it writes into, in `scripts/markup-renderers/motion.mjs:24`, `scripts/markup-renderers/forms.mjs:179`, `core/design-cards.js:34`, `core/palette-cards.js:41` and `markup/reference.json` (the `sliderPager` and carousel cases): `span` → `output`. Support of `output` is unclear (row 2). This change needs its own `ticket` or `code` issue, since it touches the markup generated by the renderers.

## JS still needed
- `core/slider-pager.js:10-14` (`inertHidden`) and `:54-56` (its Swiper events): choose which slides are inert, from Swiper's visible class. Native cannot: the slides in view are decided by the slider's position, which only Swiper knows.
- `core/slider-pager.js:28-35` (`show`): the count "n / m" and the disabled state at the first and last position. Native cannot: it counts positions (`snapGrid`) and reads the current one (`snapIndex`) from Swiper.
- `core/slider-pager.js:36-38` (Swiper events for `show`): keep the count and the disabled state in step with the slider. Native cannot: no native element reports the slider's position.
- `core/slider-pager.js:40-41` (`onPrev`, `onNext`): move the slider one position. Native cannot: the move is Swiper's `slideTo`; the button only reports the click.
- `core/slider-pager.js:43-51` (`onKey`, window keydown): ArrowLeft and ArrowRight move the slider while it is on screen. Native cannot: no native element takes arrow keys for the window while the slider is on screen.
- `core/slider-pager.js:45-47` (on-screen test): the on-screen check on each key press. Native cannot: it is a synchronous test; IntersectionObserver is asynchronous (see row 8). Possible change, not decided here.
- `core/slider-pager.js:71-84` (`setupSliderPager`, its carousel check, the dynamic Swiper import, the teardown): connect a pager on its own to the Swiper before it. Native cannot: no HTML element links two components or loads a library.

## Open for Marcos
- Support of the native features in the rows marked `support: unclear`: `inert`, `output`, the `disabled` attribute on `button`, `:disabled`, and `IntersectionObserver`. `SUPPORT-MATRIX.md` names no browser feature, and its browser choice (Q1) is open. Marcos decides which browsers count, or whether each feature is OK. Until then, the Changes above stay unapproved.
- Not JS, found while reading: the pager's inline `style` attributes (the markup writers listed under Searched). The workspace rules (`/home/marcos/app/CLAUDE.md`, "No custom assets") say projects ship no inline styles. Its fix is a theme class, which would be its own change. Not decided here.
- The Carousel's engine (Swiper, `core/components.js:163-180`) could in principle be replaced by native scrolling (CSS scroll snapping). That is a question about the Carousel, not the pager. Its MDN page was not checked here; it is not in this audit. Marcos decides whether a Carousel audit is wanted.
