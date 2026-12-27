# Live preview: an owner's settings panel beside the owner's real page

Status: spec, proposed 2026-12-26 for Marcos's approval (issue #232, first step). No code yet: the build issues in section 7 are filed after Marcos approves this file. Where it says "decided", do not change it without Marcos.

## Open questions for Marcos (answer these first)

1. **Which page does the preview open by default?** Proposal: the site's front page. The owner can pick any published page or the page they came from in the editor. Decide: default page only, or the owner's choice too?
2. **Which settings does the v1 panel edit?** Proposal: the site-wide theme only (palette, mode, glass, design style, hover, the four role fonts). Block settings (a Hero's text, a Grid's columns) come in v2, when a block can be clicked in the frame. Decide: is that the cut?
3. **Who may see another owner's draft?** Proposal: no one but its author. A second administrator who opens the preview starts a draft of their own.
4. **Does the preview get a markup case and a `markup/settings.json` entry?** PRODUCT-LINE.md section 4 says every component has a markup case, and `npm run conformance` reads each setting from a component's entry. The preview is a host for other components, not HTML of its own. Proposal: it is a plain-JS module in `core/` with no markup case, listed in `markup/coverage-gaps.json` with the reason. Decide: is that a rule, or a one-off for this component?
5. **Empty site:** when the page has no content, do we show it empty with a message (proposed), or offer to add the starter page from the kit (which is then real content the owner chose to add)? See section 4.

## 1. How the real content gets in

**The idea, tested on paper:** the preview is a frame that loads a real page of the owner's site. The panel does not send content. It sends only the settings the owner changed, and the theme in the frame applies them. The theme never reads the site's data.

Walk-through, with a page that has a Hero, a Grid of three cards and a Footer:

- The owner opens the preview. The admin screen shows the panel on the left and an `<iframe>` on the right. The iframe's `src` is the page's public URL plus a preview token (see section 3).
- WordPress renders the page as it would for a visitor, from the block editor's saved content, through Marccent Blocks. The frame is a normal page: it has the theme's CSS and the theme's plain-JS runtime (`dist/`).
- The owner changes the primary colour. The panel posts one message to the frame: `{ type: "draft", settings: { palette: … } }`. The frame builds a `Theme` from the draft and calls `applySiteTheme(theme)` (`core/apply.js`). That function already puts the colours, mode, glass, design style, hover and fonts on `<html>`. Nothing is reloaded and no server call is made.
- The owner changes a value that the page's markup depends on (section 2). The panel asks WordPress for a new frame: the same URL with a new token whose draft holds the change. WordPress renders the page again with the draft applied.

