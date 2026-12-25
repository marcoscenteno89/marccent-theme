# Task 226: Remove the dead .animation-caption class from carousel.css
Status: done (2026-12-24, PR #1342 merged; .animation-caption gone from master)
Repo: marccent-theme
Issue: marccent-theme#1337
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: Marcos, 2026-12-24: remove the class; add no class in its place (no .text-mode).

## Goal

Delete one rule that no element uses. Nothing renders differently afterward.

## Files

- `styles/components/carousel.css` (line 30): the rule `.animation-caption { color: var(--light); }`. Delete that line only.

Nothing else. Do not touch `.animation-picker` or `.animation-picker-art` (lines 28-29): they are not part of this task.

## Evidence (checked on master 83b9361)

- An exact-token search for `animation-caption` in core, lib, scripts, markup, tests, docs and styles finds only the rule itself.
- No builder makes a class name starting `animation-` (no template string such as `animation-${...}`).

## Exact steps

1. Confirm the reference count is zero, and print it:
   `git grep -n -E "(^|[\"' ])animation-caption([\"' ]|$)" -- core lib scripts markup tests docs styles`
   Expected output: only `styles/components/carousel.css:30`. If anything else prints, stop and report it.
2. Delete line 30 of `styles/components/carousel.css`.
3. Run `npm test`. Expected: exit 0.
4. Run `git grep -n "animation-caption"` and confirm no output.

## Done when

- The line is gone, `npm test` passes, and the grep in step 4 prints nothing.
- The PR body says "Closes #1337" and names the commands and their output.
