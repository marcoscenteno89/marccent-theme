# Native-HTML audit: Toast (and Alert)
MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
Task: 184. Head: 5ad812914358b1196a9930452d3613d793c87c03 (master at the time of the read). Date: 2026-12-29.

MDN pages also checked (read through a web-fetch agent; the `<dialog>` page was read in part, its first 39,916 of 71,346 characters):
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
- https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time

MDN page also checked: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat

Not checked in a browser: nothing in this audit was run in Chromium. Every claim about how a browser draws or layers an element comes from the MDN text, or is marked as inferred.

Files read (not changed): `core/toasts.js` (Toast and Alert share it), the Toast entry in `markup/settings.json`, `styles/components/toast.css`, `docs/SUPPORT-MATRIX.md`.
Not read: `core/icon-button.js` (the close button's helper), `core/store.js` (the base class `Toasts` extends), `tests/e2e/toast.spec.mjs`.

## Searched

Step 2 grep (JS functions, handlers and timers in `core/toasts.js`):
```
$ grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/toasts.js
13:const stackElement = () => {
20:const closeButton = (onClose) => iconButton({ icon: 'xmark', label: 'Close', className: 'btn-plain col-center round icon-sm opacity-50 hover-opaque', onClick: onClose });
23:const toastElement = (t, title, onClose) => {
42:const removeStale = (nodes, ids) => {
78:    this.list = this.list.filter(t => t.id !== id);
95:    this.#unsubscribe ??= this.subscribe(() => this.render());
96:    this.#timer ??= setInterval(() => this.render(), 60000);
115:    removeStale(this.#nodes, new Set(this.list.map(t => t.id)));
124:    const node = toastElement(t, this.title, () => this.remove(t.id));
131:// SI => Single Instance: one list for the whole site.
139:const setupToast = (root) => {
144:  const onClick = () => toastSI.add(trigger.dataset.message || 'Saved', trigger.dataset.tone || 'success');
145:  trigger?.addEventListener('click', onClick);
146:  return () => {
```

Task's Files grep (`grep -rn "Toast" core components styles markup | head -80`; `components/` is not in the repo, its search returned nothing for it):
```
$ grep -rn "Toast" core components styles markup | head -80
core/components.js:14:import { toastSI, setupToast } from './toasts';
core/components.js:98:define('toast', setupToast);
core/toasts.js:52: * Toasts: the site's messages, a plain object that keeps them and shows them. Anyone adds one (toastSI.add) from
core/toasts.js:54: * (styles/components/toast.css: React's <Toast /> imports it, a plain page loads it). Only the
core/toasts.js:57:class Toasts extends Store {
core/toasts.js:132:const toastSI = new Toasts();
core/toasts.js:135: * The toast component (components/ui/toast.js, removed by task 164, the React Toast) in plain JS: its element mounts the stack (data-title,
core/toasts.js:139:const setupToast = (root) => {
core/toasts.js:152:export { toastSI, Toasts, setupToast };
core/index.js:44:export { toastSI, Toasts } from './toasts';
styles/components/toast.css:2:/* TOASTS (Toast in components/ui/toast.js). Colors live in colors.css. */
styles/base/animations.css:33:/* TOAST FADE-IN (Toast in components/ui/toast.js). */
markup/settings.json:79:  "Toast": {"kind": "component", "admin": [], "settings": {"title": {"type": "text", "about": "Each toast's heading", "sanitize": "text"}, "maximum": {"type": "number", "about": "How many to keep", "sanitize": "number"}}, "markup": "browser only: nothing until a message arrives, so no case", "version": 1},
```

Notes on the search:
- `components/ui/toast.js` and `components/ui/alert.js` are named in comments only. Both were removed (tasks 142 and 164), so the files do not exist. Written here as "not on master".
- No `Alert` code exists in `core`, `components`, `styles` or `markup` (`grep -rn "Alert"` finds only comments). The one-file claim "Toast and Alert share it" therefore rests on the comment in `core/toasts.js:9` and `:29`, not on code.
- `core/browser.js:42` calls `toastSI.mount()` from `start()`, and `core/browser.js` and `core/theme-view.js` call `toastSI.add()`. These hits are outside the grep scope in the task, found by reading `core/toasts.js` imports, and were not part of the table.

Not JS (the grep hits that are comments, class declarations, exports or imports, or plain markup strings): `core/toasts.js:52, 54, 57, 131, 132, 135, 152`; `core/components.js:14, 98`; `core/index.js:44`; `styles/components/toast.css:2`; `styles/base/animations.css:33`; `markup/settings.json:79` (no JS: the Toast entry is a settings record with `"markup": "browser only: nothing until a message arrives, so no case"`).

## Table

`Native?`: `yes` = native does it fully; `partly` = native does part, JS does the rest; `no` = native cannot do it. Support answers: every `yes` or `partly` row says `support: unclear`, because `docs/SUPPORT-MATRIX.md` lists no browser feature. Its Part 2 Q1 (which browsers are promised) is still open, and it names only Chromium as tested. So no feature below is confirmed as supported; each goes to Marcos.

| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/toasts.js:13-17 `stackElement` | Creates the stack `div` (classes, `data-component="toasts"`) | no | none | n/a | The stack is made at mount time from the store. No element creates itself from data. |
| core/toasts.js:23-27 `toastElement` | Creates each toast `div` (classes, `data-component="toast"`) | no | none | n/a | Toasts are added and removed while the page runs (rule 13.2). |
| core/toasts.js:26-28 `role`, `aria-live`, `aria-atomic` | Sets `role="alert"`, `aria-live="assertive"`, `aria-atomic="true"` | partly | `role="alert"` (MDN: equal to `aria-live="assertive"` plus `aria-atomic="true"`). The two explicit lines repeat what the role already gives. | support: unclear | The element still has to be made by JS (see the row above). |
| core/toasts.js:29-32 tone class | Adds `bg-<type>` when the type is in `TONES` | partly | `data-*` attribute (`data-tone`) with a CSS attribute selector, instead of a class built in JS. This is CSS, not an HTML element. | support: unclear | The `TONES` whitelist and its fallback (no class for an unknown type) are JS. CSS can only match listed values. |
| core/toasts.js:34-37 header (`strong`, `small`, close button) | Builds the header with the title, a time `small` and the close button | no | none | n/a | Built at runtime, same as the toast. |
| core/toasts.js:37 message text | Puts `t.msg` in a `div` with `text-break` | no | none | n/a | The message is data that arrives at runtime. |
| core/toasts.js:20 `closeButton` (its `onClick`) | Calls `onClose` when clicked | partly | `popovertarget` and `popovertargetaction="hide"` on the close button hide the element with no handler. Native HTML can hide the element. It cannot remove the toast from the store. | support: unclear | The list entry is removed in JS (`remove`, row below). The button is an `iconButton` in `core/icon-button.js`, not read here. |
| core/toasts.js:69-75 `add` | Pushes `{id, time, type, msg}`, drops the oldest past `maximum`, emits | no | none | n/a | State of the list. |
| core/toasts.js:78-81 `remove` | Filters the list by id, emits | no | none | n/a | State of the list. |
| core/toasts.js:42-49 `removeStale` (line 115 caller) | Removes the nodes of toasts that are no longer in the list | no | none | n/a | Keeps the Map of nodes in step with the list. |
| core/toasts.js:95 `subscribe(render)` | Re-renders after every change | no | none | n/a | Store pattern (`core/store.js`). |
| core/toasts.js:96 `setInterval(render, 60000)` | Re-renders each minute so "2 minutes ago" stays right | no | none | n/a | No HTML element refreshes its own text on a timer (inferred: the `<time>` page read does not say the browser changes text). |
| core/toasts.js:101-109 `unmount` | Clears the timer and the subscription, removes the stack, empties the Map | no | none | n/a | Teardown is JS. |
| core/toasts.js:111-120 `render` (line 118) | Sets the `small` text to `dayjs(t.time).fromNow()` | partly | `<time datetime="ISO">`: the `datetime` attribute is machine-readable (MDN). The words are still written by JS, from the gap it computes (`Intl.RelativeTimeFormat` formats the words but not the gap; see the dayjs row). | support: unclear | Native cannot compute the gap or write the words. |
| core/toasts.js:123-128 `#node` | Makes a toast's element, appends it, records it in the Map | no | none | n/a | Same as the toast element. |
| core/toasts.js:84-99 `mount` | Creates and appends the stack, subscribes, starts the timer, renders | no | none | n/a | Mounting into `document.body` is a DOM write that depends on the page. |
| core/toasts.js:139-141 read `data-title`, `data-maximum` | Reads the mount options from the element's data attributes | partly | `data-*` attributes (native HTML) hold the options. JS still reads them. | support: unclear | Reading an attribute into an option is JS. |
| core/toasts.js:142 `toastSI.mount(document.body, …)` | Mounts the stack when the component is set up | no | none | n/a | Setup is JS. |
| core/toasts.js:143, 144, 145 trigger `click` | Adds a toast with the button's `data-message` (default "Saved") and `data-tone` (default "success") | no | none | n/a | A click can only add to the list through JS. The button itself is a native `<button>` (via the Show toast markup, not read here). |
| core/toasts.js:146-149 teardown | Removes the click listener, unmounts | no | none | n/a | Cleanup is JS. |
| core/toasts.js:1-7 imports, `dayjs.extend(relativeTime)` | Loads dayjs and its relative-time plugin | partly | `Intl.RelativeTimeFormat` (MDN: `format(value, unit)` "according to the locale and formatting options"; `numeric: "auto"` gives words such as "yesterday", per its example). It does not compute the gap between two dates, so the difference still needs JS. | support: unclear (MDN: "Widely available" since September 2020; not in SUPPORT-MATRIX) | The gap between `t.time` and now is computed in JS. dayjs is also used elsewhere (`core/calendar.js`, `core/clock.js`, per the prior audit, not re-checked here). |

## Changes
Each change is only listed. None is made in this task (rule: AGENTS.md, "Do only what was asked").
- `core/toasts.js:26-28`: sets `aria-live` and `aria-atomic` next to `role="alert"` → keep only `role="alert"`, since the role gives both values (MDN). Support: unclear.
- `core/toasts.js:118` and `:102-104` (the `small` time element): `<small>` → `<time>`, with `datetime` set once from `t.time` (ISO). The text stays JS, filled each minute. Rule 13.4 (Dates). Support: unclear.
- `core/toasts.js:20` and `:124` (close): the button gets `popovertarget` and `popovertargetaction="hide"` so the element hides with no handler, and the list removal stays in `remove`. Only worth it if the toast becomes a popover (not decided here). Support: unclear.
- `core/toasts.js:29-32` (tone class): `bg-<type>` set in JS → a `data-tone` attribute and CSS attribute selectors in `styles/components/toast.css`, so the JS only writes the attribute. This also changes the Alert's classes (comment at `core/toasts.js:29`), so it needs Marcos's OK. Support: unclear.
- `core/toasts.js:9`, `:29`, `:135`; `styles/components/toast.css:2`; `styles/base/animations.css:33`: comments name `components/ui/toast.js`, `components/ui/alert.js` and React's `<Toast />`, which were removed (tasks 142 and 164). A comment-only cleanup, listed so Marcos sees it. Not native HTML.

## JS still needed
- `core/toasts.js:69-81`: the list of toasts, its maximum and removal. Native has no list of messages. Reason: state.
- `core/toasts.js:13-49, 111-128`: making, appending and removing the stack and each toast element from the list. Reason: the elements are made while the page runs (rule 13.2).
- `core/toasts.js:95-109`: subscription, the 60-second timer and teardown. Reason: no HTML element refreshes itself on a timer.
- `core/toasts.js:118`: the relative time text ("2 minutes ago"). Reason: native gives `<time datetime>` (the machine value) but not the words. Candidate: `Intl.RelativeTimeFormat`, not yet checked on MDN.
- `core/toasts.js:139-149`: reading the data attributes, mounting into `document.body`, the trigger's click listener. Reason: setup and the click that adds a message go through the store.
- `core/toasts.js:1-7`: dayjs and its relative-time plugin. Reason: no native relative-time text.

## Open for Marcos
- Support, all `support: unclear`, because `docs/SUPPORT-MATRIX.md` lists no browser feature and Q1 (which browsers are promised) is still open: (a) the `popover` attribute, `popovertarget` and `popovertargetaction="hide"` (MDN: Baseline 2025); (b) `role="alert"`'s implied `aria-live` and `aria-atomic` (MDN ARIA page); (c) `data-*` with CSS attribute selectors for the tone; (d) `<time datetime>`; (e) `Intl.RelativeTimeFormat` (MDN read; its support is "Widely available", not in SUPPORT-MATRIX); (f) `data-*` attributes read by setup.
- Whether dayjs stays. It computes the gap that `Intl.RelativeTimeFormat` cannot. Marcos decides whether the "2 minutes ago" text is worth the library.
- Whether the close button should hide through `popovertarget` (needs the toast to be a popover, which is a bigger change, and is not decided here).
- Stack layer, not yet a change: `.z-toast` is `z-index: 1090` (`styles/utilities.css:306`). MDN's Popover API page says `showPopover()` puts the element in the top layer, and the dialog page says `showModal()` does the same. The Modal opens with `el.showModal()` (`core/components.js:131`). A toast shown while a Modal is open may then be drawn under it, because top-layer content sits above any z-index. This is inferred from the MDN text and not checked in a browser. Fix options: keep the stack as is, or make it `popover="manual"` shown with `showPopover()` (still partly JS). Marcos decides, and the check is a browser run.

## Replaces the earlier audit on master
`docs/audits/native-first/toast.md` on master (commit c031a31c, dated 2026-12-24) audited an older `core/toasts.js` (its lines were 1–171, with `paintTone` and an inline `create()` helper). The current code's close button is an `iconButton` (`core/toasts.js:20`), not the `create()` helper that the older audit read. Its findings that still hold are carried here: the `Intl.RelativeTimeFormat` candidate, the top-layer question, and the `role="alert"` redundancy. Its `paintTone` row no longer applies to the current code.
