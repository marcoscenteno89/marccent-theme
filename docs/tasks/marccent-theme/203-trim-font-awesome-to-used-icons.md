# Task 203: ship Font Awesome icons the theme uses, not the whole set (only after Marcos's decision)

Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1096
Branch base: master
Give to: Code in marccent-theme
Blocked by: Marcos's decision card "Trim Font Awesome to only the icons the theme uses?" (posted 2026-12-17 in thread "Plan marccent-theme code optimization")
Needs Marcos: Choose one: trim to used icons (recommended), keep full set, or ship a choice of full or trimmed.
Decision: none

## Goal
If Marcos chooses trimming: `styles/fontawesome.css` imports every icon (`@fortawesome/fontawesome-free/css/all.css`, 74 KB minified of the 181 KB dist/marccent.css). Replace it with a build step that keeps only the icons named in markup and components, and keeps a documented way for a host to use the full set.

## Notes
- This task stays blocked until the decision is recorded in this file (set `Status: open` and the answer in Notes).
- The MDN check for `@font-face` `src` (does the `.ttf` fallback ever load in current browsers): NOT CONFIRMED. The MDN page https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/src does not say all current browsers support woff2. Check browser support on that page or another source before removing the `.ttf` fallback.
- A host that swaps `styles/fontawesome.css` (the WordPress plugin prints only a page's icons) must keep working. Test that path.
- Found by the 2026-12-17 optimization audit.