Why the theme needs no data access: the content is the page WordPress renders. The theme only supplies three things: the panel (generated from the settings files by `core/settings-fields.js`, #21, closed), the frame-side listener that applies drafts, and the message protocol. The theme stays a set of components and runtime; the site supplies the content.

**What WordPress must provide** (the adapter's job, `marccent-wp`; the theme never does it):

1. An admin screen, "Live preview", for users who may edit the theme. It draws the panel (the theme's `SettingsPanel`) and the iframe.
2. A preview URL for any published page: the page's normal URL plus a token. The page renders with the normal front-end code path, so the preview matches the public page.
3. A private draft store: one record per user and page, with the draft settings. It is not in the public settings and is never autoloaded. It is deleted on Save or Discard.
4. A REST endpoint, nonce-checked, that writes the draft and returns a new token. Only the author of the draft may write it.
5. The render-time overlay: when a request carries a valid token, the page's block render reads the draft and applies it. Markup-changing settings are applied in the block render (`marccent-blocks`); site-wide settings are applied by the frame script. Without a valid token the overlay does nothing.
6. Save: the draft is copied to the saved settings through the same save path the settings panel uses today, then the draft is deleted. Discard deletes the draft.

## 2. What changes in the frame at once, and what needs a new render

**In the frame at once (no server call), through `applySiteTheme`:**

| Setting | How the frame applies it |
|---|---|
| Palette (primary and secondary colours) | `paletteVars` on `<html>` (the colour variables in `styles/defaults.css`) |
| Mode (light or dark), `dark` and `light` colours | `data-theme`, `--dark`, `--light` |
| Glass | the `glass` class on `<html>` |
| Design style | `data-design` on `<html>` |
| Default hover | `data-hover` |
| Role fonts (body, heading, display, mono) | `--font-*` variables; a font the frame has not loaded yet is linked first (`lib/fonts.js`, `loadFonts`) |

Checked by reading `core/apply.js` on 2026-12-26: `applySiteTheme` already does all of these, so the frame needs no new styling code.

**Needs a new render (a new frame with a token):** every component setting, because the adapter writes each one into the HTML. That covers the `text`, `number`, `boolean` and `content` settings, the `list` settings, every `class` setting (the class is in the markup), and every `url` setting. Checked on 2026-12-26 from `markup/settings.json`: 295 settings, of which 104 are `text`/`text`, 55 `number`, 43 `content`/`html`, 40 `text`/`class`, 37 `boolean`, 9 `list`, 8 `url`, 2 `object`. (The count is of the file as it is in the repo on that date.)

Rule for the build: a setting is "in the frame" only if `applySiteTheme` already applies it. Anything else takes the re-render path. This is conservative on purpose: a re-render is slower but always correct.

Flicker: a re-render replaces the frame. The frame keeps its scroll position through the `#anchor` the panel passes. The panel shows "updating…" until the new frame has loaded.

## 3. Nothing public until Save, and who may open it

- **Nothing the owner tries is public until Save.** The draft is stored privately and is read only when a request carries a valid token. The public page never reads drafts: a request without a token gets the saved site, the same as it gets today.
- **Who may open the preview:** a logged-in user with the capability WordPress uses for the Customizer (`edit_theme_options`; administrators by default). The token is tied to that user and to a nonce, and it expires (the build sets the length, proposal 1 hour). A token is never printed in public HTML.
- **Preview responses are not cached and not indexed:** they send `Cache-Control: no-store` and `X-Robots-Tag: noindex`, and the page cache is bypassed for any request with a token.
- **Frame security:** the frame is the owner's own site, so it runs in the same origin as the admin. The frame accepts messages only from the admin's origin (`event.origin` check); the panel sends messages only to the frame's origin. The iframe has no `sandbox` attribute, because the frame needs to listen to messages and run the theme's runtime.
- **Drafts are per user (proposal, question 3).** A draft is deleted on Save, on Discard, or after 7 days without a change (the build sets the length).

## 4. A new site with little content

- The preview shows the page as it is saved. It does not invent content (no samples), because the decided rule is real content.
- If the page has no content, the preview shows what there is (possibly an empty page) with a line above the frame: "This page has no content yet. Add content in the block editor" and a link to edit it. The owner can still change the theme: the panel works on the empty page. Whether the palette, fonts and mode show on an empty page's parts (header, footer) depends on what the site renders there; the build issue checks it, this spec does not claim it.
- A new site with a kit installed already has the kit's starter pages. Those pages are real content the owner chose to import, so the preview shows them as they are. (Open question 5: whether to offer importing a starter page from the empty state.)
- If the site has no published page at all, the admin screen shows the message and the link to create one. There is no preview frame in that case.

## 5. Shared with marcoscenteno89/marccent-content#13?

**No code is shared in v1.** Checked on 2026-12-26 by reading the issue (marcoscenteno89/marccent-content#13, open, "The editor's preview"): it is a preview of a related Loop's output (the related posts, counts and sums) inside the content editor. It is a preview of data in the editor, not of the theme's pages in a frame, so it does not use the frame, the draft store or the message protocol. The two may agree on one thing: that the content editor's preview shows the same rendered output a visitor gets. If #13 is fixed by rendering Loops through the front-end render path, the live preview inherits that for free. I did not read marccent-content's code; this is from the issue text only.

## 6. The panel: one generated panel, not a second one

- The panel is `SettingsPanel` (`core/settings-panel.js`), which draws `settingsFields` (`core/settings-fields.js`) from `markup/settings.json` (issue #21, closed; checked 2026-12-26 with `gh issue view 21`). The preview adds no panel of its own.
- The site-wide fields (the palette, mode, glass, design, hover, the four role fonts) are not in `markup/settings.json`. The fonts are in `markup/site-settings.json`. The build issue decides where the other site-wide fields are listed so the generated panel can draw them. This is a build detail, not a design question.
- Gaps `settingsFields` already reports (list, object and content fields are placeholders) stay gaps in v1. The preview does not fill them.

## 7. The build issues, in order (one per repo; each waits for the one before it)

Order follows WORKING.md: core first, then the adapters that use it. Each issue starts after Marcos approves this spec. Each is filed with its own label; none is filed now.

1. **marccent-theme (`feature`, after the spec is merged): the preview component in `core/`.** Build `core/live-preview.js`: a frame half (listens for `{ type: "draft" }` messages from the admin origin and calls `applySiteTheme`) and a host half (`SettingsPanel` posts draft messages to the frame's origin). Document the message protocol in this file. Done when: a Playwright spec `tests/e2e/live-preview.spec.mjs` opens a frame with the test page, posts a draft that changes the primary colour and the body font, and asserts the computed `--primary` and `--font-body` on `<html>` change with no reload (no navigation event), and the spec fails on any console error. `npm test` passes.
2. **marccent-wp (`feature`, after 1 is released): the admin screen, preview URL, draft store and Save.** Build the "Live preview" admin screen, the token and the nonce-checked draft endpoint, the private draft store, the no-cache and noindex headers, and Save and Discard (same save path as the settings panel). Done when: a test on the wp site shows that a draft is not visible to an anonymous request, is visible with a valid token, is deleted on Save and Discard, and that a second user's token cannot write the first user's draft.
3. **marccent-blocks (`feature`, after 2 is released): the render-time overlay for block settings.** Make each block's render read the draft when a valid token is present, and apply it to the block's attributes. Done when: with a draft that changes a Hero's text, the preview frame shows the new text and the public page (no token) still shows the saved text.
4. **marccent-content: none planned.** Revisit only if Marcos decides #13 shares something with this (open question in section 5).

Blocked-by chain: 1 → 2 → 3. Each repo's issue names the one before it under "Blocked by" (PRODUCT-LINE.md section 8).

## What this spec does not do

- It does not build any of the above (this step is the spec only).
- It does not change the Django side (inactive, PRODUCT-LINE.md 3.5).
- It does not cover the content editor's preview (issue #13), beyond saying it is separate.
- It does not design the block-click selection in the frame (v2).

Give to: Marcos. Command to paste after the spec PR is merged, from the marccent-theme repo folder: `gh issue comment 232 -R marcoscenteno89/marccent-theme --body "Spec merged: docs/specs/live-preview.md. Answer the five open questions at its top, then I file the build issues in section 7."`
