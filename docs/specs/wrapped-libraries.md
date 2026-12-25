# Wrapped libraries: calendar, maps, carousel and dates

Status: proposal, 2026-12-24. Issue #357 (claim released 2026-12-25 for this proposal only: "Release both").
Scope: a written proposal. No code, settings or markup is changed by this document. Marcos decides the rules (section 6); the build work is filed only after he approves it.
Feature freeze: until 1.0 is live (set 2026-11-07), new settings are not built. Only fixes to what exists, and settings already in `markup/settings.json`, may change now. Anything else below is marked **after 1.0**.

## 0. What was checked

- Verified by reading the files named below at branch `agentq/issue-357` (start head `4f0c2b01`). Each file path and line number in this document was read on 2026-12-24.
- Verified by grep: the import lines, the `data-*` names written by the markup renderers and read by `core/`, and that `recenter` and `overlay` are read nowhere in `core/` or `scripts/`.
- Not checked: no browser run and no `npm test` result on this proposal (it changes no code); the block editor path in marccent-blocks; the full e2e specs (only their names and the `swiper` lines were read); whether a site's own JavaScript uses the calendar callbacks.

## 1. Libraries in use today

| Library | Version | Imported in | Used by | Still used? |
|---|---|---|---|---|
| `dayjs` | `^1.11.10` in `package.json` (1.11.23 in RESALE-LICENSES) | `core/calendar.js` (11 plugins), `core/clock.js`, `core/toasts.js` (`relativeTime`) | Calendar, Clock, Toast's relative time | Yes |
| `swiper` | `^12.2.0` | `core/components.js:190` (carousel), `core/slider-pager.js:77` (pager on its own), `core/palette-swatches.js:97` (theme swatches in the editor), `styles/components/carousel.css:6` (`swiper/css`) | Carousel, SliderPager, palette swatches | Yes |
| `@googlemaps/markerclusterer` | `^2.6.2` | `core/maps.js:148` (dynamic import, only with two or more pins and clustering on) | Map | Yes |
| Google Maps JavaScript API | not an npm package: loaded from `https://maps.googleapis.com/maps/api/js` | `core/maps.js:9-22` | Map | Yes |

Left out: DateTime (`core/date-time.js`) uses no library, only the browser's `Intl`. It is not wrapped and not in this proposal. `p5` (canvas) is not in the four areas.

Swiper's class names are also in the markup the server writes (`scripts/markup-renderers/motion.mjs:30-31`, `forms.mjs:168-175`) and in `core/palette-cards.js:36-37`. So the HTML depends on Swiper's names, not only the JavaScript.

## 2. Each library: options today, proposed names, what it hides

### 2.1 dayjs (calendar, clock, toast dates)

**Options a site can reach today** (`markup/settings.json`, read by `core/`):
- Clock `format`: a dayjs format string (`"h:mm:ss A"`). Written as `data-format` (`scripts/markup-renderers/data.mjs:55,58`), read by `core/clock.js`. The dayjs token syntax is what the site types.
- Clock `face`: `digital`, `analog`, `flip`. No dayjs.
- Calendar `mode`, `events`, `minimum`, `maximum`, `weekStart`, `weekNumbers`, `details`. Read as `data-*` options in `core/calendar.js`. Event dates are read by `dayjs(ev.date)`, so "anything dayjs reads" (`core/calendar.js:39`) is the rule today.
- The page's own script (`calendar(el, { onChange, disable })`) gets dayjs objects. So does the `marccent:change` event detail.

**Proposed names** (full words, per the naming rule):
- Calendar: keep the names as they are (`mode`, `events`, `minimum`, `maximum`, `weekStart`, `weekNumbers`, `details`). They already are full words.
- Clock: keep `format`. Its values are the open question (section 5, Q4).
- JavaScript API: `onChange` and `disable` receive a plain `Date` or an ISO date string, not a dayjs object (the change is **after 1.0** unless Marcos says it is a fix; section 5, Q5).

**What a wrapper hides:** the dayjs API, its 11 plugins, its token syntax (if `format` is mapped to `Intl` options), and dayjs objects in callbacks and events. Also the global `dayjs.extend(...)`: `calendar.js`, `clock.js` and `toasts.js` share one global dayjs, so a plugin added by one applies to all three.

**What it cannot hide:** week numbers (`weekOfYear`, `isoWeek`) and "add a month" arithmetic have no `Intl` equivalent, so the calendar still needs date code of its own, or a library, after any change. Date parsing of arbitrary strings (the event `date` field) is dayjs's fallback; a plain ISO-only rule would be a settings change.

