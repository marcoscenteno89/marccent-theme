# Task 236: Add grid-left, grid-right, grid-top, grid-bottom and grid-center; replace .content-start and .cols-end
Status: open
Repo: marccent-theme
Issue: marccent-theme#1376
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: Two old classes overlap `grid-center` and are NOT replaced by this task: `.content-center` (align-content: center) and `.cols-center` (justify-content: center). Pick A (keep them, recommended) or B (replace them with grid-center, which also centers the other axis) on the decision card. This task does not depend on the answer.
Decision: Marcos, 2026-12-24 (typed in the thread): "lets do A, however we might need to get rid of the other ones and do a search and replace". Process now, per the thread. Task 234 (.place-center) and 235 (.inline-row) are approved by Marcos 2026-12-24 (typed): "okay i approve .place-center and .inline-row for now".
MDN page checked: https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content , https://developer.mozilla.org/en-US/docs/Web/CSS/align-content , https://developer.mozilla.org/en-US/docs/Web/CSS/place-content

## Goal

1. Add five generic classes for grid containers: `grid-left`, `grid-right`, `grid-top`, `grid-bottom`, `grid-center`.
2. Replace the two old classes that the new ones make redundant, and only those: `.content-start` becomes `grid-top`, and `.cols-end` becomes `grid-right`. Remove the two old rules.
3. Leave every other old class as it is (see "Stays"). Nothing renders differently, except that the removed names no longer exist.

## What each new class does (read this before editing)

Each class sets one property on a grid container. These are MDN facts:

| Class | Declaration | Axis | Meaning |
|---|---|---|---|
| `grid-left` | `justify-content: start;` | horizontal (inline) | the column tracks sit at the start (left in LTR) |
| `grid-right` | `justify-content: end;` | horizontal (inline) | the column tracks sit at the end (right in LTR) |
| `grid-top` | `align-content: start;` | vertical (block) | the row tracks sit at the top |
| `grid-bottom` | `align-content: end;` | vertical (block) | the row tracks sit at the bottom |
| `grid-center` | `place-content: center;` | both | the track block sits in the middle of the box, on both axes |

`place-content: center` is the shorthand for `align-content: center` plus `justify-content: center` (MDN). So `grid-center` centers on BOTH axes. It is NOT the same as:
- `.center` (styles/layout.css:130): sets `display: grid; place-items: center; grid-auto-flow: column;`. `place-items` centers each CHILD inside its own cell. `.center` is an element class, and `grid-center` is a container class. Different property.
- `.place-center` (task 234): `place-items: center`. Child centering, like `.center`. Different property.
- `.content-center` (layout.css:110): `align-content: center` only (vertical).
- `.cols-center` (layout.css:20): `justify-content: center` only (horizontal).

Important: `justify-content` and `align-content` only show when the tracks do NOT fill the grid box. A plain `.grid` uses `repeat(auto-fill, minmax(…, 1fr))`, so its columns fill the width and `grid-left` / `grid-right` show nothing there. They show on `.auto-cols` (max-content columns) and on a grid taller/wider than its tracks. The verification step below uses such a container.

## Verified before writing (master eba71bb)

- `.content-start` is at styles/layout.css:109: `.content-start { align-content: start; }`.
- `.cols-end` is at styles/layout.css:21: `.cols-end { justify-content: end; } /* the tracks packed at the end: a footer's buttons */`.
- `.content-center` (layout.css:110), `.cols-center` (layout.css:20) and `.cols-between` (layout.css:22) are NOT changed in this task.
- No existing selector in `styles/` is named `grid-left`, `grid-right`, `grid-top`, `grid-bottom` or `grid-center` (`grep -rn "grid-\(left\|right\|top\|bottom\|center\)" styles` prints nothing).
- `.scroll-x` (styles/utilities.css:114) sets `justify-content: safe center;`. It is a scroll rule, not a placement class. It stays.

## Files and edits

1. `styles/layout.css`, inside `@layer layout`, directly after line 110 (`.content-center`), add:

```
/* Grid placement: where the grid's tracks sit inside the grid's box. Set on a grid container. They show only when the
   tracks do not fill the box (an .auto-cols grid, or a grid taller or wider than its tracks). */
.grid-left { justify-content: start; }
.grid-right { justify-content: end; }
.grid-top { align-content: start; }
.grid-bottom { align-content: end; }
.grid-center { place-content: center; }
```

