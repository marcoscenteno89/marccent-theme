MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
# Native-HTML audit: Popover
Task: 194. Head: 8a1749737ffc20f2df679eaa2d4f64e6c01a1505 (master at the time of the audit). Date: 2026-12-29.

Other MDN pages: none read in this run. The Popover API page was read with a fetch (HTTP 200, last modified Dec 10, 2026 per the page). Its text covers the `popover` values (`auto`, `hint`, `manual`), `showPopover()`/`hidePopover()`, `popovertarget` and `popovertargetaction`, and the `beforetoggle` and `toggle` events (`ToggleEvent`). It does not say which keys or clicks light-dismiss each value, and it does not say whether `popovertarget` gives an implicit anchor for CSS anchor positioning. Those two points are marked "not verified" below. The compatibility table was not in the extracted text. The page's badge reads "Baseline 2025, newly available".

Not checked in this run (no MDN page read for them): the `button#popovertarget` reference, `position-area`, `position-try-fallbacks`, and anchor positioning. The rows that name them are inferred from their names and from the code, and must be checked before any change.

## Searched
Command: `grep -rn "Popover" core components styles markup | head -80` (run on master at 8a174973; `components/` holds only `canvas/`)
```
core/components.js:74:    if (band && !button.checkVisibility()) return panel.matches(':popover-open') && panel.hidePopover();
core/components.js:117:// Popover: the panel beside its button (popovertarget naming it); the browser opens and closes it.
core/tooltip.js:18:    tip.showPopover();
core/tooltip.js:22:  const hide = (wait) => { clearTimeout(timer); timer = setTimeout(() => isOpen() && tip.hidePopover(), wait); };
core/tooltip.js:30:    [ document, 'keydown', (e) => e.key === 'Escape' && isOpen() && tip.hidePopover() ],
styles/components/popover.css:2:/* FLOATING BOXES (Tooltip, LinkPreview, Popover in popover.js (React, removed by task 131)). Native popovers, placed by script
markup/settings.json:51:  "Popover": {"kind": "component", "admin": [], "settings": {"content": {"type": "content", "about": "*", "sanitize": "html", "validate": "required"}, "label": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "side": {"type": "text", "about": "*", "default": "bottom", "choices": ["top", "bottom", "start", "end"], "sanitize": "class"}}, "version": 1},
```

