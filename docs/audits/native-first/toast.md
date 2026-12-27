MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
# Native-HTML audit: Toast (and Alert)
Task: 184. Also checked on MDN (HTTP 200, 2026-12-24): https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog (read in part: the page was truncated, so only its verbatim text is used here), https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time, https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/template, https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat, https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role. Head: c031a31c6773bf21088d1d8c9add0466925e37c7 (master at the time of the audit). Date: 2026-12-24.

Not checked in a browser: nothing in this audit was run in Chromium. Every claim about how a browser draws or stacks an element is from the MDN text read above.

## Searched
Command: `grep -rn "Toast" core components styles markup | head -80` (`components/` does not exist on master, so its part returned an error; the task named `components/ui/toast.js`, which the source comments say task 164 removed. The search continued.)
```
ugrep: warning: components: No such file or directory
core/components.js:10:import { toastSI, setupToast } from './toasts';
core/components.js:94:define('toast', setupToast);
styles/components/toast.css:2:/* TOASTS (Toast in components/ui/toast.js). Colors live in colors.css. */
core/index.js:42:export { toastSI, Toasts } from './toasts';
core/toasts.js:74: * Toasts: the site's messages, a plain object that keeps them and shows them. Anyone adds one (toastSI.add) from
core/toasts.js:76: * (styles/components/toast.css: React's <Toast /> imports it, a plain page loads it). Only the
core/toasts.js:79:class Toasts extends Store {
core/toasts.js:154:const toastSI = new Toasts();
core/toasts.js:157: * The toast component (components/ui/toast.js, removed by task 164, the React Toast) in plain JS: its element mounts the stack (data-title,
core/toasts.js:161:const setupToast = (root) => {
core/toasts.js:174:export { toastSI, Toasts, setupToast };
styles/base/animations.css:33:/* TOAST FADE-IN (Toast in components/ui/toast.js). */
markup/settings.json:79:  "Toast": {"kind": "component", "admin": [], "settings": {"title": {"type": "text", "about": "Each toast's heading", "sanitize": "text"}, "maximum": {"type": "number", "about": "How many to keep", "sanitize": "number"}}, "markup": "browser only: nothing until a message arrives, so no case", "version": 1},
```

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/toasts.js`
```
11:const create = (tag, className, text) => {
23:const stackElement = () => {
30:const paintTone = (node, type) => {
38:const closeButton = (onClose) => {
43:  close.addEventListener('click', onClose);
48:const toastElement = (t, title, onClose) => {
64:const removeStale = (nodes, ids) => {
100:    this.list = this.list.filter(t => t.id !== id);
117:    this.#unsubscribe ??= this.subscribe(() => this.render());
118:    this.#timer ??= setInterval(() => this.render(), 60000);
137:    removeStale(this.#nodes, new Set(this.list.map(t => t.id)));
146:    const node = toastElement(t, this.title, () => this.remove(t.id));
153:// SI => Single Instance: one list for the whole site.
161:const setupToast = (root) => {
166:  const onClick = () => toastSI.add(trigger.dataset.message || 'Saved', trigger.dataset.tone || 'success');
167:  trigger?.addEventListener('click', onClick);
168:  return () => {
```
Lines without a match in that grep are covered by a row below (the `add`, `remove`, `mount`, `unmount`, `render` and `#node` methods, lines 89–150, and the teardown at 169–171).

Command: `grep -rn "Alert" core styles markup scripts --include=*.js --include=*.mjs --include=*.css --include=*.json | grep -v designs.gen`
```
styles/variants.css:3: * its own, on top of whatever it is (a Card, a Section, an Alert…). The theme's tokens only, nothing outside the item,
styles/tokens/colors.css:307:/* A link in text on a color fill (an Alert, a band): the fill's text color, underlined, since the page's link color
core/toasts.js:7:// Tones with a color (defaults.css): toastSI.add(msg, 'success') fills it like the React Alert with tone="success" (components/ui/alert.js, removed by task 142).
styles/tokens/defaults.css:232:  /* Mode shades: the fill behind text (bg-danger / bg-success / bg-info, current page or step, Alert; bg-primary,
styles/tokens/defaults.css:265:  /* The status fills a tint of the page, deep enough that the page's light text reads on them (an Alert's text). */
scripts/markup-renderers/overlays.mjs:176:// --- Alert (components/ui/alert.js, removed by task 142) -----------------------------------------------------------------------------------
scripts/markup-renderers/overlays.mjs:178:// Alert: a box in its tone's fill; role alert for danger, status for the rest. active false renders nothing (as the component does).
markup/variants.json:8:      "Alert",
markup/settings.json:4:  "Alert": {"kind": "component", "admin": [], "variants": ["ticket"], "settings": {"active": {"type": "boolean", "about": "false renders nothing", "default": true, "sanitize": "boolean"}, "tone": {"type": "text", "about": "*", "default": "primary", "sanitize": "text"}, "content": {"type": "content", "about": "*/", "sanitize": "html"}}, "version": 1},
```
Alert has no code in `core/` or `components/`. Its tone and role are written at build time by `scripts/markup-renderers/overlays.mjs:179–184` (the renderer writes `role="alert"` for `danger`, `role="status"` for the rest, and the class `bg-<tone>`). That is build output, not browser JS, so Alert gets no table rows.

Other files read (not JS): `styles/components/toast.css` (the box, its border and its header; no script), `styles/base/animations.css:33–34` (`.toast` fade-in, `@keyframes toast-in`), `styles/utilities.css:306` (`.z-toast { z-index: 1090 }`), `styles/tokens/colors.css:12–24` (the tone classes `.bg-primary`, `.bg-secondary`, `.bg-danger`, `.bg-success`, `.bg-info`), `docs/SUPPORT-MATRIX.md` (read in full: it lists Node, WordPress, PHP, browsers and widths, and no browser feature).

Other callers of the Toast code, found by `grep -rln "toastSI\|setupToast" core`: `core/browser.js:42` (`toastSI.mount()` in `start()`), `core/components.js:94` (`define('toast', setupToast)`).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| toasts.js:1–5 `import dayjs`, `dayjs.extend(relativeTime)` | Loads a date library and its relative-time plugin, for "2 minutes ago" | partly | `Intl.RelativeTimeFormat` with `numeric: 'auto'` (formats "1 day ago", and "yesterday" with `auto`; MDN, Baseline widely available) | unclear | The format is a browser API, but the timer and the text write stay JS (rows below). dayjs is also used by `core/calendar.js` and `core/clock.js`, so the library stays either way. See Changes 4. |
| toasts.js:11–20 `create(tag, className, text)`: `createElement`, `className`, `textContent` | Builds one element at runtime | no | none | — | A toast exists only after `toastSI.add()` (a JS call), so the browser must make its element then. `<template>` (MDN: its content "is not rendered" by default and is copied with `document.importNode`) still needs JS to copy it. |
| toasts.js:23–27 `stackElement()`: a `div` with classes `d-grid gap-xs w-max pe-none z-toast position-fixed bottom-0 end-0 pad` and `data-component="toasts"` | Creates the fixed stack in the bottom-right corner | partly | Static `<div>` in the page's markup (a page can hold the stack in HTML); `popover` (top layer, see Open for Marcos) | unclear | `mount()` moves it into `document.body` and attaches it (rows below), so JS still creates or moves it. |
| toasts.js:30–35 `paintTone(node, type)`: `node.style.backgroundColor` and `node.style.color` set inline | Fills a toast with its tone color, and sets its text color | partly | `class` attribute with a theme class (`bg-success`, `bg-danger`, `bg-info`, as the Alert markup does) | unclear | The class sets only the fill for `.bg-danger`, `.bg-success` and `.bg-info` (colors.css:18, 21, 24 set `background-color` only). The text color would need a class too. See Changes 1. |
| toasts.js:38–41 `close = create('button', 'btn-plain …')`, `close.type = 'button'`, `aria-label="Close"` | The close control, named for screen readers | yes | `<button type="button" aria-label="Close">` | unclear | None for the element itself. It is still created by JS (row above). |
| toasts.js:42 `close.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'` | Writes the icon as an HTML string | partly | `<i>` with `aria-hidden="true"` (native attribute) | unclear | The string is parsed by JS. No native change gains anything here: a `<template>` would still be copied by JS. |
| toasts.js:43 `close.addEventListener('click', onClose)` | A click calls `onClose`, which calls `this.remove(t.id)` | no | none checked. Invoker commands (`command`, `commandfor`) could hide an element, but not remove the toast from `toastSI.list` (state in JS). Not read on MDN in this audit. | — | The list is JS state (`Store`). The removal from it must run in JS. |
| toasts.js:48–51 `node = create('div', 'toast round shadow fs-sm pe-auto')`, `node.dataset.component = 'toast'` | Creates one toast's box | no | none | — | Runtime creation (row for `create()`). |
| toasts.js:51 `node.setAttribute('role', 'alert')` | Announces the toast to screen readers | yes | `role="alert"` (MDN alert role) | unclear | None. Kept. |
| toasts.js:52–53 `aria-live="assertive"`, `aria-atomic="true"` | Sets the live region values explicitly | yes | Already implied by `role="alert"`: MDN alert role says it is "equivalent to `aria-live="assertive"` and `aria-atomic="true"`" | unclear | None. These two attributes are redundant. See Changes 2. |
| toasts.js:56–59 header (`strong` title, `small` time, close button) and body (`div.pad` with `t.msg`) | Builds the toast's parts | no | none | — | The title and message come from runtime data, and each is put in its element by JS. |
| toasts.js:64–71 `removeStale(nodes, ids)`: loop over the `Map`, `node.remove()`, `nodes.delete(id)` | Removes the elements of toasts no longer in the list, and forgets them | no | none | — | The Map keeps which element is which toast; no HTML does that. |
| toasts.js:89–97 `add(msg, type)`: `++#next`, `list.push({ time: new Date() … })`, `list.shift()` at `maximum`, `emit()` | Adds a message, keeps only the newest `maximum` | no | none | — | This is the message state. |
| toasts.js:99–103 `remove(id)`: `filter`, `emit()` | Removes one message from the list | no | none | — | The state change. |
| toasts.js:112–121 `mount(parent, {title, maximum})`: `??=` the stack, `parent.append`, `subscribe`, `setInterval`, `render()` | Shows the stack in the page (once); later mounts move it | no | none | — | Attaching a runtime-created stack and subscribing to state are JS. |
| toasts.js:118 `setInterval(() => this.render(), 60000)` | Refreshes each toast's "2 minutes ago" every minute | no | none | — | No HTML element updates its own text over time. The `time` page read (MDN) describes only a static, machine-readable `datetime` value. |
| toasts.js:123–131 `unmount()`: `#unsubscribe?.()`, `clearInterval`, `el.remove()`, `nodes.clear()` | Teardown | no | none | — | Stopping timers and subscriptions is JS. |
| toasts.js:137–141 `render()`: `removeStale`, loop over `list`, `querySelector('small').textContent = dayjs(t.time).fromNow()` | Writes each toast's relative time into its `small` | partly | `<time datetime="…">` (MDN: its `datetime` attribute is "machine-readable"); the words are from `Intl.RelativeTimeFormat` | unclear | The element holds the time, but the text is still written by JS. See Changes 3 and 4. |
| toasts.js:145–150 `#node(t)`: `toastElement(t, title, () => this.remove(t.id))`, `this.#el.append(node)`, `this.#nodes.set(...)` | Draws a new toast into the stack and remembers it | no | none | — | Runtime append and state. |
| toasts.js:161–164 `setupToast(root)`: `root.dataset.title`, `Number(root.dataset.maximum) \|\| undefined`, `toastSI.mount(...)` | Reads the stack's settings from its data attributes | no | none | — | HTML cannot turn an attribute string into a typed option (`Number()`, `\|\|`). This is the Toast setting `maximum` (markup/settings.json:79). |
| toasts.js:165–167 `trigger = root.querySelector('[data-name="show-toast"]')`, `addEventListener('click', onClick)`, `onClick` calls `toastSI.add(dataset.message, dataset.tone)` | The demo "Show toast" button adds a message | no | none | — | Adding to `toastSI` is a JS call; no native element calls a JS store. |
| toasts.js:168–171 teardown: `removeEventListener`, `toastSI.unmount()` | Removes the button's listener, unmounts the stack | no | none | — | Teardown is JS. |
| components.js:94 `define('toast', setupToast)` (not in toasts.js) | Registers the setup for `data-component="toast"` | no | none | — | The markup engine's `define` runs the setup per element; that is JS. |
| browser.js:42 `toastSI.mount()` in `start()` (not in toasts.js) | Mounts the stack once per page | no | none | — | Same as `mount()` above. |
| Alert: no rows | No browser JS. Its tone and `role` are written at build time (`scripts/markup-renderers/overlays.mjs:179–184`) | yes (already) | `role` attribute (`alert` for danger, `status` for the rest) and the `bg-<tone>` class | unclear | None. Already native. No change. |

Not JS, not rows: the CSS in `styles/components/toast.css`, the fade-in `animations.css:33–34`, and `.z-toast` (`utilities.css:306`).

## Changes
1. `core/toasts.js:30–35` (`paintTone`): sets `style.backgroundColor` and `style.color` inline → puts the tone's class on the node (`bg-<tone>`, the class the Alert markup uses at `overlays.mjs:184`). **Not a straight swap:** `.bg-danger`, `.bg-success` and `.bg-info` set only `background-color` (colors.css:18, 21, 24), so the text color `--success-mode-text` etc. would need a theme class first. That class is a marccent-theme `ticket`, not a change in this audit. Also check that each of the five tones (`TONES` at toasts.js:8) has its class. `bg-primary` and `bg-secondary` set `color` too (colors.css:12, 15).
2. `core/toasts.js:52–53` (`toastElement`): `aria-live="assertive"` and `aria-atomic="true"` → delete both lines. `role="alert"` (line 51) already gives those values (MDN alert role).
3. `core/toasts.js:57` and `:140` (`create('small')` and `small.textContent`): `small` → `time`, with `datetime` set to the ISO string of `t.time` (`t.time.toISOString()`). The text stays JS. Changes the element only.
4. `core/toasts.js:1–5` and `:140` (`dayjs(t.time).fromNow()`): → `Intl.RelativeTimeFormat` with `numeric: 'auto'`. This removes dayjs's relative-time plugin from the toast only (dayjs stays, since `core/calendar.js` and `core/clock.js` use it). The wording changes ("yesterday", "2 minutes ago" from the browser's locale data instead of dayjs's English). **Needs Marcos's OK:** it changes the words users see.

## JS still needed
- `core/toasts.js:11–20`, `48–61`, `145–150`: creating each toast's element and its parts. Native cannot: toasts are created by `toastSI.add()` at runtime, and the browser has no element for a runtime message.
- `core/toasts.js:89–103`, `137–141`: the message list (`add`, `remove`, `maximum`) and its render. Native cannot: this is the page's state.
- `core/toasts.js:64–71`: removing elements of dropped toasts. Native cannot: the Map of toast id → element is JS.
- `core/toasts.js:43`, `167`: the close button's click and the Show toast click. Native cannot update `toastSI.list`.
- `core/toasts.js:112–131`, `168–171`: mounting, unmounting, subscribing and the teardown. Native cannot: there is no HTML element for "subscribe to a store".
- `core/toasts.js:118`, `124–126`: the one-minute timer. Native cannot: no HTML element refreshes its own text (MDN `time` read: a static value).
- `core/toasts.js:137–141`: the relative-time text. Native cannot: `<time>` holds the time, not the words. Stays until Change 3 and Change 4 are decided.
- `core/toasts.js:161–164`: reading `data-title` and `data-maximum` into typed options. Native cannot convert attribute strings to numbers or defaults.
- `core/components.js:94`, `core/browser.js:42`: registering the setup and mounting it. Native cannot: this is the markup engine's JS.

## Open for Marcos
- **support: unclear** (the rows marked `unclear` above): `button` with `type` and `aria-label`; `role="alert"`; `aria-live` and `aria-atomic` (implied); `<time datetime>`; `Intl.RelativeTimeFormat`; the static `<div>` stack; `popover`. SUPPORT-MATRIX (docs/SUPPORT-MATRIX.md, read in full) lists no browser features, and its browser promise is still open (Q1, "Chromium only" until Marcos decides). Hub must send these, and no answer is decided here.
- **Change 4** removes the words' library use for toasts, and changes the wording. Yes or no?
- **Stack layer (not a change yet):** the stack has `z-toast` (`utilities.css:306`, z-index 1090). MDN's dialog page (read in part) says a dialog is "added to the top layer", and the Popover API page says `showPopover()` "adds the element … to the top layer". Top-layer content sits above z-index content, so a toast shown while a Modal is open (`core/components.js:127`, `el.showModal()`) may be drawn under the modal. This is inferred from the MDN text, not checked in a browser. The fix would be the stack as `popover="manual"` shown with `showPopover()` (still JS, so this is partly native). Yes, no, or later?