2. `styles/layout.css`: delete line 109 (`.content-start { align-content: start; }`) and line 21 (`.cols-end { justify-content: end; } ...`). Keep the comment on line 21 only if you move it into the `.grid-right` comment; otherwise delete it with the rule. Do not change lines 20 and 22.

3. Replace the class name `content-start` with `grid-top` in these files. Each use must be on a grid container (`display: grid` from `.grid`, `.cols-*`, `.auto-cols`, `.stack` etc.). Check each one with `grep -n "content-start" <file>` and read the line:
   - `scripts/markup-renderers/layout.mjs:112`: `cx('grid cols-1 content-start', gap)`
   - `scripts/markup-renderers/motion.mjs:49`: `class="bg border round pad grid cols-1 content-start gap-sm text-center justify-center"` (keep `justify-center`, see "Stays")
   - `scripts/cases.mjs:71` and `scripts/cases.mjs:75`: `class="grid cols-1 gap-sm content-start"` (two places)
   - `scripts/markup-renderers/overlays.mjs:116`: `class="pad grid cols-1 content-start overflow-auto"`
   - `scripts/markup-renderers/overlays.mjs:127`: `className: 'menu-vertical content-start'` (this goes into a grid via `layout: 'cols-1'`; confirm the element is `display: grid`, and if it is not, stop and report)
   - `core/palette-cards.js:72`: `'<div class="bg border round shadow pad grid cols-1 gap-sm content-start h-100">'`
   - `core/design-cards.js:49`: the same string
   - `docs/site-template/content-rules.md:92`: `gap: 'gap-sm content-start'` in the example, and the comment on line 91 (`content-start: the buttons keep...`) changes to `grid-top:`
   - `README.md`: no use of `content-start` (confirmed) — do not edit.

4. Replace `cols-end` with `grid-right` in these files:
   - `scripts/markup-renderers/overlays.mjs:104`: `class="grid auto-cols cols-end items-center gap-sm pad"` becomes `class="grid auto-cols grid-right items-center gap-sm pad"`
   - `README.md:243`: in the list of layout classes, `` `.cols-end` `` becomes `` `.grid-right` ``.
   - `docs/PATTERNS.md`: no use of `cols-end` (confirmed) — do not edit.

5. `README.md:243` also lists `.content-center`. Keep it (this task does not change `.content-center`).

