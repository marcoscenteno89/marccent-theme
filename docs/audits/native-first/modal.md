MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog

# Native-HTML audit: Modal
Task: 180. Also checked on MDN (200): `Element/button` (the `command` and `commandfor` attributes and the `show-modal` and `close` values). Not found: `Element/dialog/close_event` (404). Head: d85d937d72cbcca60ff3cd6398e9fa9a4e340910 (master). Date: 2026-12-24. Issue: marcoscenteno89/marccent-theme#1507. Blocked by: task 178 (Form), which is on master (`git log -1 -- docs/audits/native-first/form.md` → 26e4eda9).

What was verified and what was inferred:
- Verified by reading the files at the head above: every line number, setting name and attribute below.
- Verified by running a browser (Chromium, the Playwright that ships with this repo, 1.65.1), on a plain page with no repo JS, on 2026-12-24: the rows marked "Chromium run". The scratch script was outside the repo and was deleted; nothing was committed from it.
- Verified by running the repo's own spec: `npx playwright test tests/e2e/modal.spec.mjs -g "native check" --trace off` → 3 passed (phone, tablet, desktop; Chromium only).
- Read from MDN (fetched as text, not in a browser): `showModal()`, the `closedby` values and default, the `command`/`commandfor` values. The fetched text of the dialog page was partly a model summary, so MDN was not read in full for focus return or Tab handling; those points rest on the Chromium run.
- Not checked: Firefox and WebKit (SUPPORT-MATRIX lists them as declared but not run), any browser other than Chromium, and any change to code.

## Searched
Commands run from the repo root on master's head:

`grep -rn "Modal" core components styles markup 2>&1 | cut -c1-160` (the `components` folder is not on master: the `ugrep` warning is the only output for it; each line is cut at 160 characters here, the full lines are in the repo):
```
ugrep: warning: components: No such file or directory
core/components.js:120: * Modal and Drawer (a <dialog>): anything on the page with data-opens="<the dialog's id>" opens it (one listener per
core/components.js:127:      el.showModal();
markup/variants.json:9:      "Modal"
styles/utilities.css:369:   bottom and the next at the top, make a ticket's tear line between them (Modal's ticket look). */
styles/components/modal.css:2:/* MODAL (Modal / ModalPanel in components/ui/modal.js; a native <dialog>), in two looks with the same behavior.
styles/base/animations.css:37:/* MODAL OPEN (Modal in components/ui/modal.js): fades in and slides down. */
styles/tokens/defaults.css:104:  --modal-ticket-width: 750px; /* the Modal's width with the ticket variant (modal.css) */
markup/settings.json:46:  "Modal": {"kind": "component", "admin": [], "variants": ["ticket"], "settings": {"title": {"type": "text", "about": "*", "sanitize": "text", "validate": "required"}, "footer": {"type": "content", "about": "Extra buttons, before Close"
```
Other files that write or read the opener and close markup (`grep -rn "data-opens\|data-close\|closedby\|command=\|commandfor" core scripts markup styles lib tests/e2e`, hits that matter here):
```
core/components.js:120-131 (the define's comment, the listener at 125 and the [data-close] check at 131)
scripts/cases.mjs:55: button: `<button type="button" class="btn" data-opens="${id}">Open the ${key}</button>`
core/palette-cards.js:61: ... data-opens="${dialogId}">  (the Add palette opener)
core/palette-cards.js:65: ... <button type="button" data-close class="btn-plain" aria-label="Close">  (the dialog's close)
scripts/markup-renderers/forms.mjs:202: <button type="button" data-close class="btn-plain" aria-label="Close">  (the dialog's close)
scripts/markup-renderers/forms.mjs:214: ... data-opens="${dialogId}">  (the Add palette opener)
scripts/markup-renderers/overlays.mjs:31: const closeIcon = ... data-close="true"
scripts/markup-renderers/overlays.mjs:35: const closeLabeled = ... data-close="true"
tests/e2e/modal.spec.mjs:12, 35, 64, 97: [data-opens] (the opener the spec clicks)
tests/e2e/drawer.spec.mjs:12, 35, 64: [data-opens]
```
`markup/reference.json` has the Modal's `<dialog>` markup (lines 485 and 494) but no `data-opens`. The Modal's opener is written by the page, not by the renderer.

