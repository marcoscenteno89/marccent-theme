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

## Merges waiting on Marcos (open PRs, state at 2026-12-01 03:36)

The merge tool was denied by the auto-mode check, so these are not merged. Each one passes its checks (or is still running them). Only the merge itself waits.

| PR | What | Head | CI state at the time |
|---|---|---|---|
| #281 | Parallel Code sessions: rules and set-up (docs/PARALLEL.md) | 1b7641b | check and e2e: see PR |
| #285 | Task 019 open (visuals) | 65e2618 | see PR |
| #287 | Tasks 024 and 025 (follow-ups from 016), issue numbers corrected | ee2d46e | see PR |
| #290 | Task 017 done (no code), task 020 open with scenery parallax | 5a6cd7c | see PR |
| #291 | This file and the Chrome queue | e758c15 | see PR |
| #292 | Progress rule in AGENTS.md, code.md and chrome.md. Marcos asked for this rule in his own message on 2026-12-01 (03:34). The merge needs only his go. | bdaa0ac | see PR |

- **Todo (2026-12-02):** the OrbitClock pattern's time text is blank in html until a vanilla Clock exists: #348, which PR #283 provides (open, not merged). Both are in 1.0. Check the pattern on the cases page after #283 merges.

- **Todo (2026-12-02): planet names and facts.** A click on a planet showed its name and fact before the rebuild. In #349 nothing shows. Marcos's recommendation: a tooltip or popover on the planet button, which needs no link between the separate Orbits. Recommended fix (Claude): each Orbit dispatches a bubbling `orbit:pick` event, and one listener on the solar-system pattern's shared `.stack` container fills a centre readout (aria-live). The Orbits don't talk to each other; the event bubbles up. This keeps today's behaviour. Fallback: a native popover per planet. Marcos is doing it with Code in #349.

- **Todo (2026-12-02): Parallax takes child items.** Today Parallax has one speed for the whole element; each layer can't have its own. Wanted: a Parallax holding Parallax item children (an image and its speed), so an admin builds a section by adding images. In Blocks: a Parallax block holding item blocks. After 1.0. Issue #354, claimed by Marcos.

- **Todo (2026-12-02): wrapped libraries.** Wrap JS libraries (dayjs, Swiper, calendar, maps) behind our own settings, one file each. Eight proposed rules (licence, pinning, vanilla, fallback, exit plan) need Marcos's OK before docs/LIBRARIES.md. After 1.0. Issue #357, claimed by Marcos.

**Claimed by Marcos (2026-12-01):** Orbit and SolarSystem (#192, #270, #341). Agents leave them alone.

Give to: Marcos (merge the six, or give the merge permission back; #292 is already approved by his message).

## Task 019 (vanilla visuals): audit, 2026-12-01

- **Close task 019 without a code PR?** Canvas scanner (`watchCanvases`) and pause-offscreen (`watchOffscreen`) already run from `core/browser.js`, and the named canvas animations run from markup through `core/canvas-background.js`. Graph and AnimPlayer are in #301 and #303 (another session's work). Give: Marcos. Work saved: branch `claude/vanilla-visuals-019-audit`, head `3fae943`. PR: the audit PR (docs only).
- **Cases for the step-5 check** (375, 768, 1280 px): `canvas`, `canvas-scanner`, `pause-offscreen` and `animations` have no markup case (gaps #211, #218). Adding cases changes `markup/cases.json`, so it needs your go, like item 4. Give: Marcos. Work saved: branch `claude/vanilla-visuals-019-audit`, head `3fae943`.
