# Live preview: the owner's settings beside their own site

Status: spec, 2026-12-25, waiting for Marcos's approval. Issue: #232. No code changes with this document. The build issues in section 8 are filed after he approves it.

## Questions for Marcos

1. **What may an owner change?** WordPress's Site Editor already shows a template with its real content and a settings panel beside it, and Marccent Blocks' panels work there. A second screen that does the same is not worth building. Options:
   - **A (recommended): a short list the site's builder chooses.** The site's look, plus the settings of components already on the page. No adding, moving or deleting: that stays in the Site Editor. This is what makes it safe for someone who isn't a developer.
   - **B: the site's look only.** Mostly built today (section 2). It would not let owners change a template, which is what the issue asks for.
   - **C: everything the Site Editor does.** Not recommended, for the reason above.
2. **Who may open it?** Recommended: administrators only at first, as today. A lower role later needs its own permission, because the site's look is a site-wide setting.
3. **May an owner send the unsaved preview to someone else?** Recommended: no, not in the first version. It needs a link that works without signing in, which is the one way an unsaved change could leak.

The rest of this document assumes A, administrators only, and no shared links.

## 1. What it is

A page in the WordPress admin: a settings panel on one side, and a frame on the other that shows a real page of the owner's site. A change in the panel shows in the frame. Nothing changes on the public site until the owner presses Save.

