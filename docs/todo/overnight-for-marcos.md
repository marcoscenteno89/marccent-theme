# For Marcos: what needs you (overnight list, Hub, 2026-12-01)

Each item says what is needed and who gives it. Nothing here is urgent enough to stop the work; the rest of the queue runs.

## Decisions

1. **#276: keep Rank Math in wp, or rebuild the SEO rows in the theme?** (Decision 2). Options are in `docs/roles/seo.md` section 5.
2. **#276: buy Rank Math PRO for CSV redirect import?** (Decision 3). Free Rank Math adds one redirect at a time.
3. **Playwright and cases ports** (`playwright.config.mjs` hard-codes 4173; cases defaults to 4321). Two local sessions clash on one machine. Hub will write a small task to read the port from the environment. Your go is not needed for that; it is listed so you know why local runs go one at a time.
4. **#271: add an autoPlay case to the cases page** (for Chrome to check autoPlay on the page). It is a markup case change, so it needs your go. Until then autoPlay is covered by the e2e tests only.
5. **#270 and #194: OrbitClock and its sync** stay React-only. Your call on when to port them.

## Things only you can do

6. **Tags.** Pushing the theme release tags is yours (`docs/RELEASES.md`). Blocks (#254), patterns (#255) and kits (#256) pin the theme and wait on a tag or a commit.
7. **Repos outside Hub's scope.** Issues for marccent-patterns and marccent-kits cannot be opened from here. Those two pin bumps need opening by you, or give Hub access to those repos.
8. **Paper** (#258 merged): confirm pricing and export formats before any site uses Paper.

## Parked issues (open; no action tonight)

- #194: Orbit in dist (open until OrbitClock is ported; see 4 and 5).
- #227: plain-JS modal and drawer focus. Closes with task 021 (React removal).
- #201: layout has no case and no test file. Blocked behind #265 (layout React file, no task yet).
- #261 to #265: React calendar, compare, data-table, tag-input, layout. Each needs a task file before Code takes it.
- #266: the `lib/` helpers that import React. Touches every component; runs alone, last.
- #279: Form `success` prop (vanilla). Queued after #278 merges.
- #284: toast `title` and `maximum` have no markup element.
- #259: a content-folder step for non-WordPress adapters (site template).
- #267: skip `e2e` for docs-only PRs without blocking merges (Code, marccent-theme).
- #16 in marccent-blocks: `data-text`, `data-autoplay`, `data-interval` at the pin bump. Parked behind the theme's release.
- #288 and #289: Expand button narrow swap (task 024) and Radial menu ring (task 025). Both wait on #286.
- Blocked by your order: 003 (settings panel, #21), 007, 008, 009 (wording, rename, CSS scan). They wait until the vanilla migration ends.

## Not done tonight, on purpose

- Sites and django are frozen (PRODUCT-LINE.md section 3). Nothing changed there.
- No rule file changed. AGENTS.md, WORKING.md and PRODUCT-LINE.md stay as they are.
