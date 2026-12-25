MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API

# Native-HTML audit: Tooltip
Task: 195. Also checked on MDN (read through the web-fetch agent, so the text is a model's extraction, not a verbatim read): https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers, https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay, https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Anchor_positioning (with its Using and Try_options_hiding guides). Not checked: the `interestfor` attribute page (`.../Reference/Attributes/interestfor` returned 404; the attribute is documented on the `<a>` element page, `.../Reference/Elements/a#interestfor`, which was not fetched). Not checked: the `popover` attribute page, for what `popover="manual"` does on Escape or light dismiss (the Popover API page read did not say). Head: 559ce9da2e56e10b032db0bd384283e99fb7cb9f. Date: 2026-12-24.

## Searched
Files read: `core/tooltip.js` (the Tooltip's JS, 42 lines), `core/place.js` (its placement, called by Tooltip, 64 lines), `core/components.js` (the `define('tooltip')` entry, lines 96-100), `styles/components/popover.css` (the floating box's CSS), `markup/settings.json` (the Tooltip entry, line 81), `docs/SUPPORT-MATRIX.md`, `scripts/markup-renderers/overlays.mjs` (the renderer that writes Tooltip's markup, read only), `tests/e2e/tooltip.spec.mjs` (read only, for what is already tested).

Not on master: `components/` (the folder the header line names; `ugrep` warns it does not exist). The tooltip's JS lives in `core/`.

`grep -rn "Tooltip" core components styles markup 2>&1 | head -80` (output; lines over 200 characters cut at "…"):
```
ugrep: warning: components: No such file or directory
core/components.js:92:// Tooltip and LinkPreview: the box (role="tooltip") and its trigger (aria-describedby naming it).
core/tooltip.js:7: * React: Tooltip (popover.js (React, removed by task 131)); the plain-JS engine: [data-component="tooltip"] (core/components.js).
markup/settings.json:81:  "Tooltip": {"kind": "component", "admin": [], "settings": {"content": {…}, "side": {"type": "text", "about": "Where it goes; the other side when there's no room", "default": "top", "choices": ["top", "bottom", "start", "end"], "sanitize": "class"}, "delay": {…}, "interactive": {…}}, "version": 1},
styles/components/popover.css:2:/* FLOATING BOXES (Tooltip, LinkPreview, Popover in popover.js (React, removed by task 131)). Native popovers, placed by script
markup/reference.json:607:      "html": "<button … aria-describedby=\"id-1\">Hover me</button><div id=\"id-1\" role=\"tooltip\" popover=\"manual\" data-component=\"tooltip\" data-placement=\"top\" class=\"float …\">Copy the link</div>"
markup/reference.json:1055: (the Dock's two items with a tooltip: the same pattern, cut at "…")
markup/reference.json:1082: (the same pattern, cut at "…")
markup/reference.json:1326: (the link's tooltip, same pattern, cut at "…")
```
Other hits outside the four folders, from `grep -rn "Tooltip" scripts tests` and `grep -rn "tooltip-card\|data-placement\|dataset.placement" …`: `scripts/markup-renderers/overlays.mjs:146-152` (writes the box: `role="tooltip" popover="manual" data-component="tooltip" data-placement`, and no class for `interactive`); `tests/e2e/tooltip.spec.mjs:7` (the APG test: focus shows, Escape hides); `core/components.js:100` (reads `tip.dataset.placement` and the class `tooltip-card`); `CHANGELOG.md:498,512` (`tooltip-card` was dropped in an earlier change). Nothing in the repo adds the class `tooltip-card`.

Step 2 grep, `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/tooltip.js core/place.js` (output):
```
core/place.js:12:const place = (el, anchor, side = 'top', gap = 8) => {
core/place.js:36: * function that stops.
core/place.js:37: * @param {HTMLElement} el @param {() => Element} anchor @param {string} [side='top']
core/place.js:38: * @returns {() => void}
core/place.js:40:const keepPlaced = (el, anchor, side = 'top') => {
core/place.js:41:  const update = () => {
core/place.js:47:  const toggled = (e) => {
core/place.js:54:  el.addEventListener('toggle', toggled);
core/place.js:55:  window.addEventListener('scroll', update, { capture: true, passive: true });
core/place.js:56:  window.addEventListener('resize', update);
core/place.js:57:  return () => {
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
core/tooltip.js:38:    stopPlacing();
```
Also `core/components.js:96-100` (the `define('tooltip')` entry, read with sed): it finds the trigger with `document.querySelector('[aria-describedby~=…]')`, calls `trigger.removeAttribute('title')`, then `tooltip(tip, trigger, { side: tip.dataset.placement, interactive: tip.classList.contains('tooltip-card') })`. No timers in `core/place.js`.

Not in the grep, but read: `core/tooltip.js:18` `tip.showPopover()` and `:20`/`:37` are native calls inside the functions above; `core/place.js:13-31` measures with `getBoundingClientRect`, `offsetWidth`, `offsetHeight`, `clientWidth`, `clientHeight` and writes `style.left`, `style.top` and `dataset.side`.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/tooltip.js:14` timer | Holds the pending show or hide timer | partly | `interest-delay-start` and `interest-delay-end` (CSS, MDN: "Experimental"; the page says it is not Baseline) | support: unclear | The `delay` setting would move to CSS. The timer also clears on a second event; CSS does not cancel. |
| `core/tooltip.js:15` isOpen | Checks whether the box is showing | yes | `:popover-open` pseudo-class (MDN Popover API: matches only while showing) | support: unclear | None. Already native. |
| `core/tooltip.js:16-18` open: guard and `showPopover()` | Does nothing if the trigger is gone or the box is open; shows the box | partly | `showPopover()` and `popover="manual"` (MDN: moves the box to the top layer) | support: unclear | The guard `trigger.isConnected` is ours. The show is native. |
| `core/tooltip.js:19` place call | Places the box beside the trigger | partly | CSS anchor positioning: `anchor-name` on the trigger, `position-anchor` and `anchor()` on the box (MDN Using guide) | support: unclear | See `core/place.js:12` below. Placement is the same job; the flip and clamp differ. |
| `core/tooltip.js:21` show | Clears the timer, then opens after `wait` ms | partly | `interest-delay-start` (CSS) on the trigger; the `interestfor` attribute on the trigger (MDN Using interest invokers: shows on hover, focus or long-press) | support: unclear | Native cannot take the mouse-only check or the `wait: 0` focus rule (see the next rows). |
| `core/tooltip.js:22` hide | Clears the timer, then hides after `wait` ms if the box is open | partly | `interest-delay-end` (CSS) | support: unclear | Same as line 21. |
| `core/tooltip.js:23` linger | 200 ms to move the pointer from the trigger into the box, when `interactive` | no | none found in the pages read | n/a | The hover-card hold is not in the MDN pages read. JS stays until a native feature is named. |
| `core/tooltip.js:26` pointerenter on trigger, mouse only | Shows after `delay` for a mouse | partly | `interestfor` on the trigger (MDN: hover, focus or long-press) | support: unclear | `interestfor` also fires on touch long-press, and `interest-delay` is not per pointer type. The mouse-only check stays in JS. |
| `core/tooltip.js:27` pointerleave on trigger, mouse only | Hides after `linger` for a mouse | partly | `interestfor` (as above) | support: unclear | Same as line 26. |
| `core/tooltip.js:28` focusin on trigger | Shows at once | yes | `interestfor` on the trigger (MDN: focus shows the interest popover) | support: unclear | None if `interestfor` is adopted. |
| `core/tooltip.js:29` focusout on trigger | Hides at once | yes | `interestfor` (as above) | support: unclear | None if `interestfor` is adopted. |
| `core/tooltip.js:30` Escape on document | Hides the box on Escape, when it is open | partly | `popover="auto"` closes on Escape (not verified: the Popover API page read did not say this; `popover="manual"` is the value in markup) | support: unclear | Changing `manual` to `auto` changes the dismiss behavior. Not decided here (see Open for Marcos, 2). |
| `core/tooltip.js:31` interactive: pointer enter and leave on the box | Keeps the box while the pointer is on it | no | none found in the pages read | n/a | Hover-card hold, as line 23. |
| `core/tooltip.js:33` add listeners | Attaches the handlers | no | none | n/a | Attaching our handlers is JS. |
| `core/tooltip.js:34` keepPlaced call | Places the box on open, scroll and resize | partly | CSS anchor positioning follows the anchor (not verified: the Using guide read did not say how it handles scroll) | support: unclear | See `core/place.js:40` below. |
| `core/tooltip.js:35-38` stop | Clears the timer, removes the listeners, stops placing | no | none | n/a | Removing our handlers is JS. |
| `core/place.js:12-31` place | Measures the room on each side; flips to the opposite side when the asked side is too small and the other has more room; centers on the trigger; clamps to 8 px from the window edge; writes `left`, `top` and `data-side` | partly | CSS `position-try-fallbacks: flip-block flip-inline` (MDN Try_options_hiding: flips when the element would overflow). `position-area` and `anchor()` for the offset | support: unclear | The "more room" rule is not the same as a flip. The 8 px clamp has no native value that was read. `data-side` is read by CSS (`popover.css:24-28`); no native attribute sets it. |
| `core/place.js:13-17` measurements | Reads the trigger rect, the box size and the window size | no | none (anchor positioning measures for us if the placement moves to CSS) | n/a | Needed by the JS placement above only. |
| `core/place.js:21-22` flip | Picks the opposite side when there is more room | partly | `position-try-fallbacks` (see row above) | support: unclear | The "more room" check is ours. |
| `core/place.js:24-27` clamp | Keeps the box inside the window, 8 px in | no | `position-visibility: no-overflow` hides the box instead of clamping (MDN Try_options_hiding); it does not move it | n/a | Clamping is JS unless the look accepts a hidden box. |
| `core/place.js:28-30` write | Sets `left`, `top` and `data-side` | partly | anchor positioning sets position without inline styles | support: unclear | `data-side` for the slide-in animation (`popover.css:24-28`) has no native source found. JS stays for it. |
| `core/place.js:40-53` keepPlaced: toggle | On open, places; on close, removes `data-side` | partly | the `toggle` event on the popover (`newState`), which our code already uses | support: unclear | Placement on open is JS (as above). |
| `core/place.js:41-45` update | Places again while open | partly | CSS anchor positioning (not verified for scroll) | support: unclear | See Open for Marcos, 1. |
| `core/place.js:54-56` scroll and resize listeners | Re-place on scroll (capture) and resize | partly | as above | support: unclear | Same as line 41. |
| `core/place.js:57-61` stop | Removes the three listeners | no | none | n/a | Removing our handlers is JS. |
| `core/components.js:97` trigger lookup | Finds the trigger by its `aria-describedby` naming the box | partly | `interestfor` on the trigger names the box by id (MDN: "the id of the target element") | support: unclear | The markup already has `aria-describedby`; the reverse lookup goes once `interestfor` is in the markup. |
| `core/components.js:99` remove title | Removes a `title` on the trigger so the browser does not show a second tooltip | no | none | n/a | Native cannot stop an author's `title` attribute. |
| `core/components.js:100` read side and interactive | Reads `data-placement` and the `tooltip-card` class | no | none | n/a | Reading markup is JS. (The class is written by no renderer; see Open for Marcos, 4.) |
| `styles/components/popover.css:21` hidden until placed | `.float:not([data-side]) { visibility: hidden }` | no (CSS, not JS) | none needed | n/a | Not JS. It depends on `data-side` from `place.js`; see its row above. |

## Changes
Proposals only. No code is changed by this audit.
- `core/tooltip.js:21-22` (the show and hide timers): JS timers → `interest-delay-start` and `interest-delay-end` on the trigger, from the `delay` setting. Blocked on Open for Marcos, 1 (support). `interest-delay` is experimental per MDN.
- `core/tooltip.js:26-29` and `core/components.js:97` (the four trigger listeners and the trigger lookup): JS listeners → `interestfor="<box id>"` on the trigger, written by `scripts/markup-renderers/overlays.mjs:tooltipBox` and the Tooltip markup. Blocked on Open for Marcos, 1. The mouse-only check on line 26 stays in JS (see the table).
- `core/place.js:12-31` (placement and flip): JS placement → CSS anchor positioning in `styles/components/popover.css`: `anchor-name` on the trigger, `position-anchor` and `position-try-fallbacks: flip-block flip-inline` on the box. Blocked on Open for Marcos, 1. The flip rule differs ("flip when overflowing" versus "flip when the other side has more room"); that difference needs Marcos's OK before the change.
- `core/place.js:40-61` (keepPlaced scroll and resize): JS listeners → anchor positioning, if MDN confirms it follows the anchor on scroll (not verified here). Blocked on the same question.

## JS still needed
- `core/tooltip.js:23` and `:31` (interactive linger and box hover): the hover-card hold. Native cannot: no native hold on hover was found in the pages read.
- `core/tooltip.js:26-27` (mouse-only check): `interestfor` also fires on touch long-press. Native cannot: no attribute filters by pointer type (not verified for the `interestfor` attribute page, which was not read).
- `core/tooltip.js:30` (Escape): Native cannot, as far as the pages read show. The Popover API page does not say whether `popover="manual"` closes on Escape, so this stays JS until the `popover` attribute page is read (see Open for Marcos, 2).
- `core/tooltip.js:35-38` and `core/place.js:57-61`, `core/tooltip.js:33` (listeners and their removal): JS by definition.
- `core/place.js:13-27` (measure, flip, clamp) and `:28-30` (`data-side`): JS until the placement moves to CSS (see Changes); `data-side` has no native source found.
- `core/components.js:99` (remove `title`): Native cannot remove an author's attribute.
- `core/components.js:100` (read `data-placement` and `tooltip-card`): reading markup is JS.

## Open for Marcos
1. **Support (every `support: unclear` row):** `docs/SUPPORT-MATRIX.md` lists no browser feature (checked 2026-12-24: Part 1 is Node, npm, Playwright, widths, Chromium-only tests; Firefox and WebKit pending issue #744). The matrix does not list the Popover API, `interestfor`, `interest-delay`, `:popover-open` or CSS anchor positioning. So every `yes` and `partly` row is `support: unclear`. Question: which features should the matrix list, and for which browsers? Not decided here. Also note: the MDN pages read say `interest-delay` is not Baseline and the Popover API is "Baseline 2025" (the badge text in the fetched page); the anchor positioning and `interestfor` support tables were not read.
2. **Escape and dismiss:** the APG test (`tests/e2e/tooltip.spec.mjs:7`) requires Escape to hide the tooltip. The Popover API page read does not say what `popover="manual"` does on Escape. Question: keep `manual` with the JS Escape handler (`tooltip.js:30`), or change to `auto` (which may close on Escape and on outside click, to be checked on the `popover` attribute page)? Recommendation: keep `manual` and the JS Escape until the `popover` attribute page is read. Not decided here.
3. **Side values:** `markup/settings.json:81` lists `side` choices `top, bottom, start, end`. `core/place.js` (and the JSDoc in `core/tooltip.js:9`) handles only `top, bottom, left, right`. Read from the code, not run: a `start` or `end` side reaches `place()` with no matching room entry, so it is never flipped and is placed as `right` (`place.js:24`). Question: change the setting's choices to `left` and `right`, or teach `place()` to map `start` and `end`? Recommendation: change the choices to `left` and `right`, since the JS and JSDoc already use them. Marcos's call.
4. **The `interactive` setting:** `markup/settings.json:81` has `interactive`. `scripts/markup-renderers/overlays.mjs` writes no `tooltip-card` class, and nothing in the repo adds it. So the interactive branch (`tooltip.js:31`) is reached only if the class is added by hand. Question: keep the setting and wire it to the renderer, or remove the setting and its branch? Not decided here.
5. **Order:** this audit is blocked by #1527 (the Popover audit, task 194), which was still open when this was written (`gh issue view 1527`: OPEN, `agent-running`). Its file is not on master. This audit's content does not read that file, so it was written now. Question: should this PR wait for #1527 to merge, or merge first? Not decided here.