Decided by Marcos (#232, 2026-12-25): the preview shows the owner's real content; WordPress first; the preview is its own theme component; it uses the generated settings panel (#21) and doesn't replace it.

## 2. What exists today

Read on 2026-12-25 in marccent-theme `0537f9c`, marccent-wp `ca7358e`, marccent-blocks `2f28711`, marccent-content `57d4b46`. Nothing was run in WordPress.

| Piece | Where | What it does | What is missing |
|---|---|---|---|
| A preview of the real site | marccent-wp, `assets/theme-options.js` (Appearance → Marccent theme) | Frames the home page with `?marccent_preview=1`, shows each change to the site's look at once, and saves on Save | Hand-built, and only the site's look |
| The preview's permission | marccent-blocks, `inc/assets.php`, `marccent_blocks_previewing()` | Administrators only; loads every design style and hides the admin bar | The server still renders the saved values, never the unsaved ones |
| The generated panel | marccent-theme, `core/settings-panel.js` | Draws any component's settings as a form, and reports each change through `onChange` | List, object and content fields are placeholders |
| The live theme | marccent-theme, `core/apply.js` | Puts a theme (colors, mode, design style, fonts, hover) on `<html>` | It saves every change in the browser (section 5) |

So the idea in #232, a frame showing a real page, already works for the site's look. **The theme needs no access to the site's data.** What is new is the shared component, component settings, and unsaved values on the server.

One thing to remove: marccent-wp works out the preview's colors with its own copy of the theme's color rules (`cssVars` in `theme-options.js`). It has no part for fonts, so a font change would not show. The frame should use the theme's own `core/apply.js`.

## 3. How a change reaches the frame

```
panel ──change──> preview component ──> can the frame show it alone?
                                         yes: message to the frame, which applies it
                                         no:  unsaved values to the server, frame loads the page again with them
Save ──> the site's normal save ──> the public site changes
```

**The parts and who owns them**

- **Theme, in the admin page:** `core/live-preview.js`, `data-component="live-preview"`. It holds the panel, the frame, the width buttons (phone, tablet, full), Save, Discard and "Not saved yet". It is given functions to call; it knows nothing about WordPress:
  - `render(values)`: stores the unsaved values and returns the address to load.
  - `save(values)`: saves them.
- **Theme, inside the frame:** a small receiver that applies a message and reports which component was clicked. It is loaded only in a preview.
- **WordPress (the adapter):** the admin page, the permission checks, `render` and `save`.

**The message.** `postMessage` with `{ type: 'marccent:preview', version: 1, scope, values }`. Each side checks that the message comes from the other's window and from its expected origin. `scope` is `site`, or a component's id (section 4).

## 4. What changes at once, and what loads the page again

| Setting | How | Why |
|---|---|---|
| Palette, dark and light colors, mode, glass, design style, default hover, CSS variables | At once | `core/apply.js` already does it on `<html>`. The preview loads every design style |
| The four role fonts | At once | `core/apply.js` loads the font it needs |
| A component's setting that only swaps one class for another, from its `choices` (padding, gap, surface, hover) | Page loads again in version 1; at once later | The markup in the page doesn't say which class came from which setting, so swapping it in the browser is a guess |
| Text, links, images, lists, on/off settings that add or remove markup | Page loads again | Only the server writes the markup. Building it in the browser too would be a second renderer to keep the same |
| What visitors may change, tracking, cookie banner | Page loads again | The server decides what is printed |

**Loading again:** 400 ms after the last change. The old page stays in view until the new one is ready, at the same scroll position. If it fails, the old page stays, with a message and a Try again button.

**Which component:** in a preview only, the server adds `data-preview-id` to each Marccent block: the template or post it is saved in, and its place in the block tree. Clicking a component in the frame opens its panel. The public page never has the attribute. A saved document that changed since the panel opened is refused on Save, because the places may have moved (section 5).

WordPress's own single-block preview (`/wp/v2/block-renderer`) is not enough: it renders a block with no inner blocks, so a Section or a Card would come back empty.

## 5. Nothing is public until Save

**On the server**
- Unsaved values are kept per user, for one hour, under a random id. They are never written to the site's setting, a template or a post.
- The page uses them only when all three are true: the request carries the id, the signed-in user is the one who made it, and that user has the permission. Otherwise it renders the saved site.
- The values go through the same checks as a save, before they are used (`marccent_wp_theme_sanitize`, and each setting's `sanitize` in `markup/settings.json`).
- They are put in through two WordPress filters, for that request only: `pre_option_marccent_defaults` for the site's look, and `render_block_data` for a block's settings.
- A preview page is sent with no-cache headers and `noindex`, so a page cache or a search engine never keeps it. A cache in front of the site must skip addresses with `marccent_preview`; the setup guide has to say so.
- The site may be framed by its own admin only (`frame-ancestors 'self'` on preview pages). When the admin and the site have different addresses, the admin's address is added.

**In the browser**
- The theme saves every change in the visitor's own browser (`localStorage`, `lib/singleton.js`). The frame has the same address as the site, so a preview would overwrite the administrator's own choices, and those choices could cover the preview. In a preview the theme reads and saves nothing there.
- Links in the frame stay in the preview. Forms in the frame are not sent.

**Save** writes the site's look to `marccent_defaults` and a component's settings to its template or post, which keeps WordPress's own revisions. If someone else saved the same document since the panel opened, Save stops and says so. **Discard** goes back to the saved values. Leaving with unsaved changes asks first, as today.

## 6. A new site with little content

The preview shows what a visitor would see, and doesn't make up content.

- The first page shown is the home page. The page list has only published pages.
- An empty part shows the text the site already has for it. If it has none, the preview outlines the part and names it ("Services: nothing here yet"), with a link to the screen where it is filled in. The outline is never on the public page.
- A site with no pages shows the pattern that its kit starts with, if there is one, and otherwise a link to create a page.

## 7. The content editor's preview (marccent-content #13 and #38)

They stay separate. Those issues fix what the block editor shows for one value: a related post, a count or a sum. This preview shows a whole page that the server renders, so those values are already right in it. They share no component, and neither waits for the other.

## 8. Build issues, in order

Filed after approval. Each one waits for the one before it, except where noted.

1. **marccent-theme: a preview mode for the theme.** In it, the theme reads and saves nothing in the browser.
   Done when: a test shows that a change in preview mode reaches the page and leaves `localStorage` as it was, and that without it nothing is different.
2. **marccent-theme: the live-preview component and the frame's receiver.** Panel, frame, widths, Save, Discard, messages, and loading again.
   Done when: on the cases page, with a stand-in site, a color shows with no page load; a text setting loads the frame again and keeps its scroll position; a message from another origin is ignored; it works with the keyboard; axe finds nothing serious; it passes at 375, 768 and 1280.
3. **marccent-theme: release** with 1 and 2, then move marccent-blocks' pin to it.
4. **marccent-blocks: unsaved values in a page.** Store them, check who asks, apply them with the two filters, and add `data-preview-id`.
   Done when: tests show the owner of the id sees the unsaved value; another administrator, a signed-out visitor and an expired id see the saved one; the public page is byte for byte the same as before; a value that a save would refuse is refused here.
5. **marccent-wp: Appearance → Marccent theme uses the component.** The hand-built page, its color rules and its inline CSS go. This closes marccent-wp's part of #21.
   Done when: every setting on today's page is there, saves the same `marccent_defaults`, and shows in the preview, fonts included.
6. **marccent-wp: component settings in the same screen.** Click a component in the frame, change it, save it to its template or page. The site's builder sets which components and settings an owner sees.
   Done when: an owner changes the hero's text and padding on the home page, sees both before saving, and the public page changes only after Save.

Not in these issues: a list, object or content field in the generated panel is still a placeholder. Issue 6 shows "Edit in the Site Editor" for those until the panel has them.

## 9. Not checked

- Whether `render_block_data` reaches every Marccent block inside template parts, patterns and loops. Issue 4 starts by testing that. If it doesn't, the unsaved copy has to replace the whole template for that request.
- How long a page takes to load again on a real site. Above about a second, the "at once later" row in section 4 becomes worth building.
- WordPress code was read from its development version on 2026-12-25 (`render_block_data`, `pre_option_*` and the block renderer), not run.
