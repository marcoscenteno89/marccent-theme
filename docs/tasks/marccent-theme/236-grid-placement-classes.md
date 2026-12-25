# Task 236: Add grid-left, grid-right, grid-top, grid-bottom and grid-center; replace .content-start, .cols-end, .content-center and .cols-center
Status: open
Repo: marccent-theme
Issue: marccent-theme#1376
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: Marcos, 2026-12-24: "lets do A, however we might need to get rid of the other ones and do a search and replace" (typed in the thread). Then Marcos tapped option B on the decision card "Replace .content-center and .cols-center with grid-center?" (card cmsg_01FEu4pTNugpkPiLbJBAPAbsVy46VJCGzHMmGix9TGkodb, 2026-12-24 04:24 UTC): replace both with grid-center, including the rendering change, which this task checks. Task 234 (.place-center) and 235 (.inline-row) are approved by Marcos 2026-12-24 (typed): "okay i approve .place-center and .inline-row for now".
MDN page checked: https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content , https://developer.mozilla.org/en-US/docs/Web/CSS/align-content , https://developer.mozilla.org/en-US/docs/Web/CSS/place-content

## Goal

1. Add five generic classes for grid containers: `grid-left`, `grid-right`, `grid-top`, `grid-bottom`, `grid-center`.
2. Replace the four old classes that overlap them, and remove their rules: `.content-start` becomes `grid-top`, `.cols-end` becomes `grid-right`, `.content-center` becomes `grid-center`, `.cols-center` becomes `grid-center`.
3. Leave every other old class as it is (see "Stays").

The two replacements of `.content-center` and `.cols-center` are NOT render-neutral. `grid-center` centers both axes; `.content-center` centers only vertically and `.cols-center` only horizontally. A grid taller or wider than its tracks will move its tracks on the other axis too. That is the change Marcos chose. The checks below find every place it shows, and a difference must be reported, not fixed around.

## What each new class does

Each class sets one property on a grid container (MDN):

| Class | Declaration | Axis | Meaning |
|---|---|---|---|
| `grid-left` | `justify-content: start;` | horizontal | the column tracks sit at the start (left in LTR) |
| `grid-right` | `justify-content: end;` | horizontal | the column tracks sit at the end (right in LTR) |
| `grid-top` | `align-content: start;` | vertical | the row tracks sit at the top |
| `grid-bottom` | `align-content: end;` | vertical | the row tracks sit at the bottom |
| `grid-center` | `place-content: center;` | both | the track block sits in the middle of the box |

`place-content: center` is the shorthand for `align-content: center` plus `justify-content: center`.

`grid-center` is NOT:
- `.center` (styles/layout.css:130): `display: grid; place-items: center; grid-auto-flow: column;`. `place-items` centers each child inside its own cell. Element class, different property.
- `.place-center` (task 234): `place-items: center`. Child centering. Different property. Not replaced.
- `.col-center` (layout.css:131): stacks children and centers them. Element class. Stays.

`justify-content` and `align-content` only show when the tracks do not fill the grid box. A plain `.grid` uses `repeat(auto-fill, minmax(…, 1fr))`, so its columns fill the width. The new classes show on `.auto-cols` and `.row-wrap`-style grids (content-sized tracks) and on any grid taller or wider than its tracks.

## Verified before writing (master 9e6000d)

- `.content-start` (styles/layout.css:109), `.content-center` (layout.css:110), `.cols-center` (layout.css:20), `.cols-end` (layout.css:21), `.cols-between` (layout.css:22). Comment at layout.css:28-29 says "centered with .cols-center" (update to grid-center).
- No selector named `grid-left`, `grid-right`, `grid-top`, `grid-bottom` or `grid-center` exists in `styles/`.
- `.scroll-x` (styles/utilities.css:114) sets `justify-content: safe center;`. It is a scroll rule, not a placement class. It stays.

## Files and edits (marccent-theme only)

1. `styles/layout.css`, inside `@layer layout`, after `.content-center`'s line (110), add these lines (the position of the old `.content-start` line is replaced by `.grid-top`, see step 2):

```
/* Grid placement: where the grid's tracks sit inside the grid's box. Set on a grid container. They show only when the
   tracks do not fill the box (an .auto-cols or .row-wrap grid, or a grid taller or wider than its tracks). */
.grid-left { justify-content: start; }
.grid-right { justify-content: end; }
.grid-top { align-content: start; }
.grid-bottom { align-content: end; }
.grid-center { place-content: center; }
```

