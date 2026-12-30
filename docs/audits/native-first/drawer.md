MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog

# Native-HTML audit: Drawer
Task: 193. Also checked on MDN: `HTMLDialogElement/showModal` and the `closedby` attribute (both on the `dialog` page above; the `closedby` text is in the page's attributes section). The `button` page's `command` and `commandfor` attributes were not re-read for this audit. Head: 9c648910fa76cb39262e40a76c3fc3dfef86ccbb. Date: 2026-12-29.

Checked by fetch, not by reading the page in a browser. The MDN page was longer than one fetch returned: the text after about 39,900 of 71,346 characters came as a summary. So the points below that rest on that summary are marked "not verbatim". Page status: HTTP 200.

## Searched
Files read (read only): `core/components.js` (the shared `dialog()` at lines 127-139, used by Modal and Drawer; `define('modal')` at 141; `define('drawer')` at 160; helpers `listen` at 26-28 and `all` at 32), `lib/dialog-focus.js` (50 lines: FOCUSABLE 6-14, `rememberOpener` 19, `returnFocus` 22-27, `keepTabInside` 33-50), `styles/components/modal.css` (Drawer look, lines 15-35), `styles/base/animations.css` (lines 41-44, Drawer open), `markup/settings.json` (the Drawer entry, line 28), `docs/SUPPORT-MATRIX.md`, `tests/e2e/drawer.spec.mjs` (read only, to see what is already tested), `scripts/markup-renderers/overlays.mjs` (the Drawer renderer, lines 109-116, build-time markup, not browser JS).

Not on master: `components/` (the folder). `lib/dialog-focus.js` line 2 still points to `components/ui/modal.js`, removed by task 129. The Drawer's JS is `core/components.js`.

`grep -rn "Drawer" core components styles markup 2>&1 | head -80` (output, as run; the `components` folder does not exist, so its error line is in the first run only and is not shown here):
```
core/components.js:124: * Modal and Drawer (a <dialog>): anything on the page with data-opens="<the dialog's id>" opens it (one listener per
core/components.js:220: * top bar with the content in a Drawer, is the server's to render.)
core/components.js:232:    // The Drawer's copy of the menu (a dialog, the phone layout's) keeps its names: only the sidebar's own menu collapses.
styles/tokens/defaults.css:107:  --drawer-width: 22rem;       /* the Drawer's panel; never wider than the screen minus --space-lg */
styles/components/modal.css:15:/* Drawer (Drawer): the same dialog as a full-height panel at the end (or data-side="start") of the screen, sliding
styles/components/menu.css:27:/* Vertical (.menu-vertical, with layout cols-1: a Sidebar's or a Drawer's links): packed at the top, each link's
styles/base/animations.css:41:/* DRAWER OPEN (Drawer, same file): slides in from its side instead. */
styles/components/sidebar.css:5:   phone layout) it is a top bar instead: the .header classes on it, the brand and a menu button that opens a Drawer
styles/components/sidebar.css:25:/* The menu button (opens the Drawer) shows only under 64rem, below. */
styles/components/sidebar.css:28:/* The phone layout: under 64rem the sidebar is a top bar (its menu in the Drawer), collapsed or not. */
markup/settings.json:28:  "Drawer": {"kind": "component", "admin": [], "settings": {"title": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "side": {"type": "text", "about": "The screen's side it comes from", "default": "end", "choices": ["start", "end"], "sanitize": "class"}, "footer": {"type": "content", "about": "Buttons along the bottom", "sanitize": "html"}, "content": {"type": "content", "sanitize": "html"}}, "version": 1},
markup/settings.json:58:  "Sidebar": {"kind": "component", "admin": ["menu", "site"], "settings": {"brand": {"type": "content", "about": "At the top (a logo link); hidden while collapsed", "sanitize": "html"}, "label": {"type": "text", "about": "Its aria-label, and the Drawer's title on phones", "default": "Sidebar", "sanitize": "text"}, "content": {"type": "content", "about": "A Menu (cols-1, .menu-vertical), then anything for the bottom", "sanitize": "html", "validate": "required"}}, "version": 1},
```
Sidebar's hit (`markup/settings.json:58`) is Sidebar's, not Drawer's. `core/components.js:220` and `:232` are Sidebar comments and code. `styles/tokens/defaults.css:107` is a token.

Step 2 grep, `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/components.js`, filtered to lines 26-32 and 118-161 (the shared helpers, the popover define before the dialog, the dialog and its defines; other components' `defineLazy` lines are out of scope):
```
26:const listen = (target, type, fn, opts) => {
27:  target.addEventListener(type, fn, opts);
28:  return () => target.removeEventListener(type, fn, opts);
32:const all = (stops) => () => stops.forEach((stop) => { if (typeof stop === 'function') stop(); });
118:define('popover', (panel) => {
120:  return button ? keepPlaced(panel, () => button, panel.dataset.placement || 'bottom') : undefined;
127:const dialog = (el) => all([
128:  listen(document, 'click', (e) => {
134:  listen(el, 'click', (e) => {
138:  listen(el, 'keydown', (e) => keepTabInside(el, e)),
139:  listen(el, 'close', () => returnFocus(el)),
144:defineLazy('palette-swatches', () => import('./palette-swatches').then(({ setupPaletteSwatches }) => setupPaletteSwatches));
147:defineLazy('design-cards', () => import('./design-cards').then(({ setupDesignCards }) => setupDesignCards));
148:defineLazy('design-select', () => import('./design-cards').then(({ setupDesignSelect }) => setupDesignSelect));
150:defineLazy('palette-cards', () => import('./palette-cards').then(({ setupPaletteCards }) => setupPaletteCards));
152:defineLazy('rainbow-toggle', () => import('./theme-toggles').then(({ setupRainbowToggle }) => setupRainbowToggle));
153:defineLazy('mode-toggle', () => import('./theme-toggles').then(({ setupModeToggle }) => setupModeToggle));
154:defineLazy('glass-toggle', () => import('./theme-toggles').then(({ setupGlassToggle }) => setupGlassToggle));
155:defineLazy('theme-reset', () => import('./theme-toggles').then(({ setupThemeReset }) => setupThemeReset));
159:defineLazy('mini-theme-editor', () => import('./theme-editor').then(({ setupMiniThemeEditor }) => setupMiniThemeEditor));
```
Lines 144-159 are other components. Line 118-120 is Popover. Only lines 26-28, 32, 127-139 are the dialog's behavior and helpers. (`define('modal')` at 141 and `define('drawer')` at 160 have no hit on these patterns; they are read directly.)

Step 2 grep, `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" lib/dialog-focus.js` (output):
```
19:export const rememberOpener = (dialog) => openers.set(dialog, document.activeElement);
22:export const returnFocus = (dialog) => {
33:export const keepTabInside = (dialog, event) => {
35:  const items = [ ...dialog.querySelectorAll(FOCUSABLE) ].filter((el) => el.getClientRects().length > 0);
```
No timers in either file (`setTimeout` and `setInterval` do not appear).

Other hits in the grep for `data-opens` (the opener markup the document listener reads), for the Drawer and the Modal, all written by code:
```
core/palette-cards.js:51            (Add palette: a Modal opener)
scripts/cases.mjs:55                (the case page's opener, for Modal and Drawer)
scripts/markup-renderers/forms.mjs:204   (Add palette: a Modal opener)
scripts/markup-renderers/overlays.mjs:130 (the Sidebar's menu button: a Drawer opener)
markup/reference.json:695, 719           (Sidebar markup, with the menu button)
```

Existing tests for this behavior: `tests/e2e/drawer.spec.mjs`, lines 8-26 (APG dialog: focus moves in on open, Tab stays inside, Escape closes), lines 29-50 (Shift+Tab on the first control goes to the last), and lines 55-80 (a "native check", issue 1532: with the Tab trap's listener stopped, Tab on the last control and Shift+Tab on the first go to the page behind; its comment says the trap is still needed). This audit did not run that spec. Its result on this head is not known here.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/components.js:128-133` document click | A click on `[data-opens="<id>"]` (only when the dialog is not open) calls `rememberOpener` and `showModal()` | partly | `<button command="show-modal" commandfor="<id>">` (Invoker Commands; the `command` and `commandfor` attributes are on MDN's `button` page, not re-read here) | support: unclear | The native part only works where the opener is a command button. Openers are written in five places (see Searched); all change first. The listener stays while any `data-opens` opener is left. |
| `core/components.js:131` `el.showModal()` | Opens the dialog as modal: top layer, backdrop, rest of the page inert, focus moves to the first focusable element | yes | `HTMLDialogElement.showModal()`. MDN: "focus is set on the first nested focusable element"; the inert rest of the page is "provided by the browser" (quoted from the summary part of the fetch) | support: unclear | A command button calls it with no JS. A script that opens the dialog still needs the call. |
| `lib/dialog-focus.js:16` and `:19` `rememberOpener` | Saves `document.activeElement` before `showModal()` | partly | None confirmed. MDN's dialog page does not say the browser saves the opener (not verbatim). | support: unclear | Kept until a browser check shows what the browser does (Open for Marcos, item 2). |
| `core/components.js:134-136` click on the dialog or `[data-close]` | A click on the dialog itself (the backdrop, since the dialog has no padding) or on `[data-close]` calls `el.close()` | partly | `<button command="close" commandfor="<id>">` for `[data-close]`. For the backdrop: `closedby="any"` on the dialog (MDN: "dismissed using any of the three methods", the three being Esc, the platform close request, and a click outside, per the summary part). | support: unclear | `closedby` is a newer attribute, and MDN's dialog page says "Some parts of this feature may have varying levels of support". Not in SUPPORT-MATRIX. |
| `core/components.js:138` and `lib/dialog-focus.js:33-50` `keepTabInside` | On Tab or Shift+Tab inside the open dialog: Tab on the last focusable item goes to the first, and Shift+Tab on the first goes to the last | no | none | n/a | The repo's own native check (`tests/e2e/drawer.spec.mjs`, issue 1532) says the browser does not keep Tab inside. MDN's text read here does not say it does (the Tab question is not in the verbatim text). Not re-run. |
| `lib/dialog-focus.js:6-14` FOCUSABLE | A list of selectors for the focusable items | no | none | n/a | No HTML element or API returns the focusable items of a container. |
| `lib/dialog-focus.js:22-27` `returnFocus` | Puts focus back on the saved opener when the dialog closes, if it is still on the page | partly | None confirmed (see `rememberOpener`). MDN does not say focus returns (not verbatim). | support: unclear | Same as `rememberOpener`. |
| `core/components.js:139` `close` listener | Calls `returnFocus` on the dialog's `close` event | partly | The `close` event itself (fires however the dialog closes) | support: unclear | The event is native; the focus part is the row above. |
| `core/components.js:26-28` `listen`; `:32` `all` | Adds and removes listeners; calls the stops of a dialog | no | none | n/a | Plumbing for the JS, not HTML behavior. |
| `core/components.js:160` `define('drawer', dialog)` | Connects `[data-component="drawer"]` to `dialog()` | no | none | n/a | Registers the Drawer. Modal uses the same function (`define('modal', dialog)`, line 141). |
| Esc closes the dialog | Browser behavior, no JS. MDN: `closedby` defaults to `closerequest` for `showModal()`, which includes Esc on desktop. | yes | the `closedby` default for `showModal()` | support: unclear | Not JS. Listed so the behavior is accounted for. |
| Focus on open | Browser behavior, no JS (see `showModal()` above) | yes | `showModal()` | support: unclear | Not JS. Listed for completeness. |
| `scripts/markup-renderers/overlays.mjs:109-116` the Drawer renderer | Builds the Drawer's `<dialog>` markup at build time | n/a | n/a | n/a | Not browser JS. Listed so the hit is accounted for. |
| `styles/components/modal.css:15-35`, `styles/base/animations.css:41-44` | Side, size and slide-in for `data-side` | n/a (CSS) | n/a | n/a | Not JS. |

## Changes
- `core/components.js:128-133` (document click on `data-opens`): replace the opener markup `data-opens="<id>"` with `<button command="show-modal" commandfor="<id>">`, and remove the listener. The openers to change: `core/palette-cards.js:51`, `scripts/cases.mjs:55`, `scripts/markup-renderers/forms.mjs:204`, `scripts/markup-renderers/overlays.mjs:130`, and `markup/reference.json` (lines 695, 719). Note: `palette-cards.js` and `forms.mjs` are Modal openers, so this change is shared with Modal.
- `core/components.js:134-136` (click on the dialog or `[data-close]`): `[data-close="true"]` (the close button in `overlays.mjs:30`) → `<button command="close" commandfor="<id>">`; the backdrop click → `closedby="any"` on the Drawer's dialog (`scripts/markup-renderers/overlays.mjs:112`), and remove the listener. Same shared-with-Modal note.
- `lib/dialog-focus.js:16-27` and `core/components.js:139` (focus on open and close): remove only after a browser check shows the browser returns focus to the opener on close.
- `lib/dialog-focus.js:6-50` and `core/components.js:138` (Tab containment): no change proposed by this audit. The repo's own native check says the trap is still needed. Revisit only if that check passes.
- `core/components.js:131` (`el.showModal()`): remove with the listener in the first change, once no script opener needs it.
- `core/components.js:160` (`define('drawer', dialog)`) and `:141` (`define('modal', dialog)`): both are the same function. They are removed only when all of `dialog()` is removed.

## JS still needed
- `lib/dialog-focus.js:6-50` (FOCUSABLE and `keepTabInside`): still needed. Native cannot: no HTML element or API keeps Tab inside a container (the repo's native check, not re-run here).
- `core/components.js:26-32` (`listen`, `all`): plumbing for whatever JS is left. Native cannot: this is the JS's own listener bookkeeping.
- `core/components.js:131` (`el.showModal()`) for any script-driven open: still needed until every opener is a command button. Native cannot: a script that opens the dialog with no markup has no command attribute to use.
- `lib/dialog-focus.js:16-27` (`rememberOpener`, `returnFocus`): still needed until the focus check is decided. Native does not, by the MDN text read here, promise the focus return.

## Open for Marcos
1. `support: unclear` (rule 13.3; not decided here). Every `yes` or `partly` row above. None of `command`, `commandfor`, `closedby`, `showModal`, the `close` event or Invoker Commands is named in `docs/SUPPORT-MATRIX.md`. The matrix promises only Chromium for tests (Part 1, "Browser in automated tests"), and Firefox and Safari are not decided (Q1, not yet built). So each row stays open until Marcos decides.
2. Two browser behaviors are not settled by the MDN text read here: (a) whether closing an open `showModal()` dialog returns focus to the element focused before it opened; (b) whether Tab wraps inside an open dialog with the trap off (the repo's native check says it does not, and that check was not re-run here). A browser check with `tests/e2e/drawer.spec.mjs` on this head would show (b) directly. For (a), a new check is needed; none is in the spec.
3. `command` and `commandfor` are newer than the `dialog` element. Whether Marccent uses the Invoker Commands API is Marcos's call (rule 13.3).
4. The Modal shares every row above (`define('modal', dialog)`), so any change here changes the Modal too. The Modal audit is `docs/audits/native-first/modal.md`.
