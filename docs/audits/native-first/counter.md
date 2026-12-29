MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/output
# Native-HTML audit: Counter
Task: 187. Issue: #1729. Head: f8a3d1b2892c7e0384ec1faa02045f503a205c12. Date: 2026-12-29. Other MDN pages used: `Element/time`, `Element/button` (for `command` and `commandfor`), `Web/API/Performance/now`, `Web/Accessibility/ARIA/Reference/Attributes/aria-pressed`. All returned HTTP 200 with no redirect. Read through the web-fetch tool; the MDN compatibility tables did not load, so per-browser support was not read.

Blocker note: task 187 is "Blocked by: task 186". Task 186's audit (`docs/audits/native-first/file-drop.md`) is on branch `origin/agentq/issue-1728` (commit 3ca45797) and is not on master, so the merge order is not met. This audit reads only Counter's files, not task 186's, so it was written on this branch from master.

Path notes: the task names `audits/native-first/counter.md` and `tasks/templates/native-audit.md`. The repo has them under `docs/`, so this file is `docs/audits/native-first/counter.md`. `docs/audits/native-first/counter.md` already existed on master (a Task 187 audit dated 2026-12-24, head 31130e3). This audit replaces it.

## Searched
Command: `grep -rn "Counter" core components styles markup | head -80`
```
core/components.js:193:// Counter, and a Stopwatch with its own Start / Stop (core/counter.js).
core/components.js:194:defineLazy('counter', () => import('./counter').then(({ setupCounter }) => setupCounter));
core/counter.js:5: * Counter and Stopwatch (components/ui/counter.js) in plain JS.
core/counter.js:7: * Counter: <small data-component="counter"> with its time in a <span>, 00:00:00.00. While the element has data-active
core/counter.js:15:// Splits milliseconds into the zero-padded parts Counter shows and reports (tos = hundredths).
core/counter.js:26: * setupCounter: the Counter's setup. Time is read from the clock (Date.now), not counted in ticks, so it stays exact
core/counter.js:31:const setupCounter = (el) => {
core/counter.js:93:export { setupCounter, setupStopwatch };
markup/settings.json:22:  "Counter": {"kind": "component", "admin": [], "settings": {"active": {"type": "boolean", "sanitize": "boolean", "about": "Runs while true; false stops it, reports the time and resets it"}, "controls": {"type": "boolean", "about": "Its own Start / Stop button and the last time (a stopwatch)", "sanitize": "boolean"}}, "version": 2},
```
Not in that output, but found by the search of the whole repo (task "Files" list): `components/` does not exist on master (`components/ui/counter.js` is named in the comment at `core/counter.js:5` and does not exist). `styles/components/counter.css` does not exist. Counter's look comes from `styles/components/button.css` (the Button the stopwatch uses) and `styles/utilities.css` (`.nums-tabular` at line 156, `.opacity-75` at line 49).

Also found with `grep -rn "Counter\|counter"` on the Counter files: `markup/reference.json:1086-1100` (the `counter` examples, "stopped" and "with its own controls (a stopwatch)"), and `scripts/markup-renderers/data.mjs:157-163` (the renderer that builds the same markup; a second place to change with the markup).

Command: `grep -n -E 'addEventListener|setTimeout|setInterval|function |=>' core/counter.js`
```
16:const pad = (n) => String(n).padStart(2, '0');
17:const splitTime = (ms) => ({
23:const format = (t) => `${t.hour}:${t.minute}:${t.second}.${t.tos}`;
27: * when the browser slows timers (background tabs). Returns a function that stops it.
29: * @returns {() => void}
31:const setupCounter = (el) => {
34:  const show = (ms) => { readout.textContent = format(splitTime(ms)); };
37:  const start = () => {
41:    timer = setInterval(() => show(Date.now() - started), 50);
43:  const stop = () => {
51:  const watch = new MutationObserver(() => (el.hasAttribute('data-active') ? start() : stop()));
60:const paint = (button, running) => {
69: * @returns {() => void | undefined}
71:const setupStopwatch = (root) => {
77:  const flip = () => counter.toggleAttribute('data-active', !counter.hasAttribute('data-active'));
78:  const sync = () => paint(button, counter.hasAttribute('data-active'));
79:  const onStop = (e) => {
84:  cleanup.listen(button, 'click', flip);
85:  cleanup.listen(root, 'marccent:stop', onStop);
86:  const watch = new MutationObserver(sync);
```
(Lines 16 to 23 and 60 and 71 are function declarations or arrows. Every line is in the table below or marked as not JS.)

