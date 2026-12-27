MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/output
# Native-HTML audit: Counter
Task: 187. Issue: #1518. Head: 31130e3 (31130e33ca6e7c229c6c905792c5e023a7275b1a). Date: 2026-12-24. Other MDN pages used: `time`, `button`, `aria-pressed`, `Performance.now()`. All returned HTTP 200 with no redirect.

## Searched
Blocker check: `docs/audits/native-first/` on master holds only `README.md`. The FileDrop audit (#1516) that Counter waits for is not merged. This audit was written on the branch anyway, from master. It changes only this file, so it does not conflict with #1516.

Command: `grep -rn "Counter" core components styles markup | head -80`
```
ugrep: warning: components: No such file or directory
core/components.js:214:// Counter, and a Stopwatch with its own Start / Stop (core/counter.js).
core/components.js:215:defineLazy('counter', () => import('./counter').then(({ setupCounter }) => setupCounter));
core/counter.js:2: * Counter and Stopwatch (components/ui/counter.js) in plain JS.
core/counter.js:4: * Counter: <small data-component="counter"> with its time in a <span>, 00:00:00.00. While the element has data-active
core/counter.js:12:// Splits milliseconds into the zero-padded parts Counter shows and reports (tos = hundredths).
core/counter.js:23: * setupCounter: the Counter's setup. Time is read from the clock (Date.now), not counted in ticks, so it stays exact
core/counter.js:28:const setupCounter = (el) => {
core/counter.js:98:export { setupCounter, setupStopwatch };
markup/settings.json:22:  "Counter": {"kind": "component", "admin": [], "settings": {"active": {"type": "boolean", "sanitize": "boolean", "about": "Runs while true; false stops it, reports the time and resets it"}, "controls": {"type": "boolean", "about": "Its own Start / Stop button and the last time (a stopwatch)", "sanitize": "boolean"}}, "version": 2},
```
`components/` does not exist on master. The path `components/ui/counter.js` in the comment at `core/counter.js:2` does not exist either; the code is `core/counter.js` only.

Command: `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/counter.js`
```
13:const pad = (n) => String(n).padStart(2, '0');
14:const splitTime = (ms) => ({
20:const format = (t) => `${t.hour}:${t.minute}:${t.second}.${t.tos}`;
24: * when the browser slows timers (background tabs). Returns a function that stops it.
26: * @returns {() => void}
28:const setupCounter = (el) => {
30:  const show = (ms) => { readout.textContent = format(splitTime(ms)); };
33:  const start = () => {
37:    timer = setInterval(() => show(Date.now() - started), 50);
39:  const stop = () => {
47:  const watch = new MutationObserver(() => (el.hasAttribute('data-active') ? start() : stop()));
50:  return () => {
57:const paint = (button, running) => {
72: * @returns {() => void | undefined}
74:const setupStopwatch = (root) => {
79:  const flip = () => counter.toggleAttribute('data-active', !counter.hasAttribute('data-active'));
80:  const sync = () => paint(button, counter.hasAttribute('data-active'));
81:  const onStop = (e) => {
86:  button.addEventListener('click', flip);
87:  root.addEventListener('marccent:stop', onStop);
91:  return () => {
```
(Lines 13 to 20, 57 and 74 are function declarations and arrows; each is in the table below.)

Command: `grep -rln -i "counter" styles` and `ls styles/components | grep -i -E "counter|stopwatch|button"`
```
styles/components/orbit.css   (comment only, not Counter)
styles/utilities.css          (.nums-tabular, a class Counter's markup uses)
button.css                    (the Button look the stopwatch's button uses; no counter.css exists)
```

Command: `grep -n -i counter markup/reference.json` (the markup of the Counter and Stopwatch examples, lines 912 to 923)
```
912:  "counter": [
916:      "html": "<small data-component=\"counter\" class=\"nums-tabular text-nowrap\"><i data-component=\"icon\" class=\"fa-solid fa-stopwatch\" aria-hidden=\"true\"></i> <span>00:00:00.00</span></small>"
923:      "html": "<div data-component=\"stopwatch\" class=\"grid auto-cols items-center gap-sm\"><button type=\"button\" class=\"btn primary\" aria-label=\"Start\" title=\"Start\" data-component=\"button\"><i data-component=\"icon\" class=\"fa-solid fa-play btn-icon\" aria-hidden=\"true\"></i><span class=\"btn-text\">Start</span></button><small data-component=\"counter\" class=\"nums-tabular text-nowrap\"><i data-component=\"icon\" class=\"fa-solid fa-stopwatch\" aria-hidden=\"true\"></i> <span>00:00:00.00</span></small></div>"
```

`docs/SUPPORT-MATRIX.md` (read in full, Part 1 and Part 2): it lists no HTML element, attribute or browser API. Its rows cover Node, npm, Playwright, axe, Chromium-only tests, screen widths, the server, WordPress, PHP, React and the plugin pin. So every `yes` or `partly` row below has `support: unclear`, and the question goes to Marcos (rule 13.3, section 9).

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| core/counter.js:13-20 `pad`, `splitTime`, `format` | Splits ms into zero-padded h, m, s, hundredths and joins them | no | none | n/a | No element formats a running clock. `<time>` represents a value and does not format one. `Intl.NumberFormat` can pad digits but cannot split ms into h, m, s. |
| core/counter.js:29 `readout` lookup (`querySelector('span')`) | Finds the element that holds the time | no | none | n/a | DOM lookup of our own markup. |
| core/counter.js:30 `show()` writes `readout.textContent` | Writes the time every tick | partly | `<output>` element: holds the result of a calculation or user action, implicit role `status` | support: unclear | Native holds the value; JS still writes each tick. See Open for Marcos on live-region announcements. |
| core/counter.js:33-38 `start()`: records `Date.now()`, shows 0, starts the interval | Starts timing | no | none | n/a | No HTML element starts or measures time. |
| core/counter.js:37 `setInterval(…, 50)` | Redraws 20 times a second | no | none | n/a | No native element ticks. CSS animations cannot write text. |
| core/counter.js:37 `Date.now()` (also line 42) | Time base for the elapsed time | yes | `performance.now()`: monotonic, not changed by clock adjustments, sub-millisecond precision | support: unclear | Browser API, not HTML. MDN says `Date.now()` "may have been impacted by system and user clock adjustments". MDN notes Windows is the only platform where it keeps ticking through sleep; see Open for Marcos. |
| core/counter.js:39-46 `stop()`: clears the interval, splits the time, resets to 0 | Stops and resets | no | none | n/a | Our own timer state. |
| core/counter.js:45 `new CustomEvent('marccent:stop', { bubbles: true })` | Reports the stopped time to the page | no | none | n/a | No native event carries a duration. The event is the contract the settings promise ("reports the time"). |
| core/counter.js:47-48 `MutationObserver` on `data-active` | Starts or stops when the attribute changes | no | none | n/a | HTML cannot run code when an attribute changes. |
| core/counter.js:49 `hasAttribute('data-active')` at setup | Starts at load when the attribute is set | no | none | n/a | Starting the timer needs JS. |
| core/counter.js:51-53 returned cleanup | Disconnects the observer, clears the interval | no | none | n/a | JS lifecycle. |
| core/counter.js:75-77 lookups of the button and counter | Finds the stopwatch's parts | no | none | n/a | DOM lookup. |
| core/counter.js:79 `flip()` on the button `click` | Toggles `data-active` on the counter | partly | `<button type="button">`: native click, Enter and Space. `command` and `commandfor` can point a button at an element; a custom `--name` command still fires an event for JS to handle. | support: unclear | The button is native already. JS is still needed to toggle a custom attribute. MDN shows no browser-support note for `command` or `commandfor`. |
| core/counter.js:57-58 `paint()` text "Start" / "Stop" into `aria-label` | Sets the button's name | partly | `aria-pressed` on the button (toggle button state). MDN offers two patterns: keep the label and change the pressed state, or change the label on a native button (what the code does now). | support: unclear | The text must follow the state, so JS stays. Which pattern Marcos wants is in Open for Marcos. |
| core/counter.js:59 `button.setAttribute('aria-label', text)` | Repeats the visible text as the name | yes | The button's own text content is its accessible name | support: unclear | Nothing needed beyond the text, which `.btn-text` already holds. |
| core/counter.js:60 `button.title = text` | Sets a tooltip that repeats the visible text | no | none (the `title` attribute cannot follow state without JS) | n/a | Removing it is in Changes. It is not a replacement. |
| core/counter.js:61-62 `classList` toggles `danger` / `primary` | Sets the look for running or stopped | partly | CSS on `[aria-pressed="true"]` in `styles/components/button.css` (no JS) | support: unclear | The look can follow the pressed state in CSS once aria-pressed exists. |
| core/counter.js:63-64 icon `className` swap (`fa-play` / `fa-stop`) | Swaps the icon | partly | Two icons in the markup, shown or hidden by CSS from the pressed state (no JS) | support: unclear | Needs the markup change in `markup/reference.json` as well. |
| core/counter.js:65-66 `.btn-text` `textContent` swap | Swaps "Start" / "Stop" | partly | Same as the label row at lines 57-58 | support: unclear | See Open for Marcos. |
| core/counter.js:80 `sync()` | Paints the button from the counter's state | no | none | n/a | Keeps JS state and the button in step. |
| core/counter.js:81-85 `onStop`: creates `<small class="opacity-75">`, writes "Last: …", appends it | Shows the last stopped time | partly | `<time datetime="PT…">`: machine-readable time; MDN allows durations such as `PT1H2M3.45S` | support: unclear | JS still creates the element and writes "Last: ". |
| core/counter.js:86-87 `addEventListener` for `click` and `marccent:stop` | Wires the button and the stop event | no | none | n/a | JS wiring. |
| core/counter.js:88-89 `MutationObserver` on the counter | Repaints the button when the counter's state changes | no | none | n/a | Same reason as row 47-48. |
| core/counter.js:90 initial `sync()` | Paints the button at load | no | none | n/a | JS state. |
| core/counter.js:91-95 returned cleanup | Removes listeners, disconnects the observer | no | none | n/a | JS lifecycle. |

## Changes
- core/counter.js:59: `setAttribute('aria-label', text)` → delete. The button's text is already its name (`.btn-text`).
- core/counter.js:60: `button.title = text` → delete. It repeats the visible text. No replacement is needed.
- core/counter.js:61-66 and the stopwatch markup in `markup/reference.json` (line 923): the `danger` / `primary` class swap and the icon and text swap → one `aria-pressed` attribute on the button; the look and the two icons follow it in `styles/components/button.css` (CSS only). The text swap is decided by Marcos first (see Open for Marcos).
- core/counter.js:30 and `markup/reference.json` line 916: the readout `<span>` → `<output>`. The lookup at line 29 changes with it. Decided by Marcos first (live-region question).
- core/counter.js:37 and 42: `Date.now()` → `performance.now()`. Decided by Marcos first (sleep caveat).
- core/counter.js:81-84: the "Last" `<small>` → `<time datetime="…">` holding the duration, with the "Last: " text kept.

## JS still needed
- core/counter.js:13-20: formatting. Native cannot split ms into h, m, s, hundredths.
- core/counter.js:33-46: start, stop and the timer. Native cannot tick or measure time.
- core/counter.js:45: the `marccent:stop` event. Native has no event that carries a duration.
- core/counter.js:47-48 and 88-89: `MutationObserver`. HTML cannot react to an attribute change.
- core/counter.js:79: the flip. A click cannot toggle a custom attribute natively (only the built-in `command` actions).
- core/counter.js:80 and 90: `sync()`. Keeps the button in step with the counter.
- core/counter.js:81-85: creates and writes the "Last" element. Native can hold the value, not create it on stop.
- core/counter.js:51-53 and 91-95: cleanup. JS lifecycle.

## Open for Marcos
- support: unclear, one question for each row marked `support: unclear` in the table (`output`, `performance.now()`, `command` / `commandfor`, `aria-pressed`, the button's text as its name, `<time>` durations). `docs/SUPPORT-MATRIX.md` lists no feature support, so none of these can be decided here.
- Stopwatch label: keep the Start / Stop label swap (current), or keep one label and use `aria-pressed`? The MDN page gives both patterns, so this is a design choice, not a rule.
- Readout as `<output>` (role `status`, a live region in many browsers): the readout changes every 50 ms. Should a screen reader announce it? If it would, the change needs a plan for that first.
- `Date.now()` → `performance.now()`: MDN says `Date.now()` can jump with clock changes, but also that only Windows keeps `performance.now()` ticking through sleep. Is the comment in `core/counter.js:23` the intended reason for `Date.now()`?
