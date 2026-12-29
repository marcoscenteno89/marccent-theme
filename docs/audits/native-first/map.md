MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe
# Native-HTML audit: Map
Task: 183. Head: d4fea5d187c9dd4f002f0d10920763cffef002b4. Date: 2026-12-29.
Also named in the rows (not fetched this run): IntersectionObserver, MutationObserver, `<script>` element, the URL API. No MDN page for them was checked here; their rows say so.

## Searched
Step 2, the required grep (`grep -rn "Map" core components styles markup | head -80`, run on master at d4fea5d1; 54 lines, so `head` cut nothing):
```
core/components.js:387: * Map: the Google map (core/maps.js) when the box comes near the screen, so the page doesn't pay for it up front;
core/components.js:388: * Google's embed without a key. data-key (or the page's window.marccentMapsKey), data-latitude, data-longitude, data-zoom;
core/components.js:393:defineLazy('map', () => import('./maps').then(({ drawMap, restyleMap }) => (box) => {
core/components.js:400:      map = await drawMap(box, {
core/components.js:406:    const recolor = new MutationObserver(() => requestAnimationFrame(() => map && restyleMap(map)));
core/step-bar.js:27:const bars = new WeakMap();
core/settings-fields.js:37:  return Object.entries(entry.settings).flatMap(([ key, s ]) => {
core/toasts.js:62:  #nodes = new Map();  // id → its element, so a new toast doesn't redraw (and re-animate) the others
core/orbit.js:38:const orbits = new WeakMap();
core/enhance.js:19:const setups = new Map();    // kind → setup(el)
core/enhance.js:20:const lazies = new Map();    // kind → load() → Promise of setup(el), for a kind defined with defineLazy
core/enhance.js:21:const loads = new Map();     // kind → the Promise of its load, once started (a failed one stays: no second import)
core/enhance.js:22:const waiting = new Map();   // kind → Set of elements that have the kind but wait for its load
core/enhance.js:23:const done = new WeakMap();  // element → Map(kind → undo)
core/enhance.js:57:  const ran = done.get(el) ?? new Map();
core/enhance.js:99:    const ran = done.get(el) ?? new Map();
core/maps.js:4: * Google Maps in the theme's colors, used by the markup engine's map (core/components.js): the Maps script loads once a page, the map's colors are read from the CSS where it sits (its
core/maps.js:9:// The Maps script, once a page, however many maps there are. Google takes one key a page: the first one wins.
core/maps.js:11:const loadMaps = (key) => {
core/maps.js:13:    window.__marccentMapsReady = () => resolve(window.google.maps);
core/maps.js:15:      src: `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&loading=async&callback=__marccentMapsReady`,
core/maps.js:25: * loadMapsLibrary: one Maps library ('maps', 'marker', 'geocoding'…), through the page's one script.
core/maps.js:26: * @param {string} name @param {string} [key=window.marccentMapsKey] - The Google Maps API key.
core/maps.js:29:const loadMapsLibrary = async (name, key = window.marccentMapsKey) => (await loadMaps(key)).importLibrary(name);
core/maps.js:70:// A link out of the map, only when it's an https Google Maps address (a javascript: or other URL would run on the page).
core/maps.js:82: * embedMap: Google's plain embed in el, in place of the map (no key, or Google refused it). Nothing without a
core/maps.js:83: * Google Maps embed URL.
core/maps.js:86:const embedMap = (el, url, title = '') => {
core/maps.js:109:const extras = new WeakMap(); // map → { el, g, pins, clusterer }: what restyleMap recolors
core/maps.js:112: * drawMap: a map in el, in the theme's colors, with pins (a click on one opens its link, a Google Maps address). Many
core/maps.js:116: * window.marccentMapsKey (a host sets it once, so the key stays out of the content); without either, the embed.
core/maps.js:122: * @returns {Promise<google.maps.Map | undefined>}
core/maps.js:124:const drawMap = async (el, { key = window.marccentMapsKey, center, zoom = 10, rows = [], cluster = true, fit = true, embed, title }) => {
core/maps.js:125:  if (!key) return embedMap(el, embed, title);
core/maps.js:126:  window.gm_authFailure = () => embedMap(el, embed, title);
core/maps.js:129:    g = await loadMaps(key);
core/maps.js:132:    return embedMap(el, embed, title);
core/maps.js:135:  const map = new g.Map(el, {
core/maps.js:151:    pins.forEach((pin) => pin.setMap(map));
core/maps.js:164: * restyleMap: the map's colors again from the theme where it sits (after a theme change), its pins and clusters too.
core/maps.js:165: * @param {google.maps.Map} map
core/maps.js:167:const restyleMap = (map) => {
core/maps.js:175:export { loadMapsLibrary, mapStyles, mapsUrl, embedMap, drawMap, restyleMap };
components/canvas/canvas-background.js:99:  const live = new Map(); // host element → CanvasBackground
components/canvas/canvas.js:129:    this.blobs = this.groups.flatMap((group) => group.members);
components/canvas/util.js:99:// Returns { cells: Map<key, bodyIndex[]>, coords: [cx, cy][] } with coords[i] for bodies[i].
components/canvas/util.js:102:  const cells = new Map();
styles/components/map.css:2:/* MAP (Map in components/widgets/map.js, or <div data-component="map" class="map col-center round overflow-hidden">
styles/base/base.css:79:   so any class wins; not inside Google Maps, whose tiles break when their width is capped. */
styles/themes/designs.gen.mjs:44:      const scoped = args.flatMap(a => (a === ':root' ? [ ':scope' ] : MODE.test(a) ? [ `:scope${a}`, a ] : [ a ]));
styles/themes/designs.gen.mjs:115:const keyframes = new Map();
styles/themes/designs.gen.mjs:136:  tree.walkRules((rule) => { rule.selectors = rule.selectors.flatMap(scopeSelector); });
markup/settings.json:42:  "Map": {"kind": "component", "admin": ["keys", "rows"], "settings": {"apiKey": {"type": "text", "about": "The Google Maps API key (one a page: the first map's wins); the page's", "sanitize": "text"}, "center": {"type": "text", "sanitize": "text"}, "zoom": {"type": "number", "about": "*", "default": 10, "sanitize": "number"}, "cluster": {"type": "boolean", "about": "Pins close together at the zoom shown merge into one numbered disc in the", "default": true, "sanitize": "boolean"}, "fit": {"type": "boolean", "about": "With rows (places), the map starts fitting them all (else at center and zoom)", "default": true, "sanitize": "boolean"}, "embed": {"type": "text", "about": "A Google Maps embed URL, shown when there's no key or Google refuses it", "sanitize": "text"}, "title": {"type": "text", "about": "The embed's title", "sanitize": "text"}, "recenter": {"type": "number", "about": "Change it to put the map back on center and zoom (a Reset button), after the", "sanitize": "number"}, "overlay": {"type": "text", "about": "A tile layer over the map: a URL with {z}, {x} and {y} (a weather layer)", "sanitize": "text"}}, "version": 2},
markup/outputs.json:24:      "about": "Keys for outside services (Google Maps, Turnstile).",
```

