# Task 209: remove the unused coin flip hover (.hover-flip)
Status: open
Repo: marccent-theme
Issue: marccent-theme#1107 (bug, `project: marccent-theme`, `code`). The removal PR says `Closes #1107`.
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none. Marcos chose A on 2026-12-17 ("Remove the unused coin flip hover, or fix it like the flip-x one?"): remove.

## Why

`.hover-flip` turns the element itself around its vertical axis (`rotate: y 1turn`). It has the same bug as `.hover-flip-x` (task 208): at 90 degrees the element is edge-on, the pointer leaves it, the hover drops and the turn stalls. No component uses it. Marcos decided to remove it, not to fix it.

This is a removal. It follows the REMOVAL PROCESS in `docs/AGENTS.md` (section "Removal process"): list every use, name every file, scan after.

## Step 1 output: every use (run 2026-12-17 on master 9dc23d4 plus the docs branch)

Command: `grep -rn -E 'hover-flip' --exclude-dir=node_modules --exclude-dir=.git` (the `-x` lines are NOT removed; they are `hover-flip-x`, task 208).

Code and styles, lines that name the coin class:
- `styles/hovers.css:526` `.hover-flip { transition: rotate var(--hover-duration) ease-in-out; }`
- `styles/hovers.css:527` `.hover-flip.hover-flip:is(:hover, :focus-visible, [aria-pressed="true"]) { rotate: y 1turn; }`
- `styles/hovers.css:556` `  .hover-spin, .hover-flip { transition: none; }` (inside `@media (prefers-reduced-motion: reduce)`)

Markup:
- `markup/settings.json`: the `"hover"` setting's `choices` list has the string `"hover-flip"`, between `"hover-fill"` and `"hover-float"`. Remove only that choice.

No other file names the coin class (checked: `scripts/markup-renderers/visuals.mjs`, `markup/reference.json`, `tests/e2e/hex-flip.spec.mjs`, `docs/PRODUCT-LINE.md`, `docs/roles/designer.md`, tasks 029, 059, 078: every `hover-flip` in them is `hover-flip-x`).

Open and closed issues and PRs: searched with `gh api search/issues`. Issues: #1106 (hover-flip-x bug; its body says the coin is "not fixed here", which becomes stale: see step 3), #391, #498, #520, #369, #688, #781 (none name the coin class in their body; #369 checked). Open PR: #1105 (docs task 208; its body says the coin is Marcos's decision: see step 3).

## Steps (in order)

1. Branch from master: `claude/remove-hover-flip-coin`. Work in a worktree of its own.
2. `styles/hovers.css`: delete lines 526 and 527 (the two `.hover-flip` rules).
3. `styles/hovers.css` line 556: change `  .hover-spin, .hover-flip { transition: none; }` to `  .hover-spin { transition: none; }`. Keep the surrounding lines.
4. `markup/settings.json`: remove `"hover-flip", ` from the `"hover"` setting's `choices` (one entry only; `"hover-flip-x"` is not in that list and stays out).
5. Run `npm test` in marccent-theme. Paste the pass count line in the PR body. Also run `grep -rn -E 'hover-flip([^-x]|$)' --exclude-dir=node_modules --exclude-dir=.git .` and paste its output (it must print nothing).
6. Step 3 of the process (scan for orphans): after step 5, paste the grep output for `hover-flip` (all, including `-x`) in the PR body. Expect only `hover-flip-x` lines.
7. Do NOT change `hover-flip-x` (task 208), `hover-spin`, `hover-tilt` or any other hover.
8. `git diff --stat` must show `styles/hovers.css` and `markup/settings.json` only.
9. Open a PR. Do not merge. Do not commit `dist/`. Body: `Closes #1107`, the step 1 list (above), the step 5 `npm test` line, the step 6 grep output.

## Pass when

- `grep -rn -E 'hover-flip([^-x]|$)'` over the repo prints nothing.
- `npm test` passes.
- `git diff --stat` shows only the two files above.

## Fail when

- Any other `hover-*` rule, `hover-flip-x` rule or hover choice changed.
- The `prefers-reduced-motion` block loses `.hover-spin`.

## Notes for Hub after the PR

- Hub scans and updates these (REMOVAL PROCESS step 3), after the removal PR merges: issue #1106 (its coin note is out of date); PR #1105 (its body says the coin is Marcos's decision); task 208 ("Not in this task" section). Hub gives those edits to the merge thread.
- Not in this task, noted for Marcos: `hover-flip-x` is not in the `"hover"` choices of `markup/settings.json`, so a settings user cannot pick it. Hub decides whether that is a ticket.
