# Task 100: move StatCard from the theme's components to a pattern
Status: superseded by task 134 (docs/tasks/marccent-theme/134-statcard-to-pattern-and-remove.md)
Repo: marccent-theme (and marccent-patterns, step 4)
Issue: none yet (Hub opens one with this PR; no Closes line)
Blocked by: none
Needs Marcos: none (Marcos chose "Move it to a pattern", 2026-12-11)
Branch base: master
Give to: Code in marccent-theme, then Code in marccent-patterns

## Why

`StatCard` (in `components/widgets/layout.js`) has no state and only arranges parts: a ring with an icon, a value, a label and actions. PRODUCT-LINE.md 4.5 rule 6 and `docs/PATTERNS.md` say such an arrangement is a pattern, never a component. It is in the theme as a component by mistake (`markup/settings.json` kind `component`, case `statCard` in `markup/cases.json`). See `docs/REACT-CLASSIFICATION.md`.

## Goal

StatCard is a pattern. The theme no longer has it as a component. Its markup lives in marccent-patterns as `patterns/stat-card.html`, and PATTERNS.md has its entry.

## Steps

1. In marccent-theme, read `components/widgets/layout.js` (the `StatCard` function, around line 108) and its `statCard` case in `markup/cases.json` (around line 1356). Write down the markup the case renders (run `npm run markup` if needed; do not edit `markup/reference.json` by hand).
2. In marccent-theme, remove `StatCard` from `components/widgets/layout.js` and its export. Remove the `StatCard` entry from `markup/settings.json` and the `statCard` case from `markup/cases.json`. Regenerate `markup/reference.json` with the project's own script and check the diff is only the removal.
3. Add the pattern's entry to `docs/PATTERNS.md`: what it is for, its parts (Card, shape-ring, icon, text), its admin data (none beyond the card's own content), and its markup file (`patterns/stat-card.html` in marccent-patterns). Use the same shape as the other entries in that file.
4. In marccent-patterns, add `patterns/stat-card.html` with the markup from step 1, using only classes the theme defines. Run that repo's `npm test`. Paste the output into the PR body.
5. Run marccent-theme's `npm test` and paste the output into the PR body.

## Done when

- `grep -rn "StatCard\|stat-card" components markup` in marccent-theme prints nothing except the PATTERNS.md entry.
- marccent-patterns has `patterns/stat-card.html`, and its `npm test` passes.
- Both PRs name the other in the body. The theme PR says "Refs #<issue>" for this task.
- Do not change any other component. Anything else you notice goes in your reply, not this change.
