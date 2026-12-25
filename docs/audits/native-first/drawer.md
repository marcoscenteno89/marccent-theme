MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog

# Native-HTML audit: Drawer
Task: 193. Also checked on MDN (all loaded, 200): `HTMLDialogElement/showModal`, `HTMLDialogElement/close`, the Invoker Commands API (`Web/API/Invoker_Commands_API`, Baseline 2025 newly available), and the `command` and `commandfor` attributes, which are on the `button` page at `Web/HTML/Reference/Elements/button#command` and `#commandfor` (the URLs `Reference/Attributes/command` and `.../commandfor` return 404). The `closedby` attribute's URL (`Reference/Attributes/closedby`) returns 404; its text is on the `dialog` page above. Head: 559ce9da2e56e10b032db0bd384283e99fb7cb9f. Date: 2026-12-24.

## Searched
Files read: `core/components.js` (the Drawer's define at line 156, and `dialog()` at lines 120-137, which Modal shares; helpers `listen` at 23-26 and `all` at 29), `lib/dialog-focus.js` (the focus helpers `dialog()` calls), `styles/components/modal.css` (lines 15-35, the Drawer look), `styles/base/animations.css` (lines 38-44, the Drawer open animation), `markup/settings.json` (the Drawer entry), `docs/SUPPORT-MATRIX.md`, `tests/e2e/drawer.spec.mjs` (read only, for what is already tested).

Not on master: `components/` (the folder). The header of `lib/dialog-focus.js` points to `components/ui/modal.js`, removed by task 129. The Drawer's JS is `core/components.js`, the plain-JS engine.

`grep -rn "Drawer" core components styles markup 2>&1 | head -80` (output):
```
ugrep: warning: components: No such file or directory
core/components.js:120: * Modal and Drawer (a <dialog>): anything on the page with data-opens="<the dialog's id>" opens it (one listener per
core/components.js:238: * bar with the content in a Drawer, is the server's to render.)
styles/components/modal.css:15:/* Drawer (Drawer): the same dialog as a full-height panel at the end (or data-side="start") of the screen, sliding
styles/base/animations.css:41:/* DRAWER OPEN (Drawer, same file): slides in from its side instead. */
styles/components/sidebar.css:5:   (the .header classes on it) with the content in a Drawer. Its Menu takes .menu-vertical (menu.css). */
styles/tokens/defaults.css:107:  --drawer-width: 22rem;       /* the Drawer's panel; never wider than the screen minus --space-lg */
styles/components/menu.css:27:/* Vertical (.menu-vertical, with layout cols-1: a Sidebar's or a Drawer's links): packed at the top, each link's
markup/settings.json:28:  "Drawer": {"kind": "component", "admin": [], "settings": {"title": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "side": {"type": "text", "about": "The screen's side it comes from", "default": "end", "choices": ["start", "end"], "sanitize": "class"}, "footer": {"type": "content", "about": "Buttons along the bottom", "sanitize": "html"}, "content": {"type": "content", "sanitize": "html"}}, "version": 1},
markup/settings.json:58:  "Sidebar": {"kind": "component", "admin": ["menu", "site"], "settings": {"brand": {"type": "content", "about": "At the top (a logo link); hidden while collapsed", "sanitize": "html"}, "label": {"type": "text", "about": "Its aria-label, and the Drawer's title on phones", "default": "Sidebar", "sanitize": "text"}, "content": {"type": "content", "about": "A Menu (cols-1, .menu-vertical), then anything for the bottom", "sanitize": "html", "validate": "required"}}, "version": 1},
```
Only the `markup/settings.json:28` line and `core/components.js:156` are the Drawer's own definitions. The other hits are comments or CSS. Sidebar's hit (`settings.json:58`) is Sidebar's, not Drawer's.

Step 2 grep, `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/components.js`, filtered to lines 22-30 and 118-160 (the Drawer's helpers and define; the full file has hits for other components, which are out of scope). Output:
```
22:const iconClass = (icon) => `${icon.startsWith('fa-') ? icon : `fa-solid fa-${icon}`} btn-icon`;
23:const listen = (target, type, fn, opts) => {
24:  target.addEventListener(type, fn, opts);
25:  return () => target.removeEventListener(type, fn, opts);
29:const all = (stops) => () => stops.forEach((stop) => { if (typeof stop === 'function') stop(); });
123:const dialog = (el) => all([
124:  listen(document, 'click', (e) => {
130:  listen(el, 'click', (e) => {
134:  listen(el, 'keydown', (e) => keepTabInside(el, e)),
135:  listen(el, 'close', () => returnFocus(el)),
140:defineLazy('palette-swatches', () => import('./palette-swatches').then(({ setupPaletteSwatches }) => setupPaletteSwatches));
143:defineLazy('design-cards', () => import('./design-cards').then(({ setupDesignCards }) => setupDesignCards));
144:defineLazy('design-select', () => import('./design-cards').then(({ setupDesignSelect }) => setupDesignSelect));
146:defineLazy('palette-cards', () => import('./palette-cards').then(({ setupPaletteCards }) => setupPaletteCards));
148:defineLazy('rainbow-toggle', () => import('./theme-toggles').then(({ setupRainbowToggle }) => setupRainbowToggle));
149:defineLazy('mode-toggle', () => import('./theme-toggles').then(({ setupModeToggle }) => setupModeToggle));
150:defineLazy('glass-toggle', () => import('./theme-toggles').then(({ setupGlassToggle }) => setupGlassToggle));
151:defineLazy('theme-reset', () => import('./theme-toggles').then(({ setupThemeReset }) => setupThemeReset));
155:defineLazy('mini-theme-editor', () => import('./theme-editor').then(({ setupMiniThemeEditor }) => setupMiniThemeEditor));
```
Lines 140-155 are other components' `defineLazy` calls, not Drawer. Lines 22 and 29 are the shared helpers; 23-25 is `listen`.

Step 2 grep, `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" lib/dialog-focus.js` (output):
```
19:export const rememberOpener = (dialog) => openers.set(dialog, document.activeElement);
22:export const returnFocus = (dialog) => {
33:export const keepTabInside = (dialog, event) => {
35:  const items = [ ...dialog.querySelectorAll(FOCUSABLE) ].filter((el) => el.getClientRects().length > 0);
```
No timers in either file (`setTimeout`, `setInterval` do not appear).

Other places that use the opener markup (`grep -rln "data-opens" core scripts markup/*.json`): `core/components.js`, `scripts/cases.mjs`, `core/palette-cards.js`, `scripts/markup-renderers/forms.mjs`, `markup/reference.json`. Each of them would change if the opener markup changes.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/components.js:124-128` document click | A click on any `[data-opens="<id>"]` (not when already open) remembers the opener and calls `showModal()` | partly | `<button command="show-modal" commandfor="<id>">` (MDN, button page: `show-modal` shows the dialog as modal, a no-op if it is already modal) | support: unclear | Native does the open only where the opener is a command button. The `data-opens` openers are written in four files (see Searched; the fifth hit is a comment in `core/components.js`); they would change to the command attribute first. |
| `core/components.js:126` and `lib/dialog-focus.js:19` rememberOpener | Saves `document.activeElement` before `showModal()` | partly | Browser's own restore of focus to the element focused before the dialog opened (believed to be in the HTML spec's close steps, which were not read here). **Not confirmed here:** the MDN dialog page read did not say focus returns on close. | support: unclear | Kept until a browser check shows the restore happens (see Open for Marcos). |
| `core/components.js:127` `el.showModal()` | Opens the dialog as modal: top layer, backdrop, rest of the page inert, focus on the first focusable item | yes (the work is native) | `HTMLDialogElement.showModal()`; MDN: the rest of the page becomes inert and focus goes to the first nested focusable element | support: unclear | Only a script call needs it. A command button calls it with no JS. |
| `core/components.js:130-132` click on the dialog or `[data-close]` | A click on the dialog itself (the backdrop, since the dialog has no padding) or on `[data-close]` calls `close()` | partly | `<button command="close" commandfor="<id>">` for `[data-close]`; `closedby="any"` on the dialog for a click outside it (MDN dialog page: light dismiss when the user clicks outside) | support: unclear | `closedby` is not in SUPPORT-MATRIX, and MDN's dialog page says "Some parts of this feature may have varying levels of support". |
| `core/components.js:134` and `lib/dialog-focus.js:33-47` keepTabInside | On Tab or Shift+Tab inside the open dialog: Tab on the last focusable item goes to the first, and Shift+Tab on the first goes to the last | partly (unverified) | `showModal()` makes the rest of the page inert (MDN). **Not confirmed here:** MDN does not say that Tab wraps inside the dialog. The comment at `lib/dialog-focus.js:4` says the browser does not do it. | support: unclear | Kept until a browser check, with this handler off, shows that Tab stays inside. |
| `lib/dialog-focus.js:22-27` returnFocus | Puts focus back on the saved opener when the dialog closes, if the opener is still on the page | partly | Same as rememberOpener above | support: unclear | Same as rememberOpener. |
| `core/components.js:135` close listener | Calls `returnFocus` on the dialog's `close` event | partly | The `close` event (fires however the dialog closes, MDN) | support: unclear | The event is native; the focus part is the one above. |
| `lib/dialog-focus.js:5-13` FOCUSABLE | A list of selectors for focusable elements | no | none | n/a | No HTML element or API returns the focusable items of a container. |
| `core/components.js:23-26` listen; `:29` all | Adds and removes listeners; calls the stops of a dialog | no | none | n/a | Plumbing for the JS, not HTML behavior. |
| `core/components.js:156` define('drawer', dialog) | Connects `[data-component="drawer"]` to `dialog()` | no | none | n/a | Registers the Drawer. Modal uses the same function (`core/components.js:137`). |
| Escape closes the dialog | The browser closes a `showModal()` dialog on Esc (MDN). No JS for it. | yes | Default `closedby` for `showModal()` is `closerequest` (MDN: Esc on desktop) | support: unclear | Not JS. Listed for completeness. |
| Focus on open | The browser focuses the first nested focusable element (MDN). No JS for it. | yes | Same as `showModal()` above | support: unclear | Not JS. Listed for completeness. |
| `styles/components/modal.css:15-35` and `styles/base/animations.css:41-44` | Side, size, slide-in animation for `data-side` | n/a (CSS) | n/a | n/a | Not JS. Listed so the hit is accounted for. |

## Changes
- `core/components.js:124-128` (document click on `data-opens`): opener markup `data-opens="<id>"` → `<button command="show-modal" commandfor="<id>">`, and the listener is removed. Same change in `core/palette-cards.js:61`, `scripts/cases.mjs`, `scripts/markup-renderers/forms.mjs` and `markup/reference.json` (the openers), since they all write `data-opens`.
- `core/components.js:130-132` (click on the dialog or `[data-close]`): `[data-close]` → `<button command="close" commandfor="<id>">`; the backdrop click → `closedby="any"` on the Drawer's dialog (`scripts/markup-renderers/overlays.mjs:113`, and the Modal's renderer), and the listener is removed.
- `core/components.js:126`, `lib/dialog-focus.js:19-27` and `core/components.js:135` (focus on open and close): removed only after a browser check shows the browser restores focus to the opener on close.
- `core/components.js:134` and `lib/dialog-focus.js:5-47` (Tab containment): removed only after a browser check shows Tab stays inside the open dialog with this handler off.
- `core/components.js:127` (`el.showModal()`): removed with the listener in the first change, once no opener needs it.
- `core/components.js:156` and `core/components.js:137` (`define('drawer', …)` and `define('modal', …)`): both are the same function. They are removed only when the whole `dialog()` function is.

## JS still needed
- `core/components.js:127`: `el.showModal()` is still needed until every opener is a command button. Native cannot: a script that calls `showModal()` (no markup) has no command attribute to use.
- `lib/dialog-focus.js:5-13` FOCUSABLE and `:33-47` keepTabInside: still needed until the Tab check above is decided. Native cannot list focusable items of a container.
- `core/components.js:23-29` listen and all: plumbing for whatever JS is left.
- `lib/dialog-focus.js:19-27` rememberOpener and returnFocus: still needed until the focus check above is decided. Native does not, by the MDN page read here, promise the restore.

## Open for Marcos
- `support: unclear` (rule 62, not decided here): every `yes` or `partly` row above. None of `command`, `commandfor`, `closedby`, `showModal`, `close` event, Invoker Commands or the `<dialog>` element is listed in `docs/SUPPORT-MATRIX.md`, so each row stays open for Marcos.
- Browser behavior not confirmed by the MDN pages read: (1) whether Tab wraps inside an open `showModal()` dialog in Chromium (the handler at `lib/dialog-focus.js:4` says it does not); (2) whether closing returns focus to the element focused before opening. A browser check (disable each handler in a spec and see the result, using `tests/e2e/drawer.spec.mjs`) would settle both. Not run in this audit.
- The `command`/`commandfor` attributes are newer than the `dialog` element, and the Invoker Commands API is "Baseline 2025, Newly available" on MDN. Whether Marccent supports that is Marcos's call.
- Ordering: the issue says this audit is blocked by #1525 (the Accordion audit, task 192). #1525 was still OPEN when this audit was written (`gh issue view 1525`, read 2026-12-24), and `docs/audits/native-first/` on this branch has only `data-table.md`. The audit does not depend on the Accordion audit's content; the PR should not merge before #1525.
