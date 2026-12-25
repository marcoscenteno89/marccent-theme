MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe
# Native-HTML audit: Map
Task: 183. Also checked on MDN (fetched 2026-12-24): https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver and https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver. Head: a909b19519234a570c7af599808f7499b0413baa. Date: 2026-12-24.

## Searched
Step 2 (the exact grep from the task, `grep -rn "Map" core components styles markup | head -80`). `components/` does not exist on master, so its part returned an error; `components/widgets/map.js` (named in `styles/components/map.css:2`) does not exist either. Both were written here as not found and the search continued.

```
ugrep: warning: components: No such file or directory
core/canvas-background.js:99:  const live = new Map(); // host element → CanvasBackground
core/components.js:382: * Map: the Google map (core/maps.js) when the box comes near the screen, so the page doesn't pay for it up front;
core/components.js:383: * Google's embed without a key. data-key (or the page's window.marccentMapsKey), data-latitude, data-longitude, data-zoom;
core/components.js:397:defineLazy('map', () => import('./maps').then(({ drawMap, restyleMap }) => (box) => {
core/components.js:404:      map = await drawMap(box, {
core/components.js:410:    const recolor = new MutationObserver(() => requestAnimationFrame(() => map && restyleMap(map)));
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
core/settings-fields.js:37:  return Object.entries(entry.settings).flatMap(([ key, s ]) => {
core/canvas.js:129:    this.blobs = this.groups.flatMap((group) => group.members);
styles/components/map.css:2:/* MAP (Map in components/widgets/map.js, or <div data-component="map" class="map col-center round overflow-hidden">
styles/base/base.css:79:   so any class wins; not inside Google Maps, whose tiles break when their width is capped. */
core/toasts.js:84:  #nodes = new Map();  // id → its element, so a new toast doesn't redraw (and re-animate) the others
core/enhance.js:19:const setups = new Map();    // kind → setup(el)
core/enhance.js:20:const lazies = new Map();    // kind → load() → Promise of setup(el), for a kind defined with defineLazy
core/enhance.js:21:const loads = new Map();     // kind → the Promise of its load, once started (a failed one stays: no second import)
core/enhance.js:22:const waiting = new Map();   // kind → Set of elements that have the kind but wait for its load
core/enhance.js:23:const done = new WeakMap();  // element → Map(kind → undo)
core/enhance.js:50:  const ran = done.get(el) ?? new Map();
core/enhance.js:91:    const ran = done.get(el) ?? new Map();
core/orbit.js:37:const orbits = new WeakMap();
styles/themes/designs.gen.mjs:44:      const scoped = args.flatMap(a => (a === ':root' ? [ ':scope' ] : MODE.test(a) ? [ `:scope${a}`, a ] : [ a ]));
styles/themes/designs.gen.mjs:115:const keyframes = new Map();
styles/themes/designs.gen.mjs:136:  tree.walkRules((rule) => { rule.selectors = rule.selectors.flatMap(scopeSelector); });
markup/outputs.json:24:      "about": "Keys for outside services (Google Maps, Turnstile).",
markup/settings.json:42:  "Map": {"kind": "component", "admin": ["keys", "rows"], "settings": { … "apiKey", "center", "zoom", "cluster", "fit", "embed", "title", "recenter", "overlay" … }, "version": 2},
```

Hits that are not the Map component (`new Map()` collections, `flatMap`) are listed for completeness and get no row.