Step 2 grep, `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/components.js lib/dialog-focus.js`, filtered to the Modal's lines (`core/components.js` 22-29 are the shared helpers, 118-156 are the dialog function and its two defines). The rest of the output is other components and is out of scope:
```
core/components.js:22:const iconClass = (icon) => `${icon.startsWith('fa-') ? icon : `fa-solid fa-${icon}`} btn-icon`;
core/components.js:23:const listen = (target, type, fn, opts) => {
core/components.js:24:  target.addEventListener(type, fn, opts);
core/components.js:25:  return () => target.removeEventListener(type, fn, opts);
core/components.js:29:const all = (stops) => () => stops.forEach((stop) => { if (typeof stop === 'function') stop(); });
core/components.js:123:const dialog = (el) => all([
core/components.js:124:  listen(document, 'click', (e) => {
core/components.js:134:  listen(el, 'keydown', (e) => keepTabInside(el, e)),
core/components.js:135:  listen(el, 'close', () => returnFocus(el)),
core/components.js:137:define('modal', dialog);
core/components.js:156:define('drawer', dialog);
lib/dialog-focus.js:19:export const rememberOpener = (dialog) => openers.set(dialog, document.activeElement);
lib/dialog-focus.js:22:export const returnFocus = (dialog) => {
lib/dialog-focus.js:33:export const keepTabInside = (dialog, event) => {
lib/dialog-focus.js:35:  const items = [ ...dialog.querySelectorAll(FOCUSABLE) ].filter((el) => el.getClientRects().length > 0);
```
Lines that are not in the grep but are JS behavior and have rows: `core/components.js:126` (`rememberOpener(el)`), `:127` (`el.showModal()`), `:130-132` (the click that closes), `:131` (`el.close()`), and `lib/dialog-focus.js:5-13` (FOCUSABLE, a selector list).

`docs/SUPPORT-MATRIX.md` (read): Part 1 declares Chromium only in the Playwright run; Firefox and Safari are "declared but not checked". No row names `<dialog>`, `showModal()`, `closedby`, `command`, `commandfor`, the `close` event or Invoker Commands. So every `yes` or `partly` row below is `support: unclear`.

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `core/components.js:124-128` document click (`data-opens`) | A click on any element with `data-opens="<id>"` (not while open) calls `rememberOpener` and `showModal()` | partly | `<button command="show-modal" commandfor="<id>">`; MDN button page: "The button will show a `<dialog>` as modal. If the dialog is already modal, no action will be taken." Chromium run: the command button opened the dialog with no script. | support: unclear | Native does the open only for a command button. Every opener in the repo is a `data-opens` button (see Searched), so each would change first. |
| `core/components.js:126` and `lib/dialog-focus.js:19` `rememberOpener` | Saves `document.activeElement` before opening | partly | Chromium run: focus returns to the opener natively, for a command button and for a script `showModal()` followed by `close()`, so the saved element is not needed there. Not checked: Firefox, WebKit, and a click on a non-focusable opener. | support: unclear | Kept until the other browsers are checked (see Open for Marcos). |
| `core/components.js:127` `el.showModal()` | Opens the dialog as modal: top layer, backdrop, rest of the page inert, focus on the first focusable item | yes | `HTMLDialogElement.showModal()`. MDN: "Modal dialog boxes block interaction with other UI elements, making the rest of the page inert." and "focus is set on the first nested focusable element." Chromium run: first input focused on open. | support: unclear | Native does the work. A script call still needs the method; the only caller is this line. |
| `core/components.js:130-132` click on the dialog or `[data-close]` | A click on the dialog itself (its backdrop: the dialog has no padding) or on `[data-close]` calls `el.close()` | partly | `<button command="close" commandfor="<id>">` for `[data-close]`; `closedby="any"` on the dialog for a click outside it. Chromium run: with `closedby="any"` a backdrop click closed the dialog; with the default it did not. | support: unclear | `closedby` is a newer attribute; MDN says "Some parts of this feature may have varying levels of support" on the dialog page. Checked in Chromium only. |
| `core/components.js:134` and `lib/dialog-focus.js:33-47` `keepTabInside` | On Tab or Shift+Tab in the open dialog: Tab on the last item goes to the first, Shift+Tab on the first to the last | no | none. Chromium run, with no script trap: Tab on the last control moved focus out of the dialog (`inside: false`). The repo's `tests/e2e/modal.spec.mjs:58` ("native check", issue #1532) asserts the same, and passed on phone, tablet and desktop when run on 2026-12-24. | n/a | The browser does not keep focus inside an open `showModal()` dialog. Only in Chromium so far. |
| `lib/dialog-focus.js:5-13` FOCUSABLE | A list of selectors for focusable elements | no | none | n/a | No HTML element or API returns the focusable items of a container. |
| `lib/dialog-focus.js:22-27` `returnFocus` and `core/components.js:135` `close` listener | Puts focus back on the saved opener when the dialog closes, if it is still connected | partly | The browser's own return on close. Chromium run: focus returned to the opener after `command="close"`, and after a script `close()`. MDN's text read did not say it. | support: unclear | Same as `rememberOpener`. The `close` event itself is native; the focus part is the one above. |
| `core/components.js:23-26` `listen`; `:29` `all` | Adds and removes listeners; calls the stops of a dialog | no | none | n/a | Plumbing for the JS that stays. Not HTML behavior. |
| `core/components.js:22` `iconClass` | Builds an icon class. Not dialog behavior. | n/a | n/a | n/a | Not JS behavior of Modal. Listed so the grep hit is accounted for. |
| `core/components.js:137` `define('modal', dialog)` and `:156` `define('drawer', dialog)` | Connects `[data-component="modal"]` and `[data-component="drawer"]` to `dialog()` | no | none | n/a | Registers the component. Drawer uses the same function, so Modal's changes also reach Drawer. |
| Escape closes the dialog | The browser closes a `showModal()` dialog on Esc. No JS for it. | yes | Default `closedby` for `showModal()` (MDN: "it behaves as if the value was `\"closerequest\"`"). Chromium run: Escape closed the dialog. | support: unclear | Not JS. Listed for completeness. |
| Focus on open | The browser focuses the first nested focusable element. No JS for it. | yes | Same as `showModal()` above. | support: unclear | Not JS. Listed for completeness. |
| `styles/components/modal.css:2-30`, `styles/base/animations.css:37-40` | Width, backdrop, look, open animation | n/a (CSS) | n/a | n/a | Not JS. Listed so the hits are accounted for. |