`docs/SUPPORT-MATRIX.md` (66 lines, read in full): it lists no HTML element, attribute, or browser API. Its rows cover Node, npm, Playwright, axe, Chromium-only tests, screen widths, the server, WordPress, PHP, React and the plugin pin. Every `yes` or `partly` row below therefore says `support: unclear`.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/counter.js:16-23 `pad`, `splitTime`, `format` | Splits ms into zero-padded h, m, s, hundredths and joins them | no | none | n/a | `<time>` represents a value, it does not format a running clock. `Intl.NumberFormat` pads digits, but cannot split ms into h, m, s. |
| core/counter.js:33 `readout` (`querySelector('span')`) | Finds the element that holds the time | no | none | n/a | DOM lookup of our own markup. |
| core/counter.js:34 `show()` writes `readout.textContent` every tick | Writes the time | partly | `<output>`: "a container element into which a site or app can inject the results of a calculation or the outcome of a user action", implicit role `status`, and "many browsers implement this element as an `aria-live` region" | support: unclear | The element holds the value; JS still writes each tick. Its live-region behavior is the Open question below. |
| core/counter.js:37-40 `start()`: `started = Date.now()`, `show(0)` | Records the start time | yes | `performance.now()`: a monotonic timestamp that "isn't subject to adjustments" (MDN). `Date.now()` "may have been impacted by system and user clock adjustments" (MDN) | support: unclear | The native clock is a browser API, not an HTML element. The start itself still needs JS. Sleep caveat in Open for Marcos. |
| core/counter.js:41 `setInterval(…, 50)` | Redraws 20 times a second, reading `Date.now() - started` | no | none | n/a | No HTML element ticks. CSS animations cannot write text. |
| core/counter.js:39, 46 `Date.now()` (time base, also in `stop()`) | Elapsed time | yes | `performance.now()`, as in the row above | support: unclear | Same as the row above. |
| core/counter.js:43-50 `stop()`: `clearInterval`, `splitTime`, reset to 0 | Stops and resets | no | none | n/a | Our own timer state. |
| core/counter.js:49 `new CustomEvent('marccent:stop', { detail, bubbles: true })` | Reports the stopped time | no | none | n/a | No native event carries a duration. The event is the contract the settings promise ("reports the time"). |
| core/counter.js:51-52 `MutationObserver` on `data-active` | Starts or stops when the attribute changes | no | none | n/a | HTML cannot run code when an attribute changes. |
| core/counter.js:55 `if (el.hasAttribute('data-active')) start();` | Starts at load when the attribute is set | no | none | n/a | Starting the timer needs JS. |
| core/counter.js:53-54, 56 cleanup (`watch.disconnect`, `clearInterval`, `cleanup.undo`) | Tears down | no | none | n/a | JS lifecycle. |
| core/counter.js:72-73 `querySelector` for the button and the counter | Finds the stopwatch's parts | no | none | n/a | DOM lookup. |
| core/counter.js:77 `flip()`, wired at line 84 to `click` | Toggles `data-active` on the counter | partly | `<button type="button">`: the native click, Enter and Space. The `command` / `commandfor` pair can point a button at an element; built-in values are `show-modal`, `close`, `request-close`, `show-popover`, `hide-popover`, `toggle-popover` (MDN). A custom `--name` value "will dispatch the `CommandEvent` on the controlled element" (MDN), so the toggle still needs JS. | support: unclear | Only the built-in values act without JS, and none toggles a custom attribute. The button is already native. |
| core/counter.js:61-62 `classList.toggle('danger' / 'primary')` | Sets the color for running or stopped | partly | `aria-pressed` on the button: "turns the button into a toggle button" (MDN), with `true` or `false`. `styles/components/button.css:111` already has `.btn[aria-pressed="true"]`, which sets the background. | support: unclear | The `danger` and `primary` classes are not in `button.css` (grep found none). Where they are set is not checked here. |
| core/counter.js:63 `setButton(button, { icon })`: swaps the `.btn-icon` classes (`fa-play` / `fa-stop`) | Swaps the icon | partly | Two icons in the markup, shown or hidden by CSS from `[aria-pressed="true"]` (no JS) | support: unclear | Needs the markup change in `markup/reference.json` and `scripts/markup-renderers/data.mjs:157-163`. |
| core/counter.js:63 `setButton(button, { label })`: `setAttribute('aria-label', text)` | Sets the accessible name to "Start" or "Stop" | yes | The button's own text content is its accessible name (the `.btn-text` span already holds it) | support: unclear | Nothing is needed beyond the text. |
| core/set-button.js:24 (called from counter.js:63): `btn.title = label` | Sets a tooltip that repeats the visible text | no | none. A `title` the text already repeats adds nothing native needs. | n/a | Not a replacement. Deleting it is in Changes. `set-button.js` is shared with `core/forms.js` (lines 106-107) and `core/components.js` and is not changed here. |
| core/set-button.js:26 (called from counter.js:63): `.btn-text` `textContent = label` | Swaps the visible "Start" / "Stop" | partly | Same as the label row above: `aria-pressed` keeps one label (the pattern MDN gives for a toggle: "Do not change the contents of the label on a toggle when the state changes"); or a native label toggle (MDN: "we can toggle the label instead of toggling the pressed state"). | support: unclear | Which pattern Marcos wants is in Open for Marcos. |
| core/counter.js:79-82 `onStop`: `last ??= createElement('small')` with class `opacity-75` | Creates the "Last" element once | partly | `<time datetime="…">`: "represents a specific period in time"; the duration form `PT_h_H_m_M_s_S` (MDN example `PT7H12M13S`) | support: unclear | JS still creates the element. Whether a fraction of a second is valid in `datetime` is not on the MDN page checked; it needs checking before a change. |
| core/counter.js:81 `last.textContent = 'Last: ' + format(e.detail)` | Writes the "Last" text | partly | Same as the row above (`<time>` holds the value; the "Last: " text stays as text) | support: unclear | JS still writes the text. |
| core/counter.js:82 `root.append(last)` | Adds the element after the stopwatch | no | none | n/a | Native cannot add an element when an event fires. |
| core/counter.js:84-85 `cleanup.listen` for `click` and `marccent:stop` | Wires the button and the stop event | no | none | n/a | JS wiring. |
| core/counter.js:86-87 `MutationObserver` on the counter | Repaints the button when the counter's state changes | no | none | n/a | Same reason as the `data-active` row. |
| core/counter.js:89 `sync()` at setup | Paints the button at load | no | none | n/a | JS state. |
| core/counter.js:88, 90 cleanup | Removes listeners and observer | no | none | n/a | JS lifecycle. |

