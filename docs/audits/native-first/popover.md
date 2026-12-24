MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
# Native-HTML audit: Popover
Task: 194. Head: 559ce9da2e56e10b032db0bd384283e99fb7cb9f (master at the time of the audit). Date: 2026-12-24.

Other MDN pages read for this audit (all HTTP 200 unless noted):
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover (the `popover` attribute: auto, manual, hint; light dismiss; top layer)
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/beforetoggle_event (beforetoggle, cancelable only on open)
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#popovertarget (popovertarget and popovertargetaction on button)
- https://developer.mozilla.org/en-US/docs/Web/CSS/position-area (Baseline 2026, newly available since January 2026)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Anchor_positioning (HTTP 200; the page is about 132k characters and the fetch was truncated, so no anchor positioning claim below is verified from it except the feature names)
- Not used: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/popovertarget returns HTTP 404. The Popover API page links to button#popovertarget instead.

## Searched
Command: `grep -rn "Popover" core components styles markup | head -80`
```
core/components.js:70:    if (band && !button.checkVisibility()) return panel.matches(':popover-open') && panel.hidePopover();
core/components.js:113:// Popover: the panel beside its button (popovertarget naming it); the browser opens and closes it.
core/tooltip.js:18:    tip.showPopover();
core/tooltip.js:22:  const hide = (wait) => { clearTimeout(timer); timer = setTimeout(() => isOpen() && tip.hidePopover(), wait); };
core/tooltip.js:30:    [ document, 'keydown', (e) => e.key === 'Escape' && isOpen() && tip.hidePopover() ],
styles/components/popover.css:2:/* FLOATING BOXES (Tooltip, LinkPreview, Popover in popover.js (React, removed by task 131)). Native popovers, placed by script
markup/settings.json:51:  "Popover": {"kind": "component", "admin": [], "settings": {"content": {"type": "content", "about": "*", "sanitize": "html", "validate": "required"}, "label": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "side": {"type": "text", "about": "*", "default": "bottom", "choices": ["top", "bottom", "start", "end"], "sanitize": "class"}}, "version": 1},
```
Note: the file named in the task as `popover.js` does not exist on master. The Popover JS is `define('popover', …)` in `core/components.js:114-117`, and it places with `core/place.js`. `core/tooltip.js` uses the same `core/place.js` (Tooltip is task 195, its own audit).

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/place.js`
```
12:const place = (el, anchor, side = 'top', gap = 8) => {
36: * function that stops.
37: * @param {HTMLElement} el @param {() => Element} anchor @param {string} [side='top']
38: * @returns {() => void}
40:const keepPlaced = (el, anchor, side = 'top') => {
41:  const update = () => {
47:  const toggled = (e) => {
54:  el.addEventListener('toggle', toggled);
55:  window.addEventListener('scroll', update, { capture: true, passive: true });
56:  window.addEventListener('resize', update);
57:  return () => {
```

Command: `sed -n 113,116p core/components.js | grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>"`
```
2:define('popover', (panel) => {
4:  return button ? keepPlaced(panel, () => button, panel.dataset.placement || 'bottom') : undefined;
```

Not JS (done by the browser, no script here): the `popover="auto"` panel closes on an outside click and on Escape (`markup/reference.json` Popover case: `popover="auto"`), and the `popovertarget` button opens and closes it (`core/components.js:113` comment). `core/place.js` has no focus code, and the Popover JS does not move focus.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/components.js:115 `querySelector([popovertarget=id])` | Finds the button that opens the panel, to use as the anchor for placement | yes | `popovertarget` on the button gives an implicit anchor for CSS anchor positioning (MDN button#popovertarget) | unclear: SUPPORT-MATRIX lists no browser features | Not needed if the anchor is native |
| core/components.js:116 `keepPlaced(panel, () => button, data-placement or 'bottom')` | Wires placement for this panel, with its side | partly | `position-area` (side and centering on the anchor), `position-try-fallbacks` (flip), `margin` (gap). MDN position-area: Baseline 2026, newly available | unclear | The `'start'` and `'end'` choices (markup/settings.json:51) are not sides place() knows; see Open for Marcos |
| core/place.js:13-18 `getBoundingClientRect`, `offsetWidth`, `clientWidth` | Measures the anchor, the panel and the window | partly | Same as the row above: anchor positioning measures for the browser | unclear | Needed only while place() runs |
| core/place.js:19-22 flip rule | Uses the other side when the asked side has less room and the other has more | partly | `position-try-fallbacks: flip-block flip-inline` | unclear | Not the same rule: the flip here compares room on both sides. position-try-fallbacks tries a list in order. Not verified that it can match this rule |
| core/place.js:23-27 centering and clamp to 8px (EDGE) from the window edges | Computes x and y, keeps the panel inside the window | partly | `position-area` centers on the anchor. The clamp to the window is not found in the pages read | unclear | No native clamp to a fixed inset found in the pages read. Not verified beyond them |
| core/place.js:28-30 `el.style.left/top`, `el.dataset.side` | Writes the position, and the side it took (for the CSS slide in popover.css:24-31) | no | None found: the pages read do not say which fallback the browser chose, so the page cannot read it | n/a | The CSS slide needs data-side. Native cannot give it to CSS in the pages read |
| core/place.js:41-45 `update()` | Re-places the panel while it is open (`:popover-open` check) | yes | Anchor positioning keeps the panel on its anchor (inferred from the anchor positioning guide's index; the guide was truncated, so check in a browser before a change) | unclear | Not needed if the anchor is native |
| core/place.js:47-52 `toggled()` on `toggle` | Places on open; clears data-side on close | partly | `toggle` event is native (popover). Placing on open is needed only with JS placement | unclear | Clearing data-side stays while data-side does |
| core/place.js:54 `addEventListener('toggle')` | Hooks `toggled` | partly | Same as the row above | unclear | Goes with the row above |
| core/place.js:55-56 window `scroll` (capture) and `resize` listeners | Re-place on scroll and resize | yes | Anchor positioning follows the anchor on scroll and resize (inferred, see the row above) | unclear | Not needed if the anchor is native |
| core/place.js:57-61 returned stop function | Removes the listeners | yes | Goes with the listeners above | unclear | Goes with the listeners above |

Not JS, kept as is: `.float:not([data-side]) { visibility: hidden }` (styles/components/popover.css:21) hides the panel until JS places it. It is needed only because JS places it after the panel opens. If the CSS places it, this rule can go (see Changes).

## Changes
- core/components.js:114-117 `define('popover', …)`: today it finds the button and calls keepPlaced. Replacement: the button gets its anchor from `popovertarget`, and the CSS sets `position-anchor`, `position-area` (from data-placement) and `position-try-fallbacks` on `.float` for a popover. The define can go if all placement is CSS (see the next items).
- core/place.js:12-31 `place()`: today it measures, flips, clamps and writes left/top. Replacement: `position-area` + `margin` + `position-try-fallbacks` in CSS. The clamp stays in JS until Marcos decides it (Open for Marcos, item 2).
- core/place.js:40-62 `keepPlaced()`: today it re-places on scroll and resize. Replacement: none needed if the anchor follows the button natively (check in a browser before the change).
- styles/components/popover.css:21 `.float:not([data-side]) { visibility: hidden }`: today it hides the panel until JS places it. Replacement: none needed once the CSS places it before the first paint. This rule is shared with Tooltip (`.float`), so the Tooltip audit (task 195) must agree.
- styles/components/popover.css:24-31 slide animation on `data-side`: no change until the side the browser chose can be read (Open for Marcos, item 2).
- core/place.js is shared with core/tooltip.js (lines 19 and 34). Any change to place.js is a change to Tooltip too.

## JS still needed
- core/place.js:19-27: the flip rule (room on both sides), the centering, and the clamp to 8px from the window edges. Native cannot (as far as the pages read show): position-try-fallbacks tries a list in order, and no clamp to a fixed inset was found. Marcos decides (Open for Marcos, item 2).
- core/place.js:30: `data-side`. Native cannot: the pages read do not expose the chosen fallback to the page. The CSS slide (popover.css:24-31) depends on it.
- core/place.js:47-52: clearing `data-side` on close. Needed only while data-side is written.
- core/components.js:116: the keepPlaced call. Needed only while the JS above remains.

## Open for Marcos
1. support: unclear, not decided here. SUPPORT-MATRIX.md lists no browser features at all: its Part 2, Q1 (which browsers are promised) is still open. So `popovertarget`, the `popover` attribute, `beforetoggle` and `toggle` (already in use by this component), and the anchor positioning features (`anchor-name` implied by popovertarget, `position-anchor`, `position-area`, `position-try-fallbacks`) have no answer in the matrix. Decision needed: which browsers the matrix promises, so these rows can be decided.
2. Decision needed: the clamp to the window edge (place.js:23-27) and the side the browser chose, which the slide animation uses (place.js:30, popover.css:24-31). Keep them in JS, or accept the browser's own fit and drop the slide? The pages read do not settle either point.
3. Bug, not fixed here (this audit changes no code): markup/settings.json:51 offers `side` choices `top`, `bottom`, `start`, `end`. place() in core/place.js handles only top, bottom, left and right (`FLIP` at line 1 and the branches at lines 23-25). With `start` or `end`, the panel is placed on the right and never flips, and data-side is set to `start` or `end`. Question: should `start` and `end` map to `left` and `right` (logical sides, so they follow the text direction), or be removed from the choices? Recommendation: map them, so a choice in the settings does what its name says. Give this to Marcos as a new issue if he OKs it.
4. Task 193 (Drawer audit, issue #1526) was still open when this audit was written. The README order puts it first. Hub should not merge this PR before #1526 is merged.
