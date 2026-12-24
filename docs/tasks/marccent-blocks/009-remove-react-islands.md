# Task 009: marccent-blocks: remove what is left of React on the front end and every theme component import
Status: blocked
Repo: marccent-blocks
Issue: marccent-blocks#40
Branch base: the repo's default branch (master)
Give to: Code in marccent-blocks
Blocked by: task 008 (vanilla islands, `docs/tasks/marccent-blocks/008-vanilla-islands.md`) merged; tasks 005 (Scenery), 006 (Stat card) and the parallax block removal (`006-remove-parallax-block.md`) merged; task 003 (Orbit clock and solar to patterns) merged.
Needs Marcos: none
Decision: none (follows the REMOVAL PROCESS in `docs/AGENTS.md`, 2026-12-13)

## Goal

After task 008, no front-end file and no theme import in Marccent Blocks uses React. This task removes the leftovers and proves it with a grep. The block editor keeps WordPress's own React (`@wordpress/element`, `@wordpress/components`, `@wordpress/block-editor`); that is WordPress's platform and is not removed.

## Step 1: every use, as of this task (paste the output into the PR body)

Run in marccent-blocks, after task 008 is merged:

```
git grep -n -i "react" -- ':!package-lock.json' ':!build' ':!node_modules'
git grep -n "marccent-theme/components\|marccent-theme/react\|marccent-theme/lib/context\|marccent-theme/lib/inverse" -- src tools inc webpack.config.js marccent-blocks.php
git grep -n "data-island\|islands/" -- src tools inc tests docs
```

Expected after task 008: the first command lists only comments in `src/shared/island.js`, `inc/assets.php`, `inc/forms.php`, `inc/markup.php`, `inc/islands.php`, `webpack.config.js` and `src/runtime/index.js` that name React in prose. The second prints nothing. Anything else the commands print is a finding: stop and name it in the PR body.

## Step 2: the edits

Delete whole (only if step 1 shows no other user):
- `src/runtime/islands/scenery.js`, `src/runtime/islands/stat-card.js`, `src/runtime/islands/parallax.js` (their owners' tasks 005, 006 and the parallax removal delete the blocks; this task deletes the islands if those tasks did not).
- `src/shims/empty.js`, but only if `webpack.config.js` no longer names it after the edit in this step; otherwise keep it.

Edit:
- `src/shared/island.js`: remove the `Boundary` class (React `Component`) and its `import { Component as ReactComponent } from '@wordpress/element'`, and any React preview left after task 008. Keep the Inspector fields and `register` calls.
- `webpack.config.js`: remove the header comment's "React root" wording (the runtime is no longer a React root); remove the `NormalModuleReplacementPlugin` rule for `styles/components/*.css` only if task 008 left no theme component imports (check with step 1); otherwise keep it and say why.
- `inc/assets.php`: the comments on lines 12 and 108 say the runtime loads "with React". Change the wording to "the runtime" only. No code change.
- `inc/markup.php` line 374 and `inc/forms.php` line 588: comments name the theme's React Modal and React Field, Rating and TagInput. Change the wording to the theme's vanilla component names (Modal, Field, Rating, TagInput) and say "as the theme renders them". No code change.
- `inc/islands.php` header comment: "blocks the theme's React components draw" becomes "blocks the theme's plain-JS components draw".
- `marccent-blocks.php` line 24 comment: same wording change.
- `src/runtime/index.js` header comment (lines 1 to 15): remove "one React root" and "React" wording; describe the vanilla runtime from task 008.

Do not change: `@wordpress/element` and `@wordpress/components` imports in the editor (WordPress's own React); `package.json` (no React dependency is listed there); `src/shared/options.js` (`marccent-theme/markup/settings.json` is data, not React).

## Step 3: the orphan scan (REMOVAL PROCESS step 3). Paste the output.

- `git grep -n "scenery\|stat-card\|parallax\|StatCard\|Parallax\|Scenery" -- src tools inc tests webpack.config.js`: every hit is either a block that is removed by its own task (005, 006, parallax removal) or a line this task removes. Name each one.
- Open issues that name a removed item: `gh api "repos/marcoscenteno89/marccent-blocks/issues?state=open&per_page=100" --jq '.[] | "#\(.number) \(.title)"'`. Each related issue gets a comment: "Related to task 009: the <item> island is removed (PR #<n>). Scope: <what remains>." Do not close an issue here unless its own task says so.

## Checks (paste each output into the PR body)

- `git grep -n "from 'react\|from \"react\|react-dom\|marccent-theme/components\|marccent-theme/react\|marccent-theme/lib/context" -- src tools webpack.config.js inc marccent-blocks.php` prints nothing.
- `npm run test:settings`, `npm run test:markup`, `npm run test:blocks`, `npm test`.
- `npm run build` builds `build/runtime/index.js`, and `build/` has no `react` chunk (`ls build/runtime` and `ls build | grep -i react` prints nothing).

## Done when

- The grep above prints nothing; the four npm commands pass; the output is in the PR body.
- The PR body lists the step-1 output, the step-3 scan, the files deleted and edited, and says "Closes #40".
- Browser checks (a page with each island, on wp.localhost) are a Chrome task file in `docs/tasks/chrome/`. Code does not claim them.
