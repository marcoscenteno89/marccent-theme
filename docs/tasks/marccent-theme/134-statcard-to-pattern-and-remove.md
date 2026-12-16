# Task 134: move StatCard to a pattern and remove it from the theme's components
Status: open
Repo: marccent-theme (PR 1), then marccent-patterns (PR 2)
Issue: a new issue is opened from this task (label code)
Blocked by: none
Needs Marcos: none. Marcos decided on 2026-12-13 that StatCard is a pattern: move it and remove it from components.
Branch base: master
Give to: Code in marccent-theme (PR 1), then Code in marccent-patterns (PR 2)

## Goal

StatCard is a pattern (docs/PATTERNS.md, PRODUCT-LINE 4.5.6): no behavior of its own. Its markup moves to `marccent-patterns/patterns/stat-card.html`, and the theme drops every trace of the component. Two PRs, in order: PR 1 removes it from the theme; PR 2 adds the pattern after PR 1 merges.

## Removal list (every use of StatCard on master, found by `git grep -n -i "statcard\|stat-card"`)

| File | Action |
|---|---|
| components/widgets/layout.js | Delete the StatCard function, its doc comment (about lines 92 to 128), and StatCard in the export on line 130. HexGrid, HexFlip, Timeline and TimelineItem stay. |
| markup/settings.json (line 62) | Delete the `"StatCard"` key. |
| markup/cases.json (line 1356) | Delete the `"statCard"` case list. |
| markup/reference.json (line 1530) | Regenerate with `npm run markup`. Do not hand-edit. |
| scripts/markup.mjs (line 52 import, line 270 renderer) | Delete the import and the `statCard:` renderer. Line 123 comments on the card-button looks: keep, unless it names StatCard only (then reword to "a card"). |
| components/widgets/card-button.js (line 3) | Keep CARD_BUTTON. Reword the comment if it names StatCard. |
| tests/e2e/stat-card.spec.mjs | Delete. The pattern gets its test in PR 2. |
| tests/e2e/card-button.spec.mjs | Keep (CARD_BUTTON stays). |
| docs/PATTERNS.md (line 271) | Row for StatCard: now the pattern `stat-card` in marccent-patterns. |
| docs/REACT-CLASSIFICATION.md (lines 28, 81, 104) | Mark the StatCard flags resolved by task 134. |
| markup/coverage-gaps.json | Remove any `statCard` entry. |
| docs/tasks/marccent-theme/100-statcard-to-pattern.md | Status: superseded by task 134. |

Question for Marcos (separate line, not in this PR's scope): tests/e2e/solar-system.spec.mjs tests a pattern (solar system lives in marccent-patterns). Remove it from the theme in task 104 or in a later task? Default in this task: no change to solar-system.spec.mjs.

## PR 1 (marccent-theme)

1. Make the changes in the table.
2. Run `git grep -n -i "statcard\|stat-card"` again. The only hits allowed are the docs rows that say "moved".
3. Run `npm run markup`, then `npm run markup -- --check`, `npm run conformance`, `npm test`. Paste the tail of each in the PR body.

## PR 2 (marccent-patterns), after PR 1 merges

1. Create `patterns/stat-card.html` with the markup from the reference (copy it from markup/reference.json case `statCard` before PR 1 removes it), so the HTML is byte-for-byte the same.
2. Use theme classes only. No CSS of its own (PRODUCT-LINE 4, rule 9).
3. Add a test that the pattern renders the reference markup.
4. Run `npm test` in marccent-patterns. Paste the tail.
5. Grep marccent-kits for `statCard` or `stat-card`. If it appears, run `npm run affected` there.