## Changes
- core/counter.js:63 (`setButton` with `label`): stop setting `aria-label` and rely on the text in `.btn-text` as the name. Replacement: the button's text content. (Row "aria-label".)
- core/set-button.js:21-22 as called from core/counter.js:63: stop setting `title` for the stopwatch button. Replacement: none. The visible text already says it. (Changes the tooltip on hover; see Open for Marcos.)
- core/counter.js:61-63, `markup/reference.json` (`counter`, "with its own controls" example), and `scripts/markup-renderers/data.mjs:157-163`: the `danger` / `primary` class swap, the icon swap, and the label swap → one `aria-pressed` attribute on the button; the color and the two icons follow it in `styles/components/button.css` (CSS only). The label change waits for Marcos's choice (Open for Marcos).
- core/counter.js:34 and `markup/reference.json` (`counter`, both examples) and `scripts/markup-renderers/data.mjs:158`: the readout `<span>` → `<output>`. The lookup at core/counter.js:33 changes with it. Waits for Marcos (live-region question).
- core/counter.js:39, 41, 46: `Date.now()` → `performance.now()`. Waits for Marcos (sleep and clock question).
- core/counter.js:80-81: the "Last" `<small class="opacity-75">` → `<time datetime="…">` holding the duration, with the "Last: " text kept. Waits for Marcos (the `datetime` format for a fraction of a second is not on the MDN page checked).

## JS still needed
- core/counter.js:16-23: formatting. Native cannot split ms into h, m, s and hundredths.
- core/counter.js:37-50: start, stop, the 50 ms timer. Native cannot tick or measure time (the time base is a browser API, in Changes).
- core/counter.js:49: the `marccent:stop` event. Native has no event that carries a duration.
- core/counter.js:51-52 and 86-87: `MutationObserver`. HTML cannot react to an attribute change.
- core/counter.js:77 and 84: the flip on click. Only built-in `command` values act without JS, and none toggles a custom attribute.
- core/counter.js:78 and 89: `sync()`. Keeps the button in step with the counter.
- core/counter.js:79-82: creates the "Last" element and writes its text. Native holds the value, not the creation on stop.
- core/counter.js:53-54, 56, 88, 90: cleanup. JS lifecycle.

## Open for Marcos
- support: unclear, one question per row that says it. `docs/SUPPORT-MATRIX.md` lists no HTML or browser API, so none of these can be decided here: `<output>`, `performance.now()`, `<button>` `command` / `commandfor`, `aria-pressed`, the button's text as its accessible name, and `<time datetime>` for a duration. Which of these count as supported is the question. Rule 13.3 says it goes to Marcos.
- Stopwatch label: keep the Start / Stop text swap (current), or keep one label with `aria-pressed` (the MDN pattern for a toggle)? Both are in the MDN text; it is a design choice.
- `<output>` is a live region in many browsers and the readout changes every 50 ms. Should a screen reader announce it? If yes, the change needs a plan for that first.
- `Date.now()` → `performance.now()`: MDN says `Date.now()` can jump with clock changes, but `performance.now()` should keep counting through sleep, and "only browsers on Windows keep ticking during sleep" (MDN). Is the reason in the comment at `core/counter.js:26` (background tabs) the only one, or does the stopwatch need to keep counting through sleep?
- Removing the `title` on the stopwatch button changes its hover tooltip. OK?
- `core/set-button.js` is shared with `core/forms.js` (its Submit / Next button) and `core/components.js`. The Counter's changes above stop its calls with `label`; they do not change `set-button.js`. Confirm that a later change to `set-button.js` is a separate decision.

## Checks run
- Grep output pasted under "Searched" (two commands, above).
- Every grep hit that is JS behavior has a table row. Non-JS hits: the `Counter` lines in `core/components.js`, the `settings.json` entry, and the comments (not JS behavior).
- Every `yes` or `partly` row says a support answer (`support: unclear`).
- `npm run conformance` (run 2026-12-29 on this branch): exit 1. The one FAIL is `FAIL formats: badge uses .inline-row, which dist/marccent.css doesn't have`. The same command on master, with this file stashed, prints the same FAIL (exit 1). This audit changes no code, so the failure is not from this change. It is not fixed here (Notes: no code changes).