JS grep (`grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>"`) on `core/maps.js`, on the Map block of `core/components.js` (the same grep run on `sed -n 382,416p`, with the line numbers shifted by +381), and on the helper it uses, `core/in-view.js`:
```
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

core/components.js:389 (rows)  const rows = (json) => {
core/components.js:397 (defineLazy)  defineLazy('map', () => import('./maps').then(({ drawMap, restyleMap }) => (box) => {
core/components.js:400 (watchInView)  let stopWatching = watchInView(box, async (near) => {
core/components.js:410 (MutationObserver)  const recolor = new MutationObserver(() => requestAnimationFrame(() => map && restyleMap(map)));
core/components.js:415 (teardown)  return all([ () => stopWatching?.(), () => recolor.disconnect() ]);

core/in-view.js:8   const watchInView = (el, onChange, margin = '100px') => {
core/in-view.js:9   const observer = new IntersectionObserver(([ entry ]) => onChange(entry.isIntersecting), { rootMargin: margin });
```
(Every match in maps.js has a row below, except the lines that only declare a helper with the same row: 29, 49, 50, 97 are covered by the rows for `loadMapsLibrary`, `mapStyles` and the cluster renderer.)
Also in the Map's files, not JS: `styles/components/map.css` (the box, its min-height, `.map > iframe:focus-visible`) and `styles/base/base.css:79` (a width rule that does not apply inside Google Maps). These are CSS, not JS, so they get no row.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| components.js:397 `defineLazy('map', …)` | Loads core/maps.js only when a map is on the page | no | none | — | `loading="lazy"` only applies to `<img>` and `<iframe>`, not to a `<div>` that Google draws into. The import is JS. |
| components.js:400 `watchInView(box, …, '400px')` → in-view.js:9 `new IntersectionObserver` | Tells the map when its box is within 400px of the screen | partly | `IntersectionObserver` with `rootMargin` | support: unclear | The observer reports only. JS decides to start Google and to stop watching. |
| components.js:401–403 `if (!near \|\| map) return; stopWatching()` | Draws once: a second call is ignored, then the observer is stopped | no | none | — | The once-only state is JS. |
| components.js:404–408 `drawMap(box, {…})` | Reads `data-key`, `data-latitude`, `data-longitude`, `data-zoom`, `data-cluster`, `data-fit`, `data-embed`, `data-title` into options (`Number()`, `!== 'false'`) | no | none | — | HTML cannot turn `data-*` strings into typed options; the `dataset` reads and conversions are JS. |
| components.js:389–396 `rows(json)` | `JSON.parse` of `data-rows`, returns `[]` if it is not a list | no | none | — | No HTML attribute carries a list of objects. The parse is JS. |
| components.js:410 `new MutationObserver(…)` | Watches `<html>` and the box's section for changes to `style`, `class`, `data-theme`, `data-design` | partly | `MutationObserver` with `attributeFilter` (native observe) | support: unclear | The watching is native. The restyle that follows is JS (row below). |
| components.js:410–411 `requestAnimationFrame(() => map && restyleMap(map))` | Runs the restyle on the next frame after a theme change | no | none | — | Deferring work to the next frame is a timing need (rule 13.2). Google's map cannot be restyled by CSS. |
| components.js:412–414 `box.parentElement?.closest('[data-theme], [data-design]')` | Finds the section whose theme applies to the box | no | none | — | The DOM query is JS. CSS cannot tell a script which section to watch. |
| components.js:415 `all([ () => stopWatching?.(), () => recolor.disconnect() ])` | Cleanup: stops the observer and the recolor observer | no | none | — | Teardown of JS observers is JS. |
| maps.js:11–22 `loadMaps(key)` (`script ??= new Promise`) | Adds one Google Maps `<script async>` to the page, once | partly | `<script async src>` element | support: unclear | The key and `callback=` are built into the URL by JS. The key comes from `window.marccentMapsKey`, not the markup. The once-per-page memo is JS. |
| maps.js:13 `window.__marccentMapsReady = () => resolve(window.google.maps)` | The callback Google calls when its script is ready | no | none | — | Google's loader calls a function on `window`. Only JS can provide it. |
| maps.js:17 `onerror: reject` | A script that fails to load rejects the promise | partly | `error` event on the `<script>` element | support: unclear | The event is native. Turning it into the embed fallback is JS (drawMap's `catch`, row below). |
| maps.js:29 `loadMapsLibrary(name, key)` → `importLibrary(name)` | Loads one Google library | no | none | — | Google's JS API. |
| maps.js:33–40 `readColor(el, css)` | Appends a probe `<span>`, reads `getComputedStyle(...).color`, converts to hex, removes the probe | no | none | — | CSS computes colors, but Google's style and icon options take JS hex values. A CSS value cannot be passed to Google. The probe is a DOM write, so it is JS too. |
| maps.js:48–61 `mapStyles(el)` | Builds Google's style rules from the theme's colors, including `color-mix()` shades | no | none | — | Google's Maps styling takes a JS array of objects. No CSS property styles Google's tiles. |
| maps.js:64–68 `pinIcon(el, g)` | Builds the pin icon (an SVG path, colors, anchor) | no | none | — | Google draws markers on its own canvas, not in the page's DOM, so a CSS or HTML pin cannot exist. |
| maps.js:72–79 `mapsUrl(url)` (`new URL`, `protocol === 'https:'`, host list) | Lets only an `https` Google Maps address through (for pin links and the embed) | partly | `URL` API (`new URL`, `.protocol`, `.hostname`) | support: unclear | The URL API parses. The host list is our rule. No HTML feature checks a host list. |
| maps.js:86–88 `embedMap` → `document.createElement('iframe')`, `src`, `title`, `loading` set in JS | Creates Google's plain embed frame | partly | `<iframe src title loading="lazy">` written in the markup | support: unclear | The frame and its attributes are native. JS is still needed to put the embed in place when Google refuses the key (rows below). See Changes. |
| maps.js:89 `{ src, title, loading: 'lazy' }` | Sets the iframe's `title` and `loading="lazy"` | yes | `<iframe title>` and `loading="lazy"` | support: unclear | Both are native attributes. JS only sets them. See Changes. |
| maps.js:90 `frame.style.cssText = 'border:0;width:100%;height:100%;min-height:inherit'` | Sizes the iframe with an inline style | yes | a CSS rule in `styles/components/map.css` (`.map > iframe { … }`) | support: unclear | Native CSS, but it is written as an inline style from JS. See Changes. |
| maps.js:91 `el.replaceChildren(frame)` | Replaces the box's content (the no-script link) with the embed | no | none | — | The swap happens after the page loads, when Google refuses the key. Only JS can replace content at that time. |
| maps.js:124–126 `window.gm_authFailure = () => embedMap(…)` | Switches to the embed when Google refuses the key | no | none | — | Google's global callback for a refused key. |
| maps.js:127–133 `try { g = await loadMaps(key); await g.importLibrary('maps') } catch { return embedMap(…) }` | Falls back to the embed when the script or library fails | no | none | — | The fallback decision is JS. The native `error` event is in the row above. |
| maps.js:134 `el.replaceChildren()` | Clears the no-script link before Google draws | no | none | — | Google fills the box; the clear is needed for it. |
| maps.js:96–107 `clusterRenderer(el, g)`: `render({ count, position })` builds a `g.Marker` disc (size grows with the count, colors read by `readColor`, count as its label) | Draws a cluster's numbered disc | no | none | — | A Google marker icon, drawn on Google's canvas. Its size and label are JS values. |
| maps.js:135–138 `new g.Map(el, { center, zoom, styles, mapTypeControl, streetViewControl, fullscreenControl, clickableIcons })` | Draws the Google map with its controls off | no | none | — | Google's JS API. No HTML element draws a Google map. |
| maps.js:139 `rows.filter(… Number.isFinite(Number(p?.latitude)) …)` | Skips rows without a numeric latitude and longitude | no | none | — | Data validation is JS. |
| maps.js:140–145 `new g.Marker({…})` and `pin.addListener('click', () => window.open(link, '_blank', 'noopener'))` | One pin per place; a click opens the place's link in a new tab | no | none (`<a href target="_blank" rel="noopener">` would open the link, but a pin is not an element) | — | Pins are Google markers, drawn on Google's canvas, so they cannot be `<a>` elements. The click handler is JS. See Open for Marcos. |
| maps.js:146–150 `import('@googlemaps/markerclusterer')` and `new MarkerClusterer({…})` | Groups close pins into one numbered disc when there are two or more | no | none | — | Clustering is a library on Google's markers. |
| maps.js:151 `pins.forEach((pin) => pin.setMap(map))` | Puts the pins on the map when clustering is off or there is one pin | no | none | — | Google's JS API. |
| maps.js:153–158 `bounds.extend`, `map.fitBounds(bounds, 48)`, `addListenerOnce('idle', () => map.setZoom(zoom))` | Fits the map to the pins; a single pin gets the set zoom | no | none | — | Google's JS API. CSS and HTML cannot fit a map view. |
| maps.js:159 `extras.set(map, { el, g, pins, clusterer })` (WeakMap) | Keeps what the restyle needs | no | none | — | Internal state in JS. No HTML element holds it. |
| maps.js:167–172 `restyleMap(map)`: `setOptions({ styles })`, `pin.setIcon(…)`, `clusterer.render()` | Recolors the map, its pins and clusters after a theme change | no | none | — | Google's JS API. |

## Changes
- `core/maps.js:90`: now sets the iframe's size with an inline style string (`frame.style.cssText = 'border:0;width:100%;height:100%;min-height:inherit'`) → replace with a rule in `styles/components/map.css`, e.g. `.map > iframe { border: 0; width: 100%; height: 100%; min-height: inherit; }`, and delete the line in JS. The rule sits beside `.map > iframe:focus-visible`, which already exists there.
- `core/maps.js:86–89` (`embedMap`): now JS creates the embed `<iframe>` with `src`, `title` and `loading: 'lazy'` → replace, for the case with no key, with an `<iframe src title loading="lazy">` written by the markup engine inside the box. JS keeps only the swap when Google refuses the key (`gm_authFailure`, `drawMap`'s `catch`). This changes the markup engine's output, so it is a decision for Marcos, not a fix.

## JS still needed
- `core/components.js:397–408`: lazy load and the start of the map when the box is near. Native `loading="lazy"` does not apply to a `<div>`.
- `core/components.js:389–396`: `data-rows` is parsed from JSON. No HTML attribute holds a list of places.
- `core/components.js:410–415`: the MutationObserver restyle, its `requestAnimationFrame` timing, the section lookup and the teardown. Google's map cannot be restyled by CSS.
- `core/maps.js:9–22`, `13`, `124–134`: the Google script (with the key and the `callback`), its once-per-page memo, the `window` callback, the refused-key fallback and the `replaceChildren` swap. Only JS can run these.
- `core/maps.js:33–68`: `readColor`, `mapStyles`, `pinIcon`. Google's styling and icon options are JS objects that take hex colors.
- `core/maps.js:124–175` (the Google map itself): `new g.Map`, pins, clustering, fitBounds, restyle. Google's JS API; no HTML element draws a Google map.
- `core/maps.js:72–79`: the `https` and host-list check for links and the embed. The URL API parses, but the list is our rule.

## Open for Marcos
- support: unclear, one row each. `SUPPORT-MATRIX.md` lists browsers and test tools, not HTML or DOM features, so none of these can be marked supported yet: (1) `<iframe>` with `title` and `loading="lazy"` (components.js/maps.js rows 86–89); (2) `<script async src>` and its `error` event (maps.js 10–17); (3) `IntersectionObserver` (in-view.js:9); (4) `MutationObserver` with `attributeFilter` (components.js:410); (5) the `URL` API (maps.js:72–79); (6) a CSS rule for the iframe size (maps.js:90). Question: are these in the browser list you promise, or do you want a per-feature list added to SUPPORT-MATRIX? Recommendation: add them in one row each. Rule 13.3 needs that before any change above is made.
- Pins (maps.js:140–145): is a plain list of `<a href target="_blank" rel="noopener">` links to the places wanted next to the map, in addition to the pins? That would be a new feature, not a native replacement of the pin click, so it is not in Changes. Recommendation: no change now.