2. `styles/layout.css`: delete these rules: `.content-start` (line 109), `.content-center` (line 110), `.cols-center` (line 20), `.cols-end` (line 21, with its comment). Keep `.cols-between` (line 22). In the comment at lines 28-29 replace `centered with .cols-center` with `centered with grid-center`.

3. Replace `content-start` with `grid-top` (each use must be on a grid; read each line first):
   - `scripts/markup-renderers/layout.mjs:112`: `cx('grid cols-1 content-start', gap)`
   - `scripts/markup-renderers/motion.mjs:49`: `grid cols-1 content-start gap-sm text-center justify-center` (keep `justify-center`)
   - `scripts/cases.mjs:71` and `:75`: `grid cols-1 gap-sm content-start` (two places)
   - `scripts/markup-renderers/overlays.mjs:116`: `pad grid cols-1 content-start overflow-auto`
   - `scripts/markup-renderers/overlays.mjs:127`: `className: 'menu-vertical content-start'` (confirm the element is `display: grid`; if not, stop and report)
   - `core/palette-cards.js:72` and `core/design-cards.js:49`: `grid cols-1 gap-sm content-start h-100`
   - `docs/site-template/content-rules.md:91-92`: `gap: 'gap-sm content-start'` becomes `gap: 'gap-sm grid-top'`; the comment's `content-start:` becomes `grid-top:`

4. Replace `cols-end` with `grid-right`:
   - `scripts/markup-renderers/overlays.mjs:104`: `grid auto-cols cols-end items-center gap-sm pad` becomes `grid auto-cols grid-right items-center gap-sm pad`
   - `README.md:243`: `` `.cols-end` `` becomes `` `.grid-right` ``

5. Replace `content-center` with `grid-center`:
   - `scripts/markup-renderers/forms.mjs:111`: `grid cols-1 gap-sm justify-center text-center content-center ${extra}` becomes `... text-center grid-center ${extra}` (keep `justify-center`)
   - `scripts/markup-renderers/forms.mjs:113`: `grid cols-1 gap-sm span-2 row-span-2 content-center` becomes `... row-span-2 grid-center`
   - `README.md:243`: `` `.content-center` `` becomes `` `.grid-center` ``

6. Replace `cols-center` with `grid-center`:
   - `scripts/markup-renderers/layout.mjs:102`: `cols-center justify-center text-center` becomes `grid-center justify-center text-center` (keep `justify-center`)
   - `scripts/markup-renderers/overlays.mjs:100`: `grid auto-cols cols-center gap-sm` becomes `grid auto-cols grid-center gap-sm`

