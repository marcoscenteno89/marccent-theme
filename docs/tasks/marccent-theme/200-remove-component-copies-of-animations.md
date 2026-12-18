# Task 200: remove the component copies of animation classes (already in styles/base/animations.css)

Status: open
Repo: marccent-theme
Issue: marccent-theme#1093
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: Marcos, 2026-12-17 (card "Where should animation rules live"): animations.css only, as the 2026-12-11 rule is written. Component files keep only layout and colour.

## Goal
The 2026-12-11 rule (docs/AGENTS.md rule 15): every keyframe and animation class lives in `styles/base/animations.css`. The move left copies in the component files. Delete the copies, so each animation is defined once. No visual change.

## REMOVAL PROCESS (docs/AGENTS.md, PR #869)
Before deleting any rule, list every use. The `npm run css-duplicates` report (rendered and source checks) names these dup-class findings:
1. `.toast` in `styles/base/animations.css` and `styles/components/toast.css`.
2. `.spinner` in `styles/base/animations.css` and `styles/components/loading.css`.
3. `.loader-dots`, `.loader-bars`, `.loader-bar`, `.loader-flip` in `styles/base/animations.css` and `styles/components/loading.css`.
4. `.marquee-track` in `styles/base/animations.css` and `styles/components/marquee.css`.

For each, decide per copy:
- If the component copy only has the `animation:` declaration (or one that is identical to animations.css), DELETE the component copy.
- If the component copy has other properties (layout, colors) that the animations file does not, KEEP those properties in the component file and delete only the `animation` line.
- Keep every `@keyframes` block only in `styles/base/animations.css`. Delete any duplicate `@keyframes` in a component file.
Read both sides before you decide (the 2026-12-09 rule: show the code, do not call it a duplicate by its name).

## Files
- styles/components/toast.css
- styles/components/loading.css
- styles/components/marquee.css
- styles/base/animations.css (only if a copy there is missing a property the component file had)

## Exact steps
1. Create branch `claude/200-animation-copies` from master.
2. Run `npm run css-duplicates` and paste the dup-class lines in the PR body (before).
3. Make the deletions above, one file at a time.
4. Run `npm run build && npm run css-duplicates`. The four dup-class findings for these classes must be gone. Paste the output.
5. Run `npm test`. Paste the last lines.
6. Run `npm run e2e` (or the animation, loader and marquee specs at all three widths) and paste the pass counts.
7. Open the PR. Body starts with `Closes #N` once the issue exists.

## Checks
- `npm run css-duplicates` no longer lists `.toast`, `.spinner`, `.loader-*` or `.marquee-track` as dup-class.
- `npm test` passes.
- e2e for loader, marquee and toast passes at 375, 768 and 1280.

## Done when
Each animation class and keyframe is defined only in styles/base/animations.css, the four findings are gone, and the PR is open with the output pasted.

## Notes
Task 009 owns the duplicate-CSS script; this task is the cleanup it reports. Found by the 2026-12-17 optimization audit.