**What replacing it later would take:** formatting (`Clock`, `Toast` relative time) can move to `Intl.DateTimeFormat` and `Intl.RelativeTimeFormat` (DateTime already uses both). The calendar's arithmetic (`core/calendar.js`, 403 lines) needs a small date module of our own: start and end of a month, add and subtract, the week rule, `isBetween`. `core/toasts.js` changes at two lines (line 1-2 and 140).

**Recommendation: wrap later (after 1.0).** The leaks sit in the public calendar API and in Clock's `format` setting. Changing either is a naming decision for Marcos (section 5), and the freeze allows no new settings. Nothing in the freeze blocks the change once he decides.

### 2.2 Swiper (carousel, slider pager, palette swatches)

**Options a site can reach today:**
- Carousel `slideWidth` (`scripts/markup-renderers/motion.mjs:38`, written as `--slide-width`). Works.
- Carousel `label` (`markup/settings.json`): **dead**. `motion.mjs:37` reads it into `label` and never uses it. The accessible message is fixed at `'Carousel'` (`core/components.js:174`).
- SliderPager `compact` (boolean). Not a Swiper option.
- Swiper options hard-coded in `core/`: `slidesPerView: 'auto'`, `spaceBetween: 24`, `watchSlidesProgress: true` (`core/components.js:169-175`, `core/slider-pager.js:79`), and `spaceBetween: 8` for the theme swatches (`core/palette-swatches.js:99`). A site cannot reach any of them.

**Proposed names** (for after 1.0, or the dead `label` as a fix):
- `slideWidth`: keep.
- `label`: keep the name and make it the carousel's accessible name (a fix: the setting exists and promises it). Section 5, Q1.
- `gap`: the space between slides, as a CSS length (replaces the fixed 24). **After 1.0.**
- No `loop`, `autoplay` or `keyboard` settings are proposed. The pager already handles the keys (`core/slider-pager.js:43-51`); adding Swiper's own would be a second, conflicting handler.

**What a wrapper hides:** the Swiper instance, its modules (`A11y`), its events, its options, the `swiper/css` import when moved behind our own CSS.

**What it cannot hide:**
- The class names `swiper`, `swiper-wrapper`, `swiper-slide`, `swiper-slide-visible` in the markup and CSS. `styles/components/carousel.css` and the JS (`inertHidden`, `core/slider-pager.js:10-14`) depend on them. Hiding them means changing the markup of every renderer and the CSS, not only the wrapper.
- The `.swiper` instance on the element: the e2e specs read `c.swiper` (`tests/e2e/carousel.spec.mjs`, `slider-pager-ends.spec.mjs`).

**What replacing it later would take:** the largest of the four. The option named in the native-first audit is CSS scroll snapping (`docs/audits/native-first/slider-pager.md`, last item under "Open for Marcos": not decided). Files that change: `styles/components/carousel.css`, `scripts/markup-renderers/motion.mjs`, `forms.mjs`, `core/palette-cards.js`, `core/palette-swatches.js`, `core/slider-pager.js` (its `snapIndex`, `snapGrid`, `progress` and `slidesUpdated` events have no native equivalent to keep: the "2 / 8" count would need a new basis), `core/components.js`, and the carousel specs.

**Recommendation: leave as it is now; revisit after 1.0**, together with the native scroll-snap question, which the Carousel is not yet audited for. A wrapper now would add only `gap`, which the freeze does not allow. The dead `label` is fixed separately (section 4, bug 1).

### 2.3 Google Maps JavaScript API (map)

**Options a site can reach today** (`markup/settings.json`, Map): `apiKey`, `center`, `zoom`, `cluster`, `fit`, `embed`, `title`, `recenter`, `overlay`, and the admin keys `keys` and `rows`.

Checked against the code (verified):
- The renderer (`scripts/markup-renderers/visuals.mjs:123-135`) reads `f.key`, `f.latitude`, `f.longitude`, `f.zoom`, `f.title`, `f.rows`, `f.cluster`, `f.embed`, and writes `data-key`, `data-latitude`, `data-longitude`, `data-zoom`, `data-title`, `data-rows`, `data-cluster`, `data-embed`.
- So the settings names and the renderer's names do not match: `apiKey` is not `key`, and `center` is not `latitude` and `longitude`.
- `fit` is read by `core/components.js:407` as `data-fit`, but the renderer never writes it. A site setting `fit` gets nothing.
- `recenter` and `overlay` are in `settings.json` and read nowhere in `core/` or `scripts/`. They are dead settings.

**Proposed names:**
- `apiKey`: keep the settings name; the renderer maps it to `data-key`.
- `latitude` and `longitude`: replace `center` (full words; they are the names the renderer and `core/` already use).
- `zoom`, `cluster`, `fit`, `embed`, `title`, `rows`: keep.
- `recenter` and `overlay`: remove them from the settings, or build them. Building is a new feature, **after 1.0**. Section 5, Q2.