Every hit that is not the Map component is listed for completeness and gets no row: `new Map()` collections (core/toasts.js:62, core/enhance.js:19–23, 50, 91, components/canvas/canvas-background.js:99, components/canvas/util.js:99–102, core/orbit.js:38, core/step-bar.js:27), `flatMap` (core/settings-fields.js:37, components/canvas/canvas.js:129, styles/themes/designs.gen.mjs:44, 136), the `Map` type in styles/themes/designs.gen.mjs:115, and the non-Map `Google Maps` mentions (markup/outputs.json:24, styles/base/base.css:79, a comment).

Paths named in the task that do not match master:
- `components/widgets/map.js` (named in the comment at styles/components/map.css:2): does not exist. `components/widgets/` is not on master. The Map code is in `core/components.js` (the markup engine) and `core/maps.js`.
- `components/` exists on master, but only the canvas folder is there; the Map code is not in it.
- `core/maps.js`, `markup/settings.json`, `styles/components/map.css`, `docs/SUPPORT-MATRIX.md`: exist (read, not changed).

JS grep (step 2 of the task's list, `addEventListener|setTimeout|setInterval|function |=>`) on the Map's JS: `core/maps.js`, `core/in-view.js` (the helper `defineLazy('map')` uses), and the Map block of `core/components.js` (lines 393–412; lines 380, 382, 384 and 416 are other components and are not listed in the table):
```
  core/in-view.js:5: * @param {Element} el @param {(inView: boolean) => void} onChange @param {string} [margin='100px']
  core/in-view.js:6: * @returns {() => void}
  core/in-view.js:8:const watchInView = (el, onChange, margin = '100px') => {
  core/in-view.js:9:  const observer = new IntersectionObserver(([ entry ]) => onChange(entry.isIntersecting), { rootMargin: margin });
  core/in-view.js:11:  return () => observer.disconnect();
  core/maps.js:11:const loadMaps = (key) => {
  core/maps.js:12:  script ??= new Promise((resolve, reject) => {
  core/maps.js:13:    window.__marccentMapsReady = () => resolve(window.google.maps);
  core/maps.js:29:const loadMapsLibrary = async (name, key = window.marccentMapsKey) => (await loadMaps(key)).importLibrary(name);
  core/maps.js:33:const readColor = (el, css) => {
  core/maps.js:48:const mapStyles = (el) => {
  core/maps.js:49:  const color = (css) => readColor(el, css);
  core/maps.js:50:  const subtle = (pct) => color(`color-mix(in srgb, var(--body-color) ${pct}%, var(--surface))`);
  core/maps.js:64:const pinIcon = (el, g) => ({
  core/maps.js:72:const mapsUrl = (url) => {
  core/maps.js:86:const embedMap = (el, url, title = '') => {
  core/maps.js:96:const clusterRenderer = (el, g) => ({
  core/maps.js:97:  render: ({ count, position }) => new g.Marker({
  core/maps.js:124:const drawMap = async (el, { key = window.marccentMapsKey, center, zoom = 10, rows = [], cluster = true, fit = true, embed, title }) => {
  core/maps.js:126:  window.gm_authFailure = () => embedMap(el, embed, title);
  core/maps.js:139:  const places = rows.filter((p) => Number.isFinite(Number(p?.latitude)) && Number.isFinite(Number(p?.longitude)));
  core/maps.js:140:  const pins = places.map((p) => {
  core/maps.js:143:    if (link) pin.addListener('click', () => window.open(link, '_blank', 'noopener'));
  core/maps.js:151:    pins.forEach((pin) => pin.setMap(map));
  core/maps.js:155:    pins.forEach((pin) => bounds.extend(pin.getPosition()));
  core/maps.js:157:    if (pins.length === 1) g.event.addListenerOnce(map, 'idle', () => map.setZoom(zoom));
  core/maps.js:167:const restyleMap = (map) => {
  core/maps.js:171:  x.pins.forEach((pin) => pin.setIcon(pinIcon(x.el, x.g)));
core/components.js-380: defineLazy('date-time', () => import('./date-time').then(({ setupDateTime }) => setupDateTime));
core/components.js-382: defineLazy('price', () => import('./price').then(({ setupPrice }) => setupPrice));
core/components.js-384: defineLazy('tag-input', () => import('./tag-input').then(({ tagInput }) => tagInput));
core/components.js-393: defineLazy('map', () => import('./maps').then(({ drawMap, restyleMap }) => (box) => {
core/components.js-396:     let stopWatching = watchInView(box, async (near) => {
core/components.js-406:     const recolor = new MutationObserver(() => requestAnimationFrame(() => map && restyleMap(map)));
core/components.js-411:     return all([ () => stopWatching?.(), () => recolor.disconnect() ]);
core/components.js-416: if (typeof window !== 'undefined') watchScrolled((on) => document.documentElement.toggleAttribute('data-scrolled', on));
```
(`core/components.js:396` is the `watchInView` call; `core/in-view.js:9` is its `IntersectionObserver`. `core/components.js:406` is the `MutationObserver`.)

The helper `parseList` (components.js:402) is `lib/helpers.js:22`, not Map code, but its only Map use is `rows`; it gets a row.

Also in the Map's files, not JS: `styles/components/map.css` (the box's `min-height`, the iframe's focus ring at line 9). These are CSS, so they get no row, except where a row names the CSS.

## Table
Line numbers are master at d4fea5d1. `Support in SUPPORT-MATRIX`: `docs/SUPPORT-MATRIX.md` lists browsers, Node, PHP, WordPress and test tools only. It lists no HTML, DOM or Web API feature, so every `yes` or `partly` row is `support: unclear`. That file is a proposal (2026-12-11) and is not changed here.

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| components.js:393 `defineLazy('map', () => import('./maps')…)` | Loads core/maps.js only when a map is on the page | no | none | — | The lazy `import()` is JS. The native `loading="lazy"` attribute applies to `<iframe>` and `<img>`; the box here is a `<div>` that Google draws into, so it cannot use it. (The MDN iframe page does not say which elements take `loading`; the rule for `<div>` comes from the HTML standard, not from the page checked.) |
| components.js:396–405 `watchInView(box, async (near) => …, '400px')` → in-view.js:9 `new IntersectionObserver(…, { rootMargin })` | Tells the map when its box is within 400px of the screen | partly | `IntersectionObserver` with `rootMargin` | support: unclear | The observer reports `isIntersecting` only. JS decides to start Google's map and to stop watching. (No MDN page checked for IntersectionObserver in this run.) |
| components.js:397–399 `if (!near \|\| map) return; stopWatching(); stopWatching = null;` | Draws once: a second call is ignored, then the observer is stopped | no | none | — | The once-only state (`map`, `stopWatching`) is JS. |
| components.js:400–405 `drawMap(box, {…})` | Reads the box's data attributes into options: `data-key`, `data-latitude`, `data-longitude`, `data-zoom` (`Number()`), `data-cluster` and `data-fit` (`!== 'false'`), `data-embed`, `data-title` | no | none | — | HTML carries the values as strings. Turning them into typed options (`Number`, booleans, the lat/lng object) is JS. |
| components.js:402 `rows: parseList(d.rows)` → lib/helpers.js:22 `JSON.parse` | Parses `data-rows` (a JSON list of places) into an array; `[]` when it is not a list | no | none | — | No HTML attribute carries a list of objects. The parse is JS. |
| components.js:406–408 `new MutationObserver(…)` observing `<html>` with `attributeFilter: [ 'style', 'class', 'data-theme', 'data-design' ]` | Watches the page for theme changes | partly | `MutationObserver` with `attributeFilter` | support: unclear | The watching and the filter are native. The recolor after a change is JS (next row). (No MDN page checked for MutationObserver in this run.) |
| components.js:406 `requestAnimationFrame(() => map && restyleMap(map))` | Runs the restyle on the next frame after a change | no | none | — | Deferring work to the next frame is JS timing. Google's map colors cannot be changed by CSS. |
| components.js:409–410 `box.parentElement?.closest('[data-theme], [data-design]')` and `recolor.observe(scope)` | Finds the section whose theme applies to the box and watches it too | no | none | — | The DOM query is JS. CSS cannot hand a script the section to watch. |
| components.js:411 `all([ () => stopWatching?.(), () => recolor.disconnect() ])` | Cleanup: stops the in-view observer and the recolor observer | no | none | — | Teardown of JS observers is JS. |
| maps.js:11–22 `loadMaps(key)`: `script ??= new Promise(…)` with `document.createElement('script')`, `src` (key and `callback=` in the URL), `async: true`, `document.head.append(s)` | Adds Google's Maps `<script>` to the page, once | partly | `<script async src>` element | support: unclear | The `<script>` element and `async` are native. The key and `callback=` are built into the URL by JS, and the key comes from `window.marccentMapsKey` (not the markup). The once-per-page memo is JS. |
| maps.js:13 `window.__marccentMapsReady = () => resolve(window.google.maps)` | The function Google's loader calls when its script is ready | no | none | — | Google's loader calls a function on `window` (the `callback` name). Only JS can provide it. |
| maps.js:17 `onerror: reject` | A failed script load rejects the promise | partly | `error` event on the `<script>` element | support: unclear | The event is native. Turning it into the embed fallback is JS (drawMap's `catch`, below). |
| maps.js:29 `loadMapsLibrary(name, key)` → `importLibrary(name)` | Loads one Google library | no | none | — | Google's JS API. |
| maps.js:33–40 `readColor(el, css)`: appends a probe `<span>`, reads `getComputedStyle(probe).color`, converts with `toHex`, removes the probe | Turns a CSS color (`var(--surface)`, `color-mix()`) into hex where the map sits | no | none | — | CSS computes the color, but Google's style and icon options take hex strings in JS, so the value has to come back to JS. The probe is a DOM write, so it is JS too. |
| maps.js:48–61 `mapStyles(el)` (uses readColor at lines 49–59) | Builds Google's style rules from the theme's colors, with `color-mix()` shades | no | none | — | Google's map styling takes a JS array of objects. No CSS property styles Google's tiles. |
| maps.js:64–68 `pinIcon(el, g)` | Builds the pin's SVG path, colors, scale and anchor | no | none | — | Google draws markers on its own canvas, not in the page's DOM, so an HTML or CSS pin cannot exist. |
| maps.js:72–79 `mapsUrl(url)`: `new URL(url, location.href)`, `protocol === 'https:'`, host list | Lets only an https Google Maps address through (for pin links and the embed) | partly | `URL` API (`new URL`, `.protocol`, `.hostname`) | support: unclear | The URL API parses. The host list (`MAPS_HOSTS`) is our rule. No HTML feature checks a host list. |
| maps.js:86–88 `embedMap(el, url, title)`: `document.createElement('iframe')`, with `src`, `title` and `loading` set in JS | Creates Google's plain embed frame | partly | `<iframe src title loading="lazy">` written in the markup | support: unclear | The frame and its attributes are native. JS is still needed to show the embed when Google refuses the key (see Changes). The MDN iframe page checked says `loading` takes `eager` (default) or `lazy`, and that `src` is the page to embed; `title` is a global attribute that screen readers use to label the frame. |
| maps.js:89 `Object.assign(…, { src, title, loading: 'lazy' })` | Sets the frame's `src`, `title`, and `loading="lazy"` | yes | `<iframe src title loading="lazy">` | support: unclear | All three are native attributes; the markup can carry them. JS only sets them (see Changes). |
| maps.js:90 `frame.style.cssText = 'border:0;width:100%;height:100%;min-height:inherit'` | Sizes the iframe with an inline style | yes | CSS rule for `.map > iframe` in `styles/components/map.css` | support: unclear | Native CSS, written as an inline style from JS. The workspace rules for Marccent projects (the "No custom assets" section of /home/marcos/app/CLAUDE.md) forbid inline styles. See Changes. |
| maps.js:91 `el.replaceChildren(frame)` | Replaces the box's no-script link with the embed | no | none | — | The swap happens after the page loads, when Google refuses the key. Only JS can replace the content at that time. |
| maps.js:124–126 `window.gm_authFailure = () => embedMap(el, embed, title)` | Switches to the embed when Google refuses the key | no | none | — | Google's global callback for a refused key. |
| maps.js:127–133 `try { g = await loadMaps(key); await g.importLibrary('maps') } catch { return embedMap(…) }` | Falls back to the embed when the script or the library fails | no | none | — | The fallback decision is JS. The native `error` event is in the `onerror` row above. |
| maps.js:134 `el.replaceChildren()` | Clears the no-script link before Google draws | no | none | — | Google fills the box; the clear is needed for it. |
| maps.js:96–107 `clusterRenderer(el, g)`: `render({ count, position })` returns a `g.Marker` disc (size from `Math.log10(count)`, colors from readColor, count as the label) | Draws a cluster's numbered disc | no | none | — | A Google marker icon, drawn on Google's canvas. Its size and label are JS values. |
| maps.js:135–138 `new g.Map(el, { center, zoom, styles, mapTypeControl, streetViewControl, fullscreenControl, clickableIcons })` | Draws the Google map with its controls off | no | none | — | Google's JS API. No HTML element draws a Google map. |
| maps.js:139 `rows.filter(… Number.isFinite(Number(p?.latitude)) …)` | Skips places without a numeric latitude and longitude | no | none | — | Data validation is JS. |
| maps.js:140–145 `new g.Marker({…})` and maps.js:143 `pin.addListener('click', () => window.open(link, '_blank', 'noopener'))` | One pin per place; a click opens the place's link in a new tab | no | none (a link element with `target="_blank" rel="noopener"` would open the link, but a pin is not an element) | — | Pins are Google markers on Google's canvas, so they cannot be `<a>` elements. The click handler is JS. See Open for Marcos. |
| maps.js:146–150 `await import('@googlemaps/markerclusterer')` and `new MarkerClusterer({…})` | Groups close pins into one numbered disc when there are two or more and `cluster` is on | no | none | — | Clustering is a library over Google's markers. |
| maps.js:151 `pins.forEach((pin) => pin.setMap(map))` | Puts the pins on the map when clustering is off or there is one pin | no | none | — | Google's JS API. |
| maps.js:153–157 `bounds.extend`, `map.fitBounds(bounds, 48)`, `g.event.addListenerOnce(map, 'idle', () => map.setZoom(zoom))` | Fits the map to the pins; a single pin gets the set zoom | no | none | — | Google's JS API. CSS and HTML cannot fit a map's view. |
| maps.js:159 `extras.set(map, { el, g, pins, clusterer })` (a WeakMap) | Keeps what the restyle needs | no | none | — | Internal state in JS. No HTML element holds it. |
| maps.js:167–172 `restyleMap(map)`: `setOptions({ styles })`, `pin.setIcon(…)`, `clusterer.render()` | Recolors the map, its pins and clusters after a theme change | no | none | — | Google's JS API. |

## Changes
- `core/maps.js:86–91` (`embedMap`): now JS creates the embed `<iframe>`, sets `src`, `title` and `loading: 'lazy'` in JS, and sets its size with an inline style (line 90) → replace with an `<iframe src title loading="lazy">` written by the markup (for the no-key case), with its size in a rule in `styles/components/map.css` (e.g. `.map > iframe { border: 0; width: 100%; height: 100%; min-height: inherit; }`, beside the existing `.map > iframe:focus-visible` rule at line 9). JS keeps only the swap when Google refuses the key (`gm_authFailure`, drawMap's `catch`). This changes the markup engine's output and the inline style goes, so it is a decision for Marcos, not a fix.
- `core/maps.js:90`: the inline `cssText` is an inline style written from JS → the CSS rule above, and the line is deleted. (Same change as the row above, listed on its own because it is a separate line that can be done alone.)
- `core/components.js:406–408` (MutationObserver): already native (`attributeFilter`). No change proposed. The recolor stays JS.

## JS still needed
- `core/components.js:393–405`: the lazy load, the once-only start when the box is near, and the data attributes read into options. Native `loading="lazy"` does not apply to a `<div>`.
- `core/components.js:402` and `lib/helpers.js:22`: `data-rows` is parsed from JSON. No HTML attribute holds a list of places.
- `core/components.js:406–411`: the MutationObserver restyle, its `requestAnimationFrame` timing, the section lookup and the teardown. Google's map cannot be restyled by CSS.
- `core/maps.js:9–22`, `13`, `124–134`: Google's script (with the key and the `callback`), its once-per-page memo, the `window` callback, the refused-key fallback and the `replaceChildren` swap. Only JS can run these.
- `core/maps.js:33–68`: `readColor`, `mapStyles`, `pinIcon`. Google's style and icon options are JS objects that take hex colors.
- `core/maps.js:96–172` (the Google map itself): `new g.Map`, pins, clustering, fitBounds, restyle. Google's JS API; no HTML element draws a Google map.
- `core/maps.js:72–79`: the `https` and host-list check for pin links and the embed. The URL API parses; the list is our rule.

## Open for Marcos
- `support: unclear`, one row each. `docs/SUPPORT-MATRIX.md` lists no HTML or DOM features, so none of these can be marked supported yet: (1) `<iframe>` with `src`, `title` and `loading="lazy"` (maps.js:86–89); (2) `<script async src>` and its `error` event (maps.js:11–17); (3) `IntersectionObserver` with `rootMargin` (in-view.js:9); (4) `MutationObserver` with `attributeFilter` (components.js:406); (5) the `URL` API (maps.js:72–79); (6) a CSS rule for the iframe's size (maps.js:90). Question: are these in the browser list Marccent promises, or should SUPPORT-MATRIX get a per-feature list? Recommendation: add them as one row each. Rule 13.3 needs this answer before any change in Changes is made.
- Pins (maps.js:140–145): should a plain list of `<a href target="_blank" rel="noopener">` links to the places sit next to the map, in addition to the pins? That is a new feature, not a native replacement of the pin click, so it is not in Changes. Recommendation: no change now.
