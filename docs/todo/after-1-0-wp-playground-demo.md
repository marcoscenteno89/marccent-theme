# After 1.0: WordPress Playground demo, so visitors can try the Marccent blocks

Status: open (after 1.0, not blocking the theme work). Found 2026-12-07 (Marcos: "todo wp install wordpress playground in wp demo site so users get to use the custom marccent blocks").
Issue: marccent-blocks #<see the issue line below>. Code work: the Code agent in marccent-blocks, once 1.0 is released.
Hosting of the demo site is still Marcos's open decision (see Open questions).

## Goal

A visitor opens the WP demo site and gets a WordPress Playground (a WordPress that runs in the browser, no install) with the Marccent blocks plugin and the Marccent theme already active. They can add and edit the custom blocks and see them work, without installing anything.

## Facts to start from (read on master)

- The blocks plugin is `marccent-blocks` (the core WP plugin, adapter over marccent-theme). It is the package to install.
- The theme is `marccent-theme`'s WP adapter (`marccent-wp`). Both must be active for the blocks to look right.
- `wp.localhost` is the test bed, not a product (PRODUCT-LINE.md section 1, 1.0 rule). The demo site is a separate, public thing, and it does not exist in the docs yet.
- Every site is frozen until 1.0 (PRODUCT-LINE.md section 3.5). This todo is after 1.0 on purpose.

## What to build (for the Code agent)

1. A file `playground/blueprint.json` in `marccent-blocks`. It is the Playground blueprint (WordPress Playground's JSON that sets up the site). It must:
   - set the WordPress version to a pinned release (choose the latest stable WordPress and write it in the file);
   - install `marccent-blocks` from this repo's release zip (give the URL as a placeholder `REPLACE_WITH_RELEASE_ZIP_URL` until a release exists, and say so in the PR body);
   - install and activate the `marccent-wp` theme the same way;
   - set the permalink structure to `/%postname%/`;
   - create one page with a sample of each block, so visitors see them at once.
2. A page or link on the demo site that opens the Playground with that blueprint. The link is the Playground URL with the blueprint as a parameter, in the form Playground documents (look it up on the official docs; do not guess the parameter name).
3. A test: open the Playground link in Chrome on the head commit and confirm the sample page loads with the blocks. Record the result in the PR body.

## Open questions (Marcos decides; do not guess)

- Where the demo site is hosted (still open, PRODUCT-LINE / Marcos's hosting decision).
- Whether the release zips come from GitHub releases or another host.
- Whether the demo may use a public Playground URL that someone else runs, or only the one built from this blueprint.

## Done when

- `playground/blueprint.json` is in `marccent-blocks` and opens in Playground with the blocks active.
- The demo site links to it.
- The open questions above are answered by Marcos and written here.
