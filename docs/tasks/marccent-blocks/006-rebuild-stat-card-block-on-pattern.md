# Task 006: rebuild the Stat card block on the StatCard pattern (after StatCard leaves the theme)
Status: blocked
Repo: marccent-blocks
Issue: marccent-blocks#21 (labels code, project: marccent-blocks)
Branch base: master
Give to: Code in marccent-blocks
Blocked by: (1) the StatCard pattern merged in marccent-patterns (task 134 / #899, pattern side), and (2) a marccent-theme tag or pin bump that contains the StatCard removal (PR #935, task 134, theme side). Do not start until both are met.
Needs Marcos: none (decided 2026-12-14: rebuild on the pattern, not remove)

## Decision

Marcos chose "Rebuild on pattern" (2026-12-14, decision tap in the project chat). The Stat card block stays. Its output comes from the StatCard pattern in marccent-patterns, not from the theme's StatCard and not from an island.

## Order (what goes first)

1. marccent-patterns: the StatCard pattern is merged first (its own task, issue #899 / task 134 pattern side).
2. marccent-theme: PR #935 (StatCard removed from the theme) is merged only after step 1. Hub holds #935 until this task names its order, and it is now named here.
3. marccent-blocks (this task): the block is rebuilt on the pattern, after the pin bump in step 2 is in place.
4. Only then is the island `src/runtime/islands/stat-card.js` removed.

## Uses found (before-delete scan, 2026-12-14, on master of marccent-blocks)

1. `src/blocks/stat-card/block.json` (block name `marccent/stat-card`): keep, edit only if the pattern needs a new attribute.
2. `src/blocks/stat-card/index.js`: keep.
3. `src/blocks/stat-card/render.php`: change. It currently calls `marccent_blocks_island( null, 'stat-card', ... )`. It must output the pattern's markup, with the same classes, through the same card wrapper (`marccent_blocks_card`) and the same inner blocks slot (`marccent_blocks_inner`).
4. `src/runtime/islands/stat-card.js`: delete, once step 3 works and the cases match.
5. `tools/settings-map.json`: the `stat-card` entry. Check that it still describes the block after the rebuild.
6. `settings-upgrade.json` (repo root): the `marccent/stat-card` entry. Keep it unless the attributes change.

## Steps

1. Wait for the blocked items above. Do not start early.
2. Branch `claude/blocks-stat-card-pattern` from master.
3. Make the render output match the pattern markup (step 3 above), with the attributes unchanged for existing content.
4. Delete the island file (item 4) and any reference to it.
5. Run `grep -rn -i "stat-card\|StatCard\|islands/stat-card" . --exclude-dir=node_modules --exclude-dir=.git` and paste the output. Only the kept block name and the block's own files may remain.
6. Check the JSON files parse, and run `npm test`. Paste the output.
7. Open the PR with the file list, the grep output and the test output. It says `Closes #21`. Do not merge; Hub merges under the gate.

## Done when

- The block renders the pattern's markup and the cases match the pattern.
- The island is gone, the grep is clean, and the tests pass, with the output in the PR body.
