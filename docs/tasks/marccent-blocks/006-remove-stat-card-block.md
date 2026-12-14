# Task 006: the Stat card block in marccent-blocks after StatCard leaves the theme
Status: blocked
Repo: marccent-blocks
Issue: marccent-blocks (issue created with this task; label `code`)
Branch base: master
Give to: Marcos (decision first), then Code in marccent-blocks
Blocked by: (1) Marcos's decision below, and (2) a marccent-theme tag or pin bump that contains the commit for PR #935 (task 134: StatCard leaves the theme). Do not start until both are met.
Needs Marcos: Keep the Stat card block and rebuild it on the StatCard pattern in marccent-patterns, or remove the block with no replacement (as Scenery in task 005)? Options and what each means are in the decision register line for task 134.

## Why

marccent-theme removes its `StatCard` component in task 134 (PR #935, marccent-theme). This repo still has the Stat card block, which renders the theme's StatCard through an island (`src/runtime/islands/stat-card.js`). After the theme drops StatCard, that island and block have nothing to render.

## Uses found (before-delete scan, 2026-12-14, on master of marccent-blocks)

Every file that names `stat-card` or `StatCard`:

1. `src/blocks/stat-card/block.json` (block name `marccent/stat-card`)
2. `src/blocks/stat-card/index.js`
3. `src/blocks/stat-card/render.php` (renders the theme's StatCard through the island `stat-card`)
4. `src/runtime/islands/stat-card.js` (the island)
5. `tools/settings-map.json`: the `stat-card` entry
6. `settings-upgrade.json` (repo root): the `marccent/stat-card` entry

If Marcos chooses removal, every item is deleted or its entry removed, as in task 005. If he chooses a rebuild, the block's render output must come from the pattern in marccent-patterns, with the same classes, and the cases must match.

## Steps (after Marcos decides)

1. Branch `claude/blocks-stat-card-<choice>` from master.
2. Apply the chosen option to items 1 to 6. For removal, delete items 1 to 4 and remove the two entries in items 5 and 6, keeping the JSON valid.
3. Run `grep -rn -i "stat-card\|StatCard" . --exclude-dir=node_modules --exclude-dir=.git` and paste the output. It must print nothing, or only the lines the chosen option keeps.
4. Check the JSON files parse.
5. Run the package's checks (`npm test`), and paste the output.
6. Open the PR with the list of changed files, the grep output and the test output. It says `Closes #<issue>`. Do not merge; Hub merges under the gate.

## Done when

- Marcos's choice is applied, the grep shows nothing the choice does not keep, the JSON parses, and the tests pass, with the output in the PR body.
