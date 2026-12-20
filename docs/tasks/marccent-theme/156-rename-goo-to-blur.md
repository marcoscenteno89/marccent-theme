# Task 156: rename the Goo component to blur (after task 155 is merged)
Status: open
Repo: marccent-theme
Issue: none yet (create one, label `code`, `project: marccent-theme`, 1.0 milestone)
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 155 merged (the old Blur is gone, so the name `blur` is free).
Needs Marcos: none (decided by Marcos: rename Goo to blur; typed 2026-12-14)

## Why

The goo effect (the SVG filter that melts touching shapes) becomes the component `blur`. The name `goo` goes, with one exception: the hover class `hover-goo` stays as an alias, because saved pages and the theme's saved hover value use it (see the alias step).

## Removal process (AGENTS.md) applies

Step 1 list (before rename), checked on master 2026-12-14. Every use of Goo and the `goo` filter:

1. `components/ui/goo.js`: the React Goo (`data-component="goo"`, `<filter id="goo">`). Delete the file in the PR, after its vanilla twin (item 2) is on master. Its React use: `components/widgets/...` only through the markup, none found in a page.
2. `core/browser.js` lines 25 to 29 (`GOO` string, `id="goo"`, `data-component="goo"`) and lines 45 to 46 (the injection when `.hover-goo` or `[data-hover="goo"]` is on the page). Rename to `blur` and inject when `.hover-blur`, `.hover-goo` (alias) or `[data-hover="blur"]` is on the page.
3. `styles/hovers.css` lines 315 to 339 and line 388: every `.hover-goo` rule and `filter: url(#goo)`. Rename the filter to `url(#blur)`. Rename the class to `.hover-blur` and keep `.hover-goo` as a second selector in each rule (the alias). Do not remove the alias in this task.
4. `markup/settings.json` line 10: the Card `hover` choices list `"hover-goo"`. Add `"hover-blur"` and keep `"hover-goo"` (the alias). Line 34: the `"Goo"` entry. Rename it `"Blur"` with the same settings (`{}`), version 2 (a rename bumps the version).
5. `markup/cases.json` line 1018: the `"goo": [ ... ]` key. Rename to `"blur"`. The saved cases (the circles) are re-checked in Playwright (task 157 names the check).
6. `markup/reference.json` line 1093: the `goo` svg. Regenerate with `npm run markup`; do not hand-edit.
7. `scripts/markup-renderers/motion.mjs` lines 68 to 71: the `goo:` renderer. Rename the key to `blur:` and its filter id to `blur`. Note: the old `blur` renderer is deleted by task 155, so the key is free.
8. `tests/e2e/goo.spec.mjs` line 4 (`checkComponent("goo")`): rename the file to `tests/e2e/blur.spec.mjs` and the call to `checkComponent("blur")`. (Task 155 deletes the old `blur.spec.mjs`, so the file name is free after 155.)
9. The Clock flip and the countdown use the goo filter with ids `gooid-N` (see task 157). Do not change them here.
10. Docs: `docs/roles/designer.md` line 104 (`.hover-goo` in the list): add `.hover-blur` and say `.hover-goo` is the alias. `docs/tasks/chrome/012-blur-goo-cases-pr-382.md` and `docs/PRIORITY.md` line 75: leave (historical Chrome task); the PR body says so.
11. The saved theme hover value: the theme saves a hover choice in the browser for 7 days (Marcos's note, 2026-12-14). Code finds where (grep `hover` in `lib/singleton.js`, `lib/theme-scope.js` and `core/browser.js`), and the saved value `goo` must still work: read it as `blur`. Show the exact lines in the PR body. If it cannot be found, stop and say so.
12. Tickets: #362 (blur case with no shapes) and #382 move to this task: their case is now the renamed `blur` case. Comment on each (Hub does the comment after merge).

## Steps

1. Branch `claude/156-rename-goo-to-blur` from master (after task 155 is on master).
2. Do items 1 to 11. Paste the diff stat.
3. Run `git grep -n -i "goo" -- ':!CHANGELOG.md' ':!docs/archive' ':!docs/tasks/chrome' ':!docs/triage'` and paste the output. Each remaining line is one listed as "kept" in this task (the `hover-goo` alias, the `goo-digit` items for task 157, the Google Maps words, which are not this component).
4. Run `npm run markup`, `npm run build`, `npm test`, `npm run conformance`. Paste the last line of each.
5. Playwright (no login) for the `blur` case at 375, 768 and 1280 px, light and dark, axe serious and critical; screenshots in the PR body.
6. Open the PR. Do not merge; Hub merges under the gate.

## Done when

- The grep in step 3 shows only the kept lines, the four commands pass, and the Playwright check is in the PR body.