7. `README.md`: the layout bullet (around line 242-243) lists `.cols-between` and the new classes. Make one list: `.grid-left`, `.grid-right`, `.grid-top`, `.grid-bottom`, `.grid-center` (where the grid's tracks sit in its box), and keep `.cols-between`. Remove `.cols-end` and `.content-center` from it.

8. Run `npm run markup`. It regenerates `markup/reference.json`, which has `cols-center` at lines 247, 355 and 372 (and `content-center` in none). Expected: only these lines change.

## Stays (do not change; say so in the PR body)

- `.cols-between` (layout.css:22): no new class replaces it. Used in `docs/PATTERNS.md:64`.
- `.center` (layout.css:130), `.col-center` (layout.css:131): element classes.
- `.justify-center` (layout.css:116), `.justify-start`, `.justify-end`, `.items-*` (layout.css:111-115): item alignment, not track placement. Used on grids in `layout.mjs:87,113`, `motion.mjs:49`, `forms.mjs:111`, and others.
- `.place-center` (task 234) and `.inline-row` (task 235): approved, separate tasks. `grid-center` does not replace `.place-center`.
- `.scroll-x` (utilities.css:114): scroll rule.
- Component rules that set `justify-content` or `align-content` on their own elements (`styles/components/button.css:14,48`, `menu.css:8,24,25,34,35,187`, `marquee.css:19,30`, `clock.css:43`, `form.css:33`). Component internals, stay.
- `docs/tasks/**` (history, including 009, 201, 231 and this task's own history), `CHANGELOG.md`: do not edit.

## Downstream (not in this PR; Hub files them after the theme release)

Other repos use the old names. They keep pinning the old theme until each is moved (rule 5, docs/AGENTS.md), so this PR does not touch them. Found by `gh api -X GET search/code` on 2026-12-24, default branches; read each hit before writing its task:
- `content-start` / `cols-end` (task 236 as first written): marccent-blocks (`src/blocks/stat-card/index.js`, `src/blocks/card/deprecated.js`, `src/blocks/card/index.js`, `inc/markup.php`, `tools/fixtures/0.3.1.json`, and `inc/markup.php` for cols-end); marccent-content (`blocks/loop/render.php`); marccent-patterns (`patterns/bento.html`, `patterns/footer.html`, `patterns/pricing.html`, `patterns/stat-card.html`); django-marccent (`marccent/templatetags/marccent.py`, `tests/markup-reference.json`); marccent-company (`docs/site-template/content-rules.md`).
- `cols-center`: marccent-blocks (`src/blocks/grid/deprecated.js`, `src/blocks/grid/index.js`, `src/blocks/menu/index.js`, `inc/markup.php`); marccent-patterns (`patterns/hero.html`); django-marccent (`marccent/templatetags/marccent.py`, `tests/markup-reference.json`).
- `content-center`: marccent-patterns (`patterns/hero.html`).

## Checks (run in this order; paste each command and its last 20 lines of output in the PR body)

1. Before any edit: `git grep -n "content-start\|cols-end\|content-center\|cols-center" -- styles scripts core docs README.md markup > /tmp/before.txt; wc -l /tmp/before.txt`. Paste the count.
2. `git grep -n "content-start\|cols-end\|content-center\|cols-center" -- styles scripts core README.md markup` after the edits. Expected: no output (docs/tasks and CHANGELOG are excluded and not edited). Paste it.
3. `git grep -n "grid-left\|grid-right\|grid-top\|grid-bottom\|grid-center" -- styles scripts core README.md`. Expected: the rules in layout.css, the markup edits in steps 3-6, and the README line.
4. `git grep -n "justify-content\|align-content\|place-content" -- styles/components`. For each rule, check whether its element can carry a grid-* class. If yes, a component rule wins (styles/layers.css), so stop and report it.
5. `npm run markup`, then `git diff --stat markup/reference.json`. Expected: only lines that carried `cols-center`, `content-start`, `cols-end` or `content-center` change.
6. `npm test`. Expected: exit 0. If a test fails, re-run only that test after each fix and say so.
7. Layout check (required, this is the rendering change Marcos chose). Run `npm run cases`. Playwright, Chromium, no login. Before any edit, make screenshots of the cases page at 375, 768 and 1280 px, light and dark, at deviceScaleFactor 2, and keep them. Then after the edits, make the same screenshots. Compare pixel by pixel. Every case that uses `forms.mjs:111`, `forms.mjs:113`, `layout.mjs:102` or `overlays.mjs:100` (the theme editor cards, the row-wrap with `cols-center`, the auto-cols modal footer) must match. Any difference: STOP, do not fix it around, and report the case name, the size, and the diff image. The change to grid-center moves tracks on the other axis, and that is what Marcos has to see.
8. Computed-style check on the cases page: for one `.grid-left`, `.grid-right`, `.grid-top`, `.grid-bottom` and `.grid-center` test container (an `.auto-cols` grid of 800x200px with two spans), print `getComputedStyle` `justify-content` and `align-content`. Expected: `start`, `end`, `start`/`start`, `end`, `center`/`center`. Paste the output.

## Done when

- Steps 1-8 pass (step 7 with no differences), and the PR body contains each command, its output, the before and after screenshot list, and one line per file changed.
- The PR body lists the "Stays" items with a reason, and the downstream hits as a list under "Downstream".
- The PR body says "Refs #1376" (not "Closes"). The issue closes after the downstream tasks are filed and the removal scan is clean.

## Notes

- Decision: Marcos tapped B on the card (replace both with grid-center). The render change is the reason for step 7; it is not a reason to skip the replacement.
- Name risk: `.place-center` (place-items) and `grid-center` (place-content) differ only by prefix. Say so in one line in the PR body.
- The earlier draft of this task (docs PR #1377, merged) said option A (keep both). This file replaces that answer.
