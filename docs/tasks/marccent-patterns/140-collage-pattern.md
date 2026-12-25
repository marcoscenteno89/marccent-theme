# Task 140: write the Collage pattern file
Status: blocked
Repo: marccent-patterns
Issue: #24 (marccent-patterns: "Write the Collage pattern (patterns/collage.html)")
Decision: docs/PATTERN-LIBRARY.md, D1, decided by Marcos 2026-12-24: write the file (option a)
Branch base: main
Blocked by: marccent-patterns PR #21 (the patterns check must run when the theme has no components/ folder)
Needs Marcos: none
Give to: Code in marccent-patterns

## Goal
Add `patterns/collage.html`, the Collage pattern listed in marccent-theme's docs/PATTERNS.md. It has no file on `main` today.

## Steps
1. Wait until marccent-patterns PR #21 has merged. This task is `blocked` until then.
2. `git fetch origin && git checkout -b claude/140-collage-pattern origin/main`.
3. Read docs/PATTERNS.md, section "Collage": the parts are a Grid (`dense`, `minimumRowHeight`, which is `.dense .rows-min`), Cards or Image cards with size classes (`span-2`, `span-3`, `.row-span-2` to `-4`), and border variants (a frame, an accent ring) only when needed.
4. Write `patterns/collage.html` using only the theme's classes and components. No CSS and no JS of its own (PRODUCT-LINE 4.7).
5. Run `npm test` in marccent-patterns and record the output.
6. Commit, push `claude/140-collage-pattern`, and open the PR with `Closes #24` in the body. Stop at the PR. Code never merges.

## Pass when
`npm test` exits 0 in marccent-patterns, and the file lists only classes the theme defines.

## Fail when
The pattern needs CSS or JS of its own, or a class the theme does not define.

## Report to
Hub, in the PR body: the `npm test` output, and the classes the file uses.