**What a wrapper hides:** the Google script and its callback (`core/maps.js:9-22`), the once-per-page key, the MarkerClusterer import, the map's colors read from the theme, the embed fallback when there's no key or Google refuses it (`gm_authFailure`), and the `window` globals.

**What it cannot hide:**
- The key. It is in the page's HTML (`data-key`) or on `window.marccentMapsKey`. Anyone who opens the page's source can read it.
- The request to Google: the script loads when the box comes within 400px of the screen (`core/components.js:400-409`), and that request goes to Google.
- Google's own controls, branding and terms. The wrapper turns the controls off (`core/maps.js:137`), but the attribution stays.

**What replacing it later would take:** all of `core/maps.js` (175 lines, every call is Google's JavaScript API), plus the pin and cluster styles. The `data-*` names in the markup stay the same, so the pages do not change.

**Recommendation: leave as it is.** The wrapper already exists (`drawMap` in `core/maps.js`). What is wrong is the settings names (section 4, bug 2), which is a fix, not a wrap.

### 2.4 @googlemaps/markerclusterer (map clusters)

**Options a site can reach today:** `cluster` (boolean, `markup/settings.json`; read as `data-cluster`).

**What a wrapper hides:** the import, the renderer, and the cluster colors (`clusterRenderer`, `core/maps.js:96-108`, read from the theme).

**What it cannot hide:** it works only on Google's markers. A clusterer for another map would need a different map first.

**What replacing it later would take:** `core/maps.js` only (the import at line 148 and `clusterRenderer`), and only together with the map provider.

**Recommendation: leave as it is.** It is already behind `drawMap`, loads only with two or more pins, and has nothing a site can reach beyond `cluster`.

## 3. Summary

| Library | Recommendation | Reason |
|---|---|---|
| dayjs | **Wrap later (after 1.0)** | Leaks in the calendar's public API and Clock's `format`. Needs Marcos's naming decision (Q4, Q5). No new setting before 1.0. |
| Swiper | **Leave as it is; revisit after 1.0** | The site reaches one real option (`slideWidth`). A wrapper adds `gap` only, which is a new setting. The native scroll-snap question is open. |
| Google Maps JavaScript API | **Leave as it is** (fix the settings names as a bug) | The wrapper exists (`drawMap`). The settings do not match the renderer. |
| @googlemaps/markerclusterer | **Leave as it is** | Already behind `drawMap`; only `cluster` is reachable. |

**Wrap now: none.** Every wrap needs a naming decision first, and the freeze allows none of the new settings. The fixes in section 4 are the work that can go now, once Marcos says so.

## 4. Bugs found while checking (file as issues, not fixed in this change)

1. **Carousel `label` is dead.** `markup/settings.json` offers it; `scripts/markup-renderers/motion.mjs:37` reads it and never writes it; `core/components.js:174` sets `'Carousel'`. Fix: wire it (Q1) or remove it.
2. **Map settings do not match the renderer.** `apiKey`, `center` and `fit` from `settings.json` never reach the page; `recenter` and `overlay` are read nowhere. Fix: section 2.3 names, after Q2.
3. **Calendar settings do not reach the server-built HTML.** `scripts/markup-renderers/data.mjs:124-125` writes an empty `<div data-component="calendar">` whatever the fields are. Whether the page gets its settings another way (the block editor, a field group) was not checked. Verify before filing.

## 5. Questions for Marcos

1. **Carousel `label`:** should it become the carousel's accessible name (the setting stays), or should the setting be removed?
2. **Map settings:** rename `center` to `latitude` and `longitude`, and make `apiKey`, `fit` reach the page. Then: remove `recenter` and `overlay`, or build them (a new feature, after 1.0)?
3. **Map key:** keep the key in the page's HTML (`data-key`, as today), or only on `window.marccentMapsKey`, set by the host? Either way it can be read from the page.
4. **Clock `format`:** keep dayjs format strings (documented, as today), or name choices, such as `time` and `time-seconds`, that the wrapper maps to `Intl`?
5. **Calendar callbacks and the `marccent:change` event:** keep dayjs objects, or pass a plain `Date` or an ISO string? Does any site's own script use them today?
6. **dayjs:** is a wrapper worth building, or should the calendar's date code be replaced by our own small module later? (Section 2.1 gives the cost of each.)
7. **Swiper:** wait for the post-1.0 decision on native scroll-snap, or request the Carousel native audit now?
8. **New settings:** confirm that every new setting (`gap`, any Map setting not in section 2.3) waits for after 1.0, under the freeze.
9. **Calendar settings (section 4, bug 3):** should the server render write them into the HTML, or do they come from the block or field group? (Not checked; section 0.)

Give to: Marcos, to answer section 5 in a comment on #357 (Q1 to Q9). The build work is filed after he answers.
