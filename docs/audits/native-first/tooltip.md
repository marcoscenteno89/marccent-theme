MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API

# Native-HTML audit: Tooltip
Task: 195. Head: 28344268c5d293fac21cbae50330acc1c4db154f (master). Date: 2026-12-29.

MDN pages read (through the web-fetch agent, so the sentences are a model's extraction, quoted from the fetched text, not a read in a browser): https://developer.mozilla.org/en-US/docs/Web/API/Popover_API (HTTP 200), https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover (HTTP 200), https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers (HTTP 200), https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Anchor_positioning/Try_options_hiding (HTTP 200).
Not checked: the `interest-delay-start` / `interest-delay-end` property pages (their status is not stated on the invokers page read); the `interestfor` attribute's own page (the invokers page links it to the `<a>` element page, not fetched); any browser-support table.

## Searched
Files read (read only): `core/tooltip.js` (42 lines), `core/place.js` (63 lines), `core/components.js` (lines 96-104, the `define('tooltip')` entry), `styles/components/popover.css` (32 lines, the floating box's CSS), `markup/settings.json` (the Tooltip entry, line 81), `scripts/markup-renderers/overlays.mjs` (lines 154-166, the renderer that writes the box; read only), `lib/helpers.js` (`bestSide`, line 47), `docs/SUPPORT-MATRIX.md`, `tests/e2e/tooltip.spec.mjs` (read only).

`components/` (the folder the task's header names) does not exist on master. The tooltip's JS lives in `core/`. Its styles are in `styles/components/popover.css` (no `tooltip.css` exists).

Command 1 (task's Files section), run at 28344268:
`grep -rn "Tooltip" core components styles markup | head -80`
```
core/components.js:96:// Tooltip and LinkPreview: the box (role="tooltip") and its trigger (aria-describedby naming it).
core/tooltip.js:7: * React: Tooltip (popover.js (React, removed by task 131)); the plain-JS engine: [data-component="tooltip"] (core/components.js).
styles/components/popover.css:2:/* FLOATING BOXES (Tooltip, LinkPreview, Popover in popover.js (React, removed by task 131)). Native popovers, placed by script
markup/settings.json:81:  "Tooltip": {"kind": "component", "admin": [], "settings": {"content": {"type": "content", "about": "*", "sanitize": "html", "validate": "required"}, "side": {"type": "text", "about": "Where it goes; the other side when there's no room", "default": "top", "choices": ["top", "bottom", "start", "end"], "sanitize": "class"}, "delay": {"type": "number", "about": "Milliseconds on the trigger before it shows", "default": 150, "sanitize": "number"}, "interactive": {"type": "boolean", "about": "See above", "default": false, "sanitize": "boolean"}}, "version": 1},
```
Command 1 has no hit in `components/` (the folder is absent), and no error line was printed for it in this run.

Command 2 (step 2), run at 28344268: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/tooltip.js core/place.js`
```
core/place.js:13:const place = (el, anchor, side = 'top', gap = 8) => {
core/place.js:35: * function that stops.
core/place.js:36: * @param {HTMLElement} el @param {() => Element} anchor @param {string} [side='top']
core/place.js:37: * @returns {() => void}
core/place.js:39:const keepPlaced = (el, anchor, side = 'top') => {
core/place.js:40:  const update = () => {
core/place.js:46:  const toggled = (e) => {
core/place.js:53:  el.addEventListener('toggle', toggled);
core/place.js:54:  window.addEventListener('scroll', update, { capture: true, passive: true });
core/place.js:55:  window.addEventListener('resize', update);
core/place.js:56:  return () => {
core/tooltip.js:11: * @returns {() => void} Stops.
core/tooltip.js:13:const tooltip = (tip, trigger, { side = 'top', delay = 150, interactive = false } = {}) => {
core/tooltip.js:15:  const isOpen = () => tip.matches(':popover-open');
core/tooltip.js:16:  const open = () => {
core/tooltip.js:21:  const show = (wait) => { clearTimeout(timer); timer = setTimeout(open, wait); };
core/tooltip.js:22:  const hide = (wait) => { clearTimeout(timer); timer = setTimeout(() => isOpen() && tip.hidePopover(), wait); };
core/tooltip.js:26:    [ trigger, 'pointerenter', (e) => e.pointerType === 'mouse' && show(delay) ],
core/tooltip.js:27:    [ trigger, 'pointerleave', (e) => e.pointerType === 'mouse' && hide(linger) ],
core/tooltip.js:28:    [ trigger, 'focusin', () => show(0) ],
core/tooltip.js:29:    [ trigger, 'focusout', () => hide(0) ],
core/tooltip.js:30:    [ document, 'keydown', (e) => e.key === 'Escape' && isOpen() && tip.hidePopover() ],
core/tooltip.js:31:    ...(interactive ? [ [ tip, 'pointerenter', () => clearTimeout(timer) ], [ tip, 'pointerleave', () => hide(linger) ] ] : []),
core/tooltip.js:33:  on.forEach(([ target, type, fn ]) => target.addEventListener(type, fn));
core/tooltip.js:34:  const stopPlacing = keepPlaced(tip, () => trigger, side);
core/tooltip.js:35:  return () => {
core/tooltip.js:37:    on.forEach(([ target, type, fn ]) => target.removeEventListener(type, fn));
```
Also read, not in the grep: `core/components.js:101-104` (`trigger.removeAttribute('title')`, then `tooltip(tip, trigger, { side: tip.dataset.placement, interactive: tip.classList.contains('tooltip-card') })`); `core/place.js:14-30` (`getBoundingClientRect`, `offsetWidth`, `offsetHeight`, `clientWidth`, `clientHeight`, writes `style.left`, `style.top`, `dataset.side`); `core/place.js:19` `EDGE = 8` clamp (line 3); `lib/helpers.js:47` `bestSide` (flips only when `room[side] < need` and the opposite side has more room).

Command 3 (other hits, to check the markup and the renderer), run at 28344268: `grep -rn -i "tooltip" scripts core components lib markup | head -40`, whose output was checked for the hits that matter (the first hits in `core/` and `markup/settings.json` are the ones above): `scripts/markup-renderers/overlays.mjs:157-159` (writes `role="tooltip" popover="manual" data-component="tooltip" data-placement="…"`; no `tooltip-card` class and no `interactive` in any renderer), `markup/reference.json` (the rendered cases, the same pattern), `tests/e2e/tooltip.spec.mjs:12` (the APG test: focus shows, Escape hides).

## Table
Native?: `yes` = the browser does the whole job; `partly` = the browser does part; `no` = JS only. Every `yes` and `partly` row says `support: unclear`: `docs/SUPPORT-MATRIX.md` lists no browser feature (its Part 1 is Node, npm, Playwright, widths and Chromium-only tests; Firefox and WebKit are pending issue #744). The matrix does not list the Popover API, `interestfor`, `interest-delay-*`, `:popover-open`, the `toggle` event or CSS anchor positioning.

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/tooltip.js:14`, `:21-22` timers | Holds one pending show or hide timer, and clears it on each new event | partly | `interest-delay-start` and `interest-delay-end` (CSS, on the trigger). The invokers page says they "add a delay between the user gaining or losing interest and the browser acting on that change" | support: unclear (status not stated on the page read) | The `delay` setting would move to CSS. Whether a CSS delay is cancelled by the opposite event is not stated on the page read. |
| `core/tooltip.js:15` `isOpen` | Checks whether the box is showing | yes | `:popover-open` pseudo-class (the Popover API page: "matches a popover element only when it is in the showing state") | support: unclear | None. Already native. |
| `core/tooltip.js:16-19` `open` | Does nothing if the trigger left the page or the box is open; otherwise `showPopover()`, then `place()` | partly | `showPopover()` and `popover="manual"` (the Popover API page: shown "by adding it to the top layer") | support: unclear | The `trigger.isConnected` guard is ours. The placement is JS (see the place rows). |
| `core/tooltip.js:21` `show(wait)` | Shows after `wait` ms | partly | `interestfor="<box id>"` on the trigger. Showing interest "generally occurs when a user hovers, focuses, or long-presses the element" (invokers page) | support: unclear | Native cannot take the `delay` only for a mouse (row below). |
| `core/tooltip.js:22` `hide(wait)` | Hides after `wait` ms, if open | partly | `interest-delay-end` (CSS) and `interestfor` losing interest | support: unclear | Same as the `show` row. |
| `core/tooltip.js:23` `linger` (200 ms for `interactive`) | Gives time to move the pointer from trigger to box | no | None found in the four pages read | n/a | No native hold for a hover card was found. JS stays. |
| `core/tooltip.js:26` `pointerenter`, mouse only | Shows after `delay` for a mouse | partly | `interestfor` on the trigger (shows on hover, focus or long-press) | support: unclear | The invokers page does not say whether `interestfor` filters by pointer type. The mouse-only check stays in JS. |
| `core/tooltip.js:27` `pointerleave`, mouse only | Hides after `linger` for a mouse | partly | `interestfor` (as above) | support: unclear | Same as line 26. |
| `core/tooltip.js:28` `focusin` | Shows at once | yes | `interestfor` on the trigger (focus shows interest) | support: unclear | None, if `interestfor` is adopted. |
| `core/tooltip.js:29` `focusout` | Hides at once | yes | `interestfor` (losing focus removes interest) | support: unclear | None, if `interestfor` is adopted. |
| `core/tooltip.js:30` `keydown` Escape on `document` | Hides the box on Escape, when open | partly | `popover="auto"`: "you can hide the popover by clicking outside it or pressing the Esc key" (Global_attributes/popover). For `manual`, the page says it "cannot be light dismissed and [is] not automatically closed", so Escape is not native for `manual` | support: unclear | Keeping `manual` keeps this JS. Changing to `auto` also adds outside-click close. That is a behavior change, see Open for Marcos 2. |
| `core/tooltip.js:31` `interactive` pointer enter and leave on the box | Keeps the box while the pointer is on it | no | None found in the pages read | n/a | Hover-card hold, as line 23. |
| `core/tooltip.js:33`, `:37` add and remove listeners | Wires and unwires the handlers | no | None | n/a | Attaching and removing our handlers is JS. |
| `core/tooltip.js:34` `keepPlaced` call | Places the box on open, scroll and resize | partly | CSS anchor positioning (the box follows its anchor; the Try_options_hiding page says anchors "and their associated positioned elements will move toward the edge of the viewport" on scroll, which implies they move together, not stated as a rule) | support: unclear | See `place.js:39-56`. |
| `core/tooltip.js:35-38` stop | Clears the timer, removes the listeners, stops placing | no | None | n/a | Clean-up is JS. |
| `core/place.js:13-30` `place` (side choice) | Picks the asked side, or the opposite one when the asked side has less room than `need` and the opposite has more (`lib/helpers.js:47`) | partly | `position-try-fallbacks: flip-block flip-inline` (Try_options_hiding: flips "if the element would otherwise overflow") | support: unclear | The rule is not the same: ours flips on "more room", the native one only on overflow. |
| `core/place.js:14-18` measurements | Reads the trigger rect, the box size and the window size | no | Anchor positioning measures for us if placement moves to CSS | n/a | Needed by the JS placement only. |
| `core/place.js:19-26` centre and clamp to `EDGE` (8 px) | Centres on the trigger across the other axis, keeps the box 8 px inside the window | no | `position-visibility: no-overflow` "will strongly hide the positioned element if it starts to overflow". It hides; it does not move the box, so it cannot replace the clamp | n/a | The clamp is JS unless a hidden box is acceptable. |
| `core/place.js:27-29` writes `left`, `top`, `dataset.side` | Sets the position and the side the CSS slides from (`popover.css:24-28`) | partly | Anchor positioning positions without inline styles | support: unclear | `data-side` has no native source found. JS stays for it. |
| `core/place.js:46-52` `toggled` on `toggle` | On open, places; on close, removes `data-side` | partly | The `toggle` event (`newState`), which the Popover API page documents and our code already uses | support: unclear | Placement on open is JS (as above). |
| `core/place.js:40-44` `update` | Places again while open | partly | CSS anchor positioning (see the `keepPlaced` row) | support: unclear | See Open for Marcos 1. |
| `core/place.js:53-55` scroll (capture) and resize listeners | Re-place on scroll and resize | partly | As above | support: unclear | As above. |
| `core/place.js:56-60` stop | Removes the three listeners | no | None | n/a | Clean-up is JS. |
| `core/components.js:101-102` trigger lookup | Finds the trigger by `aria-describedby~=` the box's id | partly | `interestfor` names the target by id (invokers page: "whose value is the `id` of the target element") | support: unclear | The markup already has `aria-describedby`. The lookup goes once `interestfor` is in the markup. |
| `core/components.js:103` `removeAttribute('title')` | Removes a `title` on the trigger, so the browser does not show a second tip | no | None | n/a | Native cannot strip an author's `title` attribute. |
| `core/components.js:104` reads `data-placement` and the class `tooltip-card` | Passes side and `interactive` into the engine | no | None | n/a | Reading markup is JS. The `tooltip-card` class is written by no renderer. See Open for Marcos 4. |
| `styles/components/popover.css:21` `.float:not([data-side]) { visibility: hidden }` | Hides the box until it is placed | no (CSS, not JS) | None needed | n/a | Not JS. It depends on `data-side` from `place.js`. |

## Changes
Proposals. No code is changed by this audit.
- `core/tooltip.js:21-22` (show and hide timers) → `interest-delay-start` and `interest-delay-end` on the trigger, from the `delay` setting. Blocked on Open for Marcos 1 (support).
- `core/tooltip.js:26-29` and `core/components.js:101-102` (four trigger listeners and the trigger lookup) → `interestfor="<box id>"` on the trigger, written by `scripts/markup-renderers/overlays.mjs` (the `tooltipBox` and `tooltip` renderers, lines 156-166). The mouse-only check on line 26 stays in JS. Blocked on Open for Marcos 1.
- `core/place.js:13-30` (placement and side choice) → CSS anchor positioning in `styles/components/popover.css`: `anchor-name` on the trigger, `position-anchor` and `position-try-fallbacks: flip-block flip-inline` on the box. The flip rule differs ("more room" against "overflow"), so it needs Marcos's OK before the change. Blocked on Open for Marcos 1.
- `core/place.js:39-56` (`keepPlaced`: scroll and resize listeners) → anchor positioning, if it follows the anchor on scroll (the page says so by implication only). Blocked on Open for Marcos 1.
- `core/tooltip.js:30` (Escape) → `popover="auto"` on the box, which closes on Escape and on outside click. Only with Open for Marcos 2.

## JS still needed
- `core/tooltip.js:23` and `:31` (the linger and the box's own hover): the hover-card hold. Native cannot: no native hold was found in the pages read.
- `core/tooltip.js:26-27` (mouse-only check): Native cannot filter `interestfor` by pointer type, on the pages read.
- `core/tooltip.js:30` (Escape for a `manual` box): Native cannot, for `manual`. It does this only for `auto` (see Open for Marcos 2).
- `core/tooltip.js:33`, `:37`, `:35-38`, `core/place.js:56-60` (listeners and their removal): JS by definition.
- `core/place.js:14-26` (measure, flip rule, centre, clamp): JS until the placement moves to CSS (see Changes). The clamp has no native equivalent that moves the box.
- `core/place.js:27-29` (`data-side`): no native source found for the side name the CSS needs.
- `core/components.js:103` (remove `title`): Native cannot remove an author's attribute.
- `core/components.js:104` (read `data-placement` and `tooltip-card`): reading markup is JS.

## Open for Marcos
1. **Support (every `support: unclear` row):** `docs/SUPPORT-MATRIX.md` lists no browser feature (read 2026-12-29: no row names the Popover API, `interestfor`, `interest-delay-*`, `:popover-open`, the `toggle` event or anchor positioning). So every `yes` and `partly` row is `support: unclear`. Question: which features should the matrix list, and for which browsers? Not decided here.
2. **Escape and dismiss:** the APG test (`tests/e2e/tooltip.spec.mjs`) needs Escape to hide the tooltip. The Global_attributes/popover page says `auto` closes on Escape and outside click, and that `manual` does not. Question: keep `manual` with the JS Escape handler (`tooltip.js:30`), or change to `auto` and accept outside-click close too? Not decided here.
3. **Side values:** `markup/settings.json:81` lists `top, bottom, start, end`. `core/place.js` and the JSDoc at `core/tooltip.js:9` handle only `top, bottom, left, right`. Read from the code, not run: with `start` or `end`, `bestSide` (`lib/helpers.js:47`) never flips (`room['start']` is undefined), and `place()` places the box as if `right` (`place.js:23`, the last branch), while `popover.css:24-28` has no `data-side="start"` or `"end"` rule, so the slide-in does not play. Question: change the setting's choices to `left` and `right`, or teach `place()` to map `start` and `end`? Not decided here.
4. **The `interactive` setting:** `markup/settings.json:81` has `interactive`, but no renderer writes it (`scripts/markup-renderers/overlays.mjs:157-159` writes no class, and nothing in `core` or `styles` adds `tooltip-card`). So the branch at `tooltip.js:31` is reached only if someone adds the class by hand. Question: keep the setting and wire it to the renderer, or remove the setting and its branch? Not decided here.
5. **Task order:** task 194 (Popover, #1527) is the blocker. Its audit PR (#1752) was OPEN at the time of writing and its file on master is the 2026-12-24 version. This audit reads master and does not use that file. Question: should this PR wait for #1752 to merge? Not decided here.