## Changes
- `core/components.js:124-128` (document click on `data-opens`): opener `data-opens="<id>"` → `<button type="button" command="show-modal" commandfor="<id>">`, and the listener (and the comment at `:120-121`) is removed once no opener uses `data-opens`. The openers to change first: `scripts/cases.mjs:55` (the Modal case's opener), `core/palette-cards.js:61` and `scripts/markup-renderers/forms.mjs:214` (the Add palette opener).
- `scripts/markup-renderers/overlays.mjs:31-36` (`closeIcon` and `closeLabeled`, the Close buttons of Modal and Drawer): `data-close="true"` → `command="close" commandfor="<the dialog's id>"`. Both functions need the dialog's id as a new argument. Also `scripts/markup-renderers/forms.mjs:202` and `core/palette-cards.js:65` (the dialogs' Close buttons): `data-close` → `command="close" commandfor="<id>"`.
- `scripts/markup-renderers/overlays.mjs:106` (the Modal's `<dialog>`): add `closedby="any"` (replaces the backdrop click in `core/components.js:130-132`) and an `id` from the caller, which `commandfor` needs (the renderer sets no id today). Drawer's `<dialog>` at `overlays.mjs:113` shares `dialog()`, so its Close and backdrop change in the same round (its own audit).
- `core/components.js:130-132` (click on the dialog or `[data-close]`): removed once the Close buttons are command buttons and the backdrop is `closedby="any"`, both in the same round.
- `core/components.js:126`, `lib/dialog-focus.js:19-27` and `core/components.js:135` (focus on open and close): removed only after Firefox and WebKit show that the browser returns focus to the opener, and a support decision lists it (see Open for Marcos). Not in the first round.
- `tests/e2e/modal.spec.mjs:12, 35, 64, 97` and `tests/e2e/drawer.spec.mjs:12, 35, 64`: the openers are found by `[data-opens]`; their selector changes with the opener markup (to the command button). The "native check" test at `modal.spec.mjs:58` stays.
- No change: `core/components.js:134` and `lib/dialog-focus.js:5-47` (Tab containment). The native check failed the browser's Tab behavior in Chromium, so the trap stays.

## JS still needed
- `core/components.js:127`: `el.showModal()` stays for any script that opens a dialog with no button. Native cannot: a command button needs a button to be pressed, and nothing in the repo opens a dialog from script except this line.
- `core/components.js:134` and `lib/dialog-focus.js:5-13, 33-47` (keepTabInside and FOCUSABLE): stays. Native cannot keep Tab inside the dialog: Chromium run and the repo's native check, both on 2026-12-24, show focus leaving the dialog on Tab.
- `core/components.js:23-29` (`listen`, `all`): plumbing for the JS that stays.
- `core/components.js:126`, `:135` and `lib/dialog-focus.js:19-27` (rememberOpener, returnFocus): stays until the browsers are checked (see Open for Marcos). Native restores focus in Chromium; that is not yet shown for the other browsers.

## Open for Marcos
- `support: unclear` (rule 62, not decided here): every `yes` and `partly` row. None of `<dialog>`, `showModal()`, `close()`, the `close` event, `closedby`, `command`, `commandfor` is in `docs/SUPPORT-MATRIX.md`. The matrix tests Chromium only, so all rows are Chromium-only facts.
- Not checked: Firefox and WebKit, for the focus return on close, `closedby` and the `command` attributes. Playwright has both engines installed in this environment (`ms-playwright/firefox-1572`, `webkit-2388`), so a run is possible with `npx playwright test tests/e2e/modal.spec.mjs --project=…`; the repo's config lists Chromium only, so a run needs a decision.
- Browser run that would settle focus return across browsers: with `command="close"` and a script `close()`, check that focus is on the opener. This is the one open question that changes the `rememberOpener` and `returnFocus` rows.
- Drawer (task 193, `docs/audits/native-first/drawer.md`) says `markup/reference.json` has `data-opens`. It does not: `grep -rn "data-opens" markup` returns nothing (checked 2026-12-24). The Drawer audit's Searched list is wrong on that one file; this audit does not change it.