Files named in the task: `core/components.js` (the define is at line 118; the task's "popover define" is this one), `core/tooltip.js`, the Popover entry in `markup/settings.json` (line 51), `styles/components/popover.css`, `docs/SUPPORT-MATRIX.md`. All exist on master. The task's path `audits/native-first/popover.md` is written here as `docs/audits/native-first/popover.md`, the path the README and the task file use. The file named "popover.js" in the comments does not exist on master (it was removed by task 131). Placement is done by `core/place.js`, which the grep above does not match (its name has no "Popover"). It is searched below.

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/place.js`
```
13:const place = (el, anchor, side = 'top', gap = 8) => {
39:const keepPlaced = (el, anchor, side = 'top') => {
40:  const update = () => {
46:  const toggled = (e) => {
53:  el.addEventListener('toggle', toggled);
54:  window.addEventListener('scroll', update, { capture: true, passive: true });
55:  window.addEventListener('resize', update);
56:  return () => {
```

Command: `sed -n 118,121p core/components.js | grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>"`
```
1:define('popover', (panel) => {
3:  return button ? keepPlaced(panel, () => button, panel.dataset.placement || 'bottom') : undefined;
```

Lowercase `popover` hits in `core/` and `styles/` that are not in the grep above, read for this audit: `core/make.js:40,46` (makes the Toggle button's panel, `popover: 'auto'`, the Toggle button's audit), `core/expand.js:5-6` (comment only), `core/palette-swatches.js:52` (comment only), `styles/components/button.css:125-147` (ToggleButton's panel). These are not Popover's. The `toggle-panel` define that uses `hidePopover` (`core/components.js:74`) is in the list above; it belongs to the Toggle button, not to Popover, and has a row below because the grep matched it.

Not JS, read and kept as is: `popover.css:21` `.float:not([data-side]) { visibility: hidden; }` hides the panel until JS places it. The `popover="auto"` panel closes on Escape and on an outside click, and the `popovertarget` button opens and closes it. Both are done by the browser; no script is written for them (the comment at `core/components.js:117` says so). `core/place.js` does not move focus. The Popover define does not move focus either. Whether `auto` light-dismiss covers Escape and outside clicks was not confirmed on the MDN page read; the claim rests on `core/components.js:117` and `markup/reference.json` (Popover case, `popover="auto"`), and is treated as the current behavior.

Also read: `scripts/markup-renderers/overlays.mjs:178-185` (the server markup for Popover: `popovertarget="id-1"`, `popover="auto"`, `data-placement`, the side defaulting to `bottom`) and `lib/helpers.js:6,40-47` (`FLIP`, `bestSide`).

## Table
Rows marked "other" are not Popover's. They are listed because the grep matched them, and their audit is the one for the owning component.

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/components.js:119 `querySelector([popovertarget="<id>"])` | Finds the button that opens the panel, to use as the placement anchor | yes | `popovertarget` on the button (the MDN page names it; the implicit anchor for CSS anchor positioning is not verified) | support: unclear | Not needed if the anchor is named in CSS |
| core/components.js:120 `keepPlaced(panel, () => button, data-placement or 'bottom')` | Wires placement for this panel, on its side | partly | `position-area` for the side and centering on the anchor (not checked on MDN in this run) | support: unclear | The side names `start` and `end` (markup/settings.json:51) are not sides place() knows. See Open for Marcos, item 3 |
| core/place.js:14-18 `getBoundingClientRect`, `offsetWidth`, `offsetHeight`, `clientWidth`, `clientHeight` | Measures the anchor, the panel and the window | partly | Anchor positioning measures the anchor itself (not checked on MDN in this run) | support: unclear | Needed while place() runs |
| core/place.js:19-21 flip rule (`bestSide`, lib/helpers.js:40-47) | Uses the opposite side when the asked side has less room than `need` and the opposite side has more | partly | `position-try-fallbacks` (not checked on MDN in this run) | support: unclear | Not the same rule. A fallback list is tried in order; `bestSide` compares the room on both sides. Not verified that a fallback list can match this rule |
| core/place.js:22-24 centering and the side offset (`gap`) | Computes x and y from the anchor's rectangle | partly | `position-area` centers on the anchor; `margin` for the gap (not checked on MDN in this run) | support: unclear | Needed while the rule in the row above is in JS |
| core/place.js:25-26 `clamp` to `EDGE` (8px) from the window edges | Keeps the panel inside the window | no | None found in the pages read. Not verified beyond them | n/a | No native clamp to a fixed inset was found. Marcos decides (Open for Marcos, item 2) |
| core/place.js:27-28 `el.style.left`, `el.style.top` | Writes the position | partly | Anchor positioning writes the position (not checked on MDN in this run) | support: unclear | Needed while place() does the placement |
| core/place.js:29 `el.dataset.side = side` | Writes the side it took, for the CSS slide (popover.css:24-28) | no | None found. The MDN page read does not say which fallback the browser chose, and the page cannot read it | n/a | The CSS slide needs `data-side`. Native cannot give it to CSS in the pages read |
| core/place.js:40-44 `update()` (only while `:popover-open`) | Re-places the panel while it is open | yes | Anchor positioning keeps the panel on its anchor (not verified: no MDN page read for it in this run) | support: unclear | Not needed if the anchor is native |
| core/place.js:46-51 `toggled(e)`: place on `newState === 'open'`, else delete `data-side` | Places on open; clears the side on close | partly | `toggle` event (MDN: fires after the state changes, `ToggleEvent`, `newState`). The place and clear steps are JS | support: unclear | Clearing `data-side` stays while `data-side` is written |
| core/place.js:53 `el.addEventListener('toggle', toggled)` | Hooks `toggled` | partly | Same as the row above | support: unclear | Goes with the row above |
| core/place.js:54 `window.addEventListener('scroll', update, { capture: true, passive: true })` | Re-places the panel on any scroll | yes | Anchor positioning follows the anchor on scroll (not verified: no MDN page read for it in this run) | support: unclear | Not needed if the anchor is native |
| core/place.js:55 `window.addEventListener('resize', update)` | Re-places the panel on resize | yes | Same as the row above | support: unclear | Not needed if the anchor is native |
| core/place.js:56-60 returned stop function (removes the three listeners) | Removes the listeners when the component is removed | yes | Goes with the listeners above | support: unclear | Goes with the listeners above |
| core/components.js:74 `panel.hidePopover()` (other: Toggle button's `toggle-panel`) | Closes an open toggle panel once its folded button hides | no | None found that closes a popover when its button is hidden (not checked on MDN in this run) | n/a | Belongs to the Toggle button's audit (not yet written). Listed because the grep matched it |
| core/tooltip.js:18 `tip.showPopover()` (other: Tooltip, task 195) | Opens the tooltip from its trigger's focus or pointer timers | no | None found. The MDN page read does not list a hover or focus trigger (inferred: the Popover API is opened by script or by `popovertarget`) | n/a | Owned by the Tooltip audit (task 195). Listed because the grep matched it |
| core/tooltip.js:22 `tip.hidePopover()` in a timer (other: Tooltip) | Hides the tooltip after a delay | no | None found. The MDN page read does not list a hide delay (inferred) | n/a | Owned by task 195 |
| core/tooltip.js:30 Escape `keydown` on `document` → `tip.hidePopover()` (other: Tooltip) | Hides the tooltip on Escape | partly | `popover="auto"` is said by this audit's notes to close on Escape, but the MDN page read does not state it (not verified). Tooltip uses `popover="manual"` (markup/reference.json), so Escape is JS for it | support: unclear | Owned by task 195 |

## Changes
- core/components.js:118-121 `define('popover', …)`: now finds the button and calls keepPlaced. Replacement: the anchor is named in CSS, and `.float` sets `position-area` from `data-placement` (and `position-try-fallbacks` for a flip). The define can go once all placement is in CSS. Blocked by Open for Marcos, item 2 (the clamp and the side the browser chose).
- core/place.js:13-30 `place()`: now measures, flips, centers, clamps and writes left, top and data-side. Replacement: `position-area` + `margin` + `position-try-fallbacks` in CSS, for the parts a fallback list covers. The clamp and `data-side` stay in JS until Marcos decides (Open for Marcos, item 2).
- core/place.js:39-61 `keepPlaced()`: now re-places on scroll and resize, and on toggle. Replacement: none needed if the anchor follows the button natively. Check in a browser before any change (the anchor rows are not verified).
- styles/components/popover.css:21 `.float:not([data-side]) { visibility: hidden; }`: now hides the panel until JS places it. Replacement: none needed once the CSS places it before the first paint. This rule is `.float`, shared with Tooltip, so the Tooltip audit (task 195) must agree.
- styles/components/popover.css:24-28 slide animation on `data-side`: no change until the side the browser chose can be read (Open for Marcos, item 2).
- styles/components/popover.css:2 comment names "popover.js (React, removed by task 131)" as a user of this file. That file does not exist on master. Replacement: a comment that names only what exists. Cleanup, not a behavior change.
- core/place.js is shared with core/tooltip.js (lines 19, 34). Any change to place.js is a change to Tooltip too.

## JS still needed
- core/place.js:19-26: the flip rule (room on both sides), the centering, and the clamp to 8px from the window edges. Native cannot (as far as the MDN page read shows): a fallback list is tried in order, and no clamp to a fixed inset was found. Marcos decides (Open for Marcos, item 2).
- core/place.js:29: `data-side`. Native cannot: the MDN page read does not expose the chosen fallback to the page. The CSS slide (popover.css:24-28) depends on it.
- core/place.js:46-51: clearing `data-side` on close. Needed only while `data-side` is written.
- core/components.js:120: the keepPlaced call. Needed only while the JS above remains.

## Open for Marcos
1. support: unclear, not decided here. SUPPORT-MATRIX.md lists no browser features. Part 1 names only the test browser (Chromium) and the Node, PHP and WordPress versions. Part 2, Q1 (which browsers are promised) is marked as accepted with option B on 2026-12-11, but the matrix is a PROPOSAL, and the Code task that adds the browsers (issue #744) is not merged. So `popovertarget`, the `popover` attribute, `beforetoggle` and `toggle` (already used by this component), and the anchor positioning features (`position-area`, `position-try-fallbacks`, and the anchor the `popovertarget` gives, if any) have no answer in the matrix. Decision needed: whether the matrix lists these features, so these rows can be decided.
2. Decision needed: the clamp to the window edge (place.js:25-26) and the side the browser chose, which the slide animation uses (place.js:29, popover.css:24-28). Keep them in JS, or accept the browser's own fit and drop the slide? The MDN page read does not settle either point.
3. Bug, not fixed here (this audit changes no code). markup/settings.json:51 offers `side` choices `top`, `bottom`, `start`, `end`. place() handles only `top`, `bottom`, `left` and `right` (FLIP in lib/helpers.js:6; the branches at place.js:22-23). Read from the code, not run in a browser: with `start` or `end`, `bestSide` returns the side unchanged (`room[side]` is undefined, so the comparison is false), the panel is placed on the right (the `else` branch), and `data-side` is set to `start` or `end`, which popover.css has no rule for, so there is no slide. Question: should `start` and `end` map to `left` and `right` (logical sides, so they follow the text direction), or be removed from the choices? Recommendation: map them, so a choice in the settings does what its name says. Give this to Marcos as a new issue if he OKs it.
4. Task 193 (Drawer audit) is on master (docs/audits/native-first/drawer.md), so the blocker is met for this audit. This is not checked against the merge status of PR/issue #1526.