6. Add to the README layout list (the same bullet as `.cols-between`, README.md:242-243), one line: `` `.grid-left`, `.grid-right`, `.grid-top`, `.grid-bottom`, `.grid-center` (where the grid's tracks sit in its box: horizontally, vertically, or both) ``.

7. Run `npm run markup`. It regenerates `markup/reference.json`. Expected: only the lines that now carry `grid-top` or `grid-right`.

## Stays (do not change, and say so in the PR body)

- `.content-center` (layout.css:110): used by `scripts/markup-renderers/forms.mjs:111` and `:113` and `README.md:243`. Stays until Marcos answers the decision card (see "Needs Marcos").
- `.cols-center` (layout.css:20): used by `scripts/markup-renderers/layout.mjs:102`, `scripts/markup-renderers/overlays.mjs:100`, `markup/reference.json:247`. Stays until Marcos answers.
- `.cols-between` (layout.css:22): used by `docs/PATTERNS.md:64`. No new class replaces it. Stays.
- `.center` (layout.css:130) and `.col-center` (layout.css:131): element classes. Stay.
- `.justify-center` (layout.css:116), `.justify-start`, `.justify-end`, `.items-center` (layout.css:112), `.items-*`: item alignment (`justify-items`, `align-items`), not track placement. Stay. Used on grids in `layout.mjs:87,102,113`, `motion.mjs:49`, `forms.mjs:111`, `overlays.mjs:104`, `README.md`, `docs/PATTERNS.md:103`.
- `.place-center` (task 234) and `.inline-row` (task 235): approved, separate tasks, untouched by this task. `grid-center` does NOT replace `.place-center`: different property (place-content vs place-items).
- `.scroll-x` (utilities.css:114): scroll rule. Stays.
- Component rules that set `justify-content` or `align-content` on their own elements (`styles/components/button.css:14,48`, `menu.css:8,24,25,34,35,187`, `marquee.css:19,30`, `clock.css:43`, `form.css:33`). They are component internals, not classes, and stay.
- `docs/tasks/**` and `docs/tasks/marccent-theme/009-findings.txt`, `201-remove-duplicate-utility-rules.md`, `231-calendar-day-generics.md`: historical records. Do not edit.
- `CHANGELOG.md`: history. Do not edit.

## Downstream (not in this PR; Hub files them after the theme release)

The old classes are used in the other repos. Those repos keep pinning the old theme until each one is moved (rule 5, docs/AGENTS.md), so this PR does not touch them. Found by `gh api -X GET search/code` on 2026-12-24, default branches; each hit must be read before a task is written:
- `content-start`: marccent-blocks (`src/blocks/stat-card/index.js`, `src/blocks/card/deprecated.js`, `src/blocks/card/index.js`, `inc/markup.php`, `tools/fixtures/0.3.1.json`); marccent-content (`blocks/loop/render.php`); marccent-patterns (`patterns/bento.html`, `patterns/footer.html`, `patterns/pricing.html`, `patterns/stat-card.html`); django-marccent (`marccent/templatetags/marccent.py`, `tests/markup-reference.json`); marccent-company (`docs/site-template/content-rules.md` etc.).
- `cols-end`: marccent-blocks (`inc/markup.php`); django-marccent (`tests/markup-reference.json`).
- Stays downstream for now: `cols-center` (blocks: `src/blocks/grid/*`, `src/blocks/menu/index.js`, `inc/markup.php`; patterns `hero.html`; django), and `content-center` (patterns `hero.html`).

## Checks (run in this order; paste each command and its last 20 lines of output in the PR body)

1. `git grep -n "content-start\|cols-end" -- styles scripts core docs README.md markup` — expected: no output except `docs/tasks/**` and `CHANGELOG.md` (history, not edited). Paste the output.
2. `git grep -n "grid-left\|grid-right\|grid-top\|grid-bottom\|grid-center" -- styles scripts core README.md` — expected: the five rules in `styles/layout.css`, the markup edits in steps 3-4, and the README line.
3. `git grep -n "justify-content\|align-content\|place-content" -- styles/components` — paste it. For each rule printed, check whether the element can also carry `grid-left`, `grid-right`, `grid-top`, `grid-bottom` or `grid-center` (the element is a grid container and has one of those classes). If one can, the component rule wins (styles/layers.css: component rules beat layout rules for the same property), so stop and report it.
4. `npm run markup` then `git diff --stat markup/reference.json`.
5. `npm test`. Expected: exit 0. If a test fails, re-run only that test after each fix and say so.
6. `npm run cases`, then in a browser (Playwright, Chromium from `/opt/pw-browsers/chromium` or the installed one, no login) load the cases page and run this script. It must print `true` for each row:
   - Make a test container: `<div class="grid auto-cols grid-right" style="width:800px;height:200px">` with two `<span>` children, inside `document.body`. Its computed `justify-content` is `end`. Repeat with `grid-left` (`start`), `grid-center` (`center` on both `justify-content` and `align-content`), `grid-top` (`align-content: start`) and `grid-bottom` (`align-content: end`), each with a 200px-high container. Report each computed value.
   - For `.content-start` and `.cols-end`, confirm they no longer exist: `[...document.styleSheets]` has no rule whose selectorText is `.content-start` or `.cols-end`.
7. Screenshot check: on the cases page, at 375, 768 and 1280 px, light and dark, the cases that use `.content-start` (the card, menu-vertical, palette and design cards) must look the same as before (before and after screenshots at deviceScaleFactor 2 in the PR body). Pixel-equal is required.

## Done when

- Steps 1-7 pass, and the PR body contains each command and its output, and the before/after screenshots.
- The PR body lists, for each file, the old name and the new name.
- The PR body lists the "Stays" items with the reason, and each downstream hit as a line in "Downstream".
- The PR body says "Refs #1376" (not "Closes"). The issue closes after the downstream tasks are filed and the removal scan is clean.

## Notes

- Why `grid-center` is both axes: Marcos's words "and center" were read as the centering counterpart to left, right, top and bottom. The one-axis centers already exist (`.cols-center`, `.content-center`), which is why they are on the decision card.
- If Marcos answers option B on the card, a second task replaces `.content-center` and `.cols-center` with `grid-center`. That is NOT render-neutral: `grid-center` also centers the other axis. Code does not start that second task without a new task file.
- Name risk: `.place-center` (place-items) and `grid-center` (place-content) differ only by prefix. The PR body must say so in one line.
