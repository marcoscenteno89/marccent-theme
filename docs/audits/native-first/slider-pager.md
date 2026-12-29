MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/range (the URL in the task, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range, redirects to it; HTTP 200)
Task: 188. Head: beaf48db3591040228d583fee1e86bb9dd0f4519. Date: 2026-12-29.

Other MDN pages checked on 2026-12-29 (each returned HTTP 200, after redirect):
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output: "a container element into which a site or app can inject the results of a calculation or the outcome of a user action".
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert: the element and its descendants "cannot receive focus or be clicked".
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:disabled: HTTP 200 only; its wording was not extracted, so no claim is made from that page.
- https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver: "provides a way to asynchronously observe changes in the intersection of a target element".

What the input range page says, for this audit: `input type=range` lets the user pick one value between min and max, "typically represented using a slider or dial control". The SliderPager is not that: it is three controls (previous button, a count, next button) that step between discrete positions. So no native element replaces the whole pager. The rows below are about its pieces.

## Searched
Paths: the task names `audits/native-first/`, `SUPPORT-MATRIX.md` and `tasks/templates/`. On master these are at `docs/audits/native-first/`, `docs/SUPPORT-MATRIX.md` and `docs/tasks/templates/native-audit.md`. This audit is written at `docs/audits/native-first/slider-pager.md`, the path the README's table uses.
Named files that do not exist on master: `styles/components/slider-pager*` (there is no such file; the pager's CSS is in `styles/components/carousel.css`, lines 32-43). `core/slider-pager.js` exists (22 lines). `markup/settings.json` has the entry (line 59). `docs/SUPPORT-MATRIX.md` exists.
The file `docs/audits/native-first/slider-pager.md` already existed on master from an earlier run (head 31130e33, 2026-12-24). Its line numbers pointed at code that changed in 882010a8 (2026-12-27, the Slider class), so it was rewritten against the head above.

Command 1 (the task's grep, run on master at the head above, 2026-12-29):
```
$ grep -rn "SliderPager" core components styles markup | head -80
core/components.js:15:import { setupSliderPager } from './slider-pager';
core/components.js:166:// SliderPager on its own: the Swiper before it is the slider it pages (core/slider-pager.js). Inside a carousel, the carousel's.
core/components.js:167:define('slider-pager', setupSliderPager);
core/slider-pager.js:2: * The slider pager (SliderPager, removed by task 164): previous | "2 / 8" | next, wired to the Swiper before it. This is the
core/slider-pager.js:3: * plain-JS pager on its own (setupSliderPager). The carousel's pager (core/components.js) is wired by the same Slider
core/slider-pager.js:9: * SliderPager on its own: a .swiper directly before it is the slider it pages, and this makes that Swiper (a dynamic
core/slider-pager.js:13:export const setupSliderPager = (pager) => {
markup/settings.json:59:  "SliderPager": {"kind": "component", "parent": "Carousel", "admin": [], "settings": {"compact": {"type": "boolean", "about": "Smaller and tighter, for a row of controls (the mini editor's palette squares)", "sanitize": "boolean"}}, "version": 1},
```
Lines 2, 3 and 9 of `core/slider-pager.js` are comments; they are not JS behavior, so they have no row.

Command 2 (the JS hooks in the pager's files, run on master at the head above):
```
$ grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/slider-pager.js core/slider.js
core/slider.js:25:const inertHidden = (s) => {
core/slider.js:39:export const connectPager = (swiper, { container, pager }) => {
core/slider.js:43:  const show = () => {
core/slider.js:55:  const onPrev = () => swiper.slideTo(Math.max(swiper.snapIndex - 1, 0));
core/slider.js:56:  const onNext = () => swiper.slideTo(Math.min(swiper.snapIndex + 1, swiper.snapGrid.length - 1));
core/slider.js:58:  const onKey = (e) => {
core/slider.js:64:  prev?.addEventListener('click', onPrev);
core/slider.js:65:  next?.addEventListener('click', onNext);
core/slider.js:66:  window.addEventListener('keydown', onKey);
core/slider.js:72:  return () => {
core/slider.js:85:  #undoPager = () => {};
core/slider.js:94:  // Loads Swiper, then makes it. Returns the stop function (the setups return it).
core/slider.js:97:    Promise.all([ import('swiper'), label ? import('swiper/modules') : null ]).then(([ { default: Swiper }, modules ]) => {
core/slider.js:101:    return () => this.stop();
core/slider.js:110:    this.#undoPager = () => {};
core/slider.js:131:      swiper.on('lock', () => onFit(true));
core/slider.js:132:      swiper.on('unlock', () => onFit(false));
core/slider.js:138:      this.#observer = new ResizeObserver(() => {
core/slider-pager.js:13:export const setupSliderPager = (pager) => {
```
Lines 131-138 are the `onFit` and `measureSlides` options. The standalone pager never passes them (`setupSliderPager` passes only `pager`), so they are not the pager's behavior; they have a row anyway so that every hit is accounted for.

Command 3 (where the pager is wired, `core/components.js`): line 167 registers `setupSliderPager` for `data-component="slider-pager"`. The carousel's own setup (`define('carousel', …)`, `core/components.js:170-176`) is not SliderPager's JS. It uses the same `Slider` class, so it appears only where it shares a row.

Not JS (found while reading, no row):
- `core/markup-html.js:16`: the count `<span>` (`fs-sm fw-bold pad-x-sm`; compact: `fw-bold text-nowrap`). It is markup; see Changes.
- `core/markup-html.js:25`: the slide's inline `style="--slide-width:…"`. It is a custom property on the slide, not the pager, and it is not in this audit.
- `core/palette-swatches.js:91-97`: `showPager` toggles `d-none` on the pager. The palette does this, not the pager; the pager's JS does not read it.
- `styles/components/carousel.css:32-43`: the pager's CSS. It is CSS, not JS.

## Support basis
`docs/SUPPORT-MATRIX.md` (read on master) lists tool versions and screen widths. Its browser row is "Chromium only" in tests, and the browser choice (Part 2, Q1) is still open for Marcos. It names no browser feature: none of `inert`, `output`, the `disabled` attribute, `:disabled` or `IntersectionObserver` is in it. So every `yes` or `partly` row below is `support: unclear`. Nothing is decided here (PRODUCT-LINE.md section 4, rule 13.3).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/components.js:167` `define('slider-pager', setupSliderPager)` | Registers the setup for each element with `data-component="slider-pager"` | no | none | n/a | Registration by the enhance system; no HTML element does it. |
| `core/slider-pager.js:14` carousel check: `closest('[data-component="carousel"]')` | Does nothing when the pager is inside a Carousel (the carousel owns it) | no | none | n/a | A check between two components in the DOM; no native element does it. |
| `core/slider-pager.js:15-16` `previousElementSibling` and `classList.contains('swiper')` | Takes the element before the pager as the slider; does nothing if it is not a `.swiper` | no | none | n/a | HTML does not link a control to the slider whose behavior it drives. `aria-controls` names an element but does not connect behavior (inferred; not checked on MDN). |
| `core/slider.js:97` `import('swiper')` (in `start()`, reached from `core/slider-pager.js:17`) | Loads Swiper as its own chunk, only when a pager needs it | no | none | n/a | A JS module load; native HTML has no loader for a library. |
| `core/slider.js:120-125` `new Swiper(container, { slidesPerView: 'auto', spaceBetween: 24, watchSlidesProgress: true })` | Makes the slider the pager moves | no | none | n/a | The slider is Swiper. Replacing it is a Carousel question, not the pager's (see Open for Marcos). |
| `core/slider.js:25-28` `inertHidden` and `core/slider.js:68-71` its calls (now, and on Swiper `progress`, `resize`, `slidesUpdated`) | Sets each slide's `inert` from Swiper's `swiper-slide-visible` class | partly | `inert` global attribute (MDN: "cannot receive focus or be clicked") | support: unclear | Native makes a slide inert. Which slides are in view is decided by the slider's position, which only Swiper knows. |
| `core/slider.js:40, 44` count text: `querySelector('span')` and `textContent = "n / m"` | Writes "n / m" into the count, from `snapIndex` and `snapGrid.length` | partly | `output` element (MDN: "the outcome of a user action"), in place of the `span` | support: unclear | Native holds the text. JS computes n and m (positions, not slides). |
| `core/slider.js:48-49` and `76-77`, the `disabled` part: `prev.disabled = atStart`, `next.disabled = atEnd`, reset on undo | Disables Previous at the first position and Next at the last | partly | `button` `disabled` attribute (already used) | support: unclear | JS decides "first" and "last" from Swiper's position. |
| `core/slider.js:48-49` and `76-77`, the class part: `classList.toggle('opacity-25', …)`, `classList.remove('opacity-25')` on undo | Dims the disabled button with the theme class `opacity-25` | partly | `:disabled` selector in CSS (matches the disabled `button`) | support: unclear | The dimming could follow the `disabled` attribute the JS already sets. The class toggle itself is JS (see Changes). |
| `core/slider.js:51-54` `swiper.on('snapIndexChange' / 'slideChange' / 'snapGridLengthChange', show)` and the first `show()` | Calls `show` when the position or the number of positions changes, and once at start | no | none | n/a | Events from Swiper. No native element reports the slider's position. |
| `core/slider.js:55-56` `onPrev`, `onNext` (`swiper.slideTo`, clamped to the snap grid) | Moves the slider one position back or forward | partly | `button` activation (its click event fires natively) | support: unclear | The click is native. The move is Swiper's `slideTo`. |
| `core/slider.js:58-62` `onKey` (window `keydown`, ArrowLeft and ArrowRight) | Moves to the previous or next position while the slider is on screen | no | none | n/a | No native element acts on arrow keys for the whole window. A button gets key events only while it has focus (inferred from the browser's focus model; the `button` page was not read for this). |
| `core/slider.js:60-61` on-screen test: `getBoundingClientRect()` and `window.innerHeight`, on each key press | Tells whether the slider is on screen, for the key handler | partly | `IntersectionObserver` (MDN: "asynchronously observe changes in the intersection") | support: unclear | The key handler needs an answer at once. The observer reports later, and JS would still act on its report. |
| `core/slider.js:64-66` and `73-75` `addEventListener` / `removeEventListener` (button click, window keydown) | Wires and unwires the two buttons and the window | no | none | n/a | Listener wiring for the rows above; it has no native replacement. |
| `core/slider.js:40-42` reads of the count, `[data-name="prev"]` and `[data-name="next"]` | Finds the three pager parts by query | no | none | n/a | DOM reads, not behavior. The `data-name` attributes are how JS finds the parts. |
| `core/slider.js:72-78` undo function (returned from `connectPager`); `core/slider.js:85, 110` `#undoPager` | Removes the listeners and resets `disabled` and the dimming class | no | none | n/a | Lifecycle of the wiring. |
| `core/slider.js:101, 106-115` `start()` returns `stop`; `stop()` undoes the pager, disconnects the observer and destroys the Swiper | Tears the slider down; a stop before Swiper loads means it is never made | no | none | n/a | Lifecycle. The caller (the enhance system) calls it. |
| `core/slider.js:117-127` `#make`: `new Swiper`, then `connectPager(swiper, { container, pager })` | Makes the Swiper and wires the pager to it | no | none | n/a | Wiring of two JS objects. |
| `core/slider.js:130-134` `onFit` (`lock` / `unlock`) and `core/slider.js:136-144` `measureSlides` (ResizeObserver) | Options of the palette swatches only; the standalone pager passes neither | no | none | n/a | Not the pager's behavior. Listed so that every grep hit has a row. |

## Changes
Each change is in `connectPager` (`core/slider.js`), which the Carousel and the palette swatches also use. Each change therefore changes three components; each one needs its check.
- `core/slider.js:48-49` and `76-77` (the `opacity-25` toggle in `show` and its reset in undo): remove. Add to `styles/components/carousel.css`, after line 32 (the TOUCH TARGETS rule): `[data-component="slider-pager"] > [data-component="button"]:disabled { opacity: .25; }`. The dimming then follows the `disabled` attribute the JS sets. The visible result is meant to be the same (`.opacity-25` is `opacity: .25`, `styles/utilities.css:47`). Its support is `support: unclear` (row `:disabled`).
- `core/slider.js:40` and `:44`, and `core/markup-html.js:16` (`pagerHtml`, both the compact and the normal count): `span` → `output`. The query at `core/slider.js:40` becomes `querySelector('output')`. The e2e tests that read the count by `span` change with it: `tests/e2e/carousel.spec.mjs:53` and `:111`. `markup/reference.json` may hold the same `span` (its `sliderPager` case); not checked here. Its support is `support: unclear` (row `output`).
- No change for the `disabled` attribute, the click listeners or the keydown listener: they are already native or have no native replacement.

## JS still needed
- `core/slider.js:25-28` (`inertHidden`) and `:68-71` (its Swiper events): choose which slides are inert, from Swiper's visible class. Native cannot: the slides in view are decided by the slider's position, which only Swiper knows.
- `core/slider.js:43-50` (`show`): the count "n / m" and the disabled state at the first and last position. Native cannot: it counts positions (`snapGrid`) and reads the current one (`snapIndex`) from Swiper.
- `core/slider.js:51-54` (Swiper events for `show`): keep the count and the disabled state in step with the slider. Native cannot: no native element reports the slider's position.
- `core/slider.js:55-56` (`onPrev`, `onNext`): move the slider one position. Native cannot: the move is Swiper's `slideTo`; the button only reports the click.
- `core/slider.js:58-63` (`onKey`): ArrowLeft and ArrowRight move the slider while it is on screen. Native cannot: no native element takes arrow keys for the window while the slider is on screen.
- `core/slider.js:60-61` (on-screen test): the synchronous check on each key press. Native cannot give a synchronous answer; `IntersectionObserver` is asynchronous. Possible change, not decided here.
- `core/slider-pager.js:13-17` (`setupSliderPager`: the carousel check, the sibling check, the Slider start) and `core/slider.js:95-115` (the dynamic Swiper import, the teardown): connect a pager on its own to the Swiper before it. Native cannot: no HTML element links two components or loads a library.

## Open for Marcos
- Support of the native features in the rows marked `support: unclear`: `inert`, `output`, the `disabled` attribute on `button` (already used), `:disabled`, and `IntersectionObserver`. `docs/SUPPORT-MATRIX.md` names no browser feature, and its browser choice (Part 2, Q1) is open; its recommended option B is not yet decided. Marcos decides which browsers count, or whether each feature is OK. Until then, the Changes above stay unapproved.
- `markup/settings.json:59` still lists `SliderPager` (with its `compact` setting), while `core/slider-pager.js:2` says SliderPager was removed by task 164. Marcos decides whether that entry goes. Not changed here.
- The Carousel's engine (Swiper, `core/slider.js:120-125`) could in principle be replaced by native scrolling (CSS scroll snapping). That is a question about the Carousel, not the pager, and its MDN page was not checked here. Marcos decides whether a Carousel audit is wanted.
