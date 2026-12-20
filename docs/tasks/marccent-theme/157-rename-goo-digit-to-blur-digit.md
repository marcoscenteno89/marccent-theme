# Task 157: rename goo-digit to blur-digit (after task 156 is merged)
Status: open
Repo: marccent-theme
Issue: none yet (create one, label `code`, `project: marccent-theme`, 1.0 milestone)
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 156 merged.
Needs Marcos: none (decided by Marcos: rename goo-digit to blur-digit; typed 2026-12-14)

## Why

`goo-digit` is the countdown's bars (blurred together by the goo filter). It becomes `blur-digit`. The `data-name="countdown"` and the countdown behaviour stay the same.

## Removal process (AGENTS.md) applies

Step 1 list (before rename), checked on master 2026-12-14:

1. `core/components.js` lines 237 to 240: the comment and `define('goo-digit', ...)`. Rename to `define('blur-digit', ...)`.
2. `core/countdown.js` lines 2 to 4: the comment naming `goo-digit`. Rename in the comment.
3. `scripts/markup-renderers/data.mjs` lines 26 to 29 (the `countdown` renderer emits `data-component="goo-digit"` and `filter:url(#gooid-…)`). Rename to `blur-digit`; the filter id becomes `blurid-…`.
4. `scripts/markup-renderers/visuals.mjs` lines 160 to 163 (the countdown case, `goo-digit`, `gooid-1`). Same rename.
5. `markup/reference.json`: the `goo-digit` entries at lines around 807 and 875, which include the Clock's flip faces (`gooid-1` to `gooid-6`). Regenerate with `npm run markup`; do not hand-edit.
6. The Clock flip faces (`data-face="flip"`) use the same filter and class. Find their CSS: `git grep -n "countdown-filter\|countdown\b" -- styles`. Rename only what names `goo-digit`; keep the class `countdown` (it is a class, not the component name).
7. `markup/cases.json`: any case that uses the countdown or the flip clock keeps its name; only the emitted markup changes (regenerated).
8. `tests/e2e/` files that check `goo-digit`: `git grep -n "goo-digit\|gooid" -- tests` and update each.
9. Blocks: the marccent-blocks countdown block uses the same markup. It is NOT changed here. It is parked in `docs/todo/marccent-blocks.md` (see that item).

## Steps

1. Branch `claude/157-rename-goo-digit` from master (after task 156).
2. Do items 1 to 8. Paste the diff stat.
3. Run `git grep -n -i "goo-digit\|gooid\|goo" -- ':!CHANGELOG.md' ':!docs/archive' ':!docs/tasks/chrome' ':!docs/triage'` and paste the output. Only the Google Maps words and the `hover-goo` alias may remain.
4. Run `npm run markup`, `npm run build`, `npm test`, `npm run conformance`. Paste the last line of each.
5. Playwright (no login) for the countdown and the flip clock at 375, 768 and 1280 px, light and dark, axe serious and critical; screenshots in the PR body.
6. Open the PR. Do not merge.

## Done when

- The grep in step 3 shows only the kept lines, the four commands pass, and the Playwright check is in the PR body.
