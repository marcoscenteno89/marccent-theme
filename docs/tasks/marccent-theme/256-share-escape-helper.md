# Task 256: share the one-line escape helper (`esc`) in one module
Status: open
Repo: marccent-theme
Issue: marccent-theme#1398
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

The same escape helper is copied into 11 files. Put one copy in `lib/util/escape.js` and import it everywhere that has the identical copy. No behavior change. This is a duplicate that the baseline scan missed, because it is one line long.

## Read first (the comparison, done on master 9e6000d)

The identical table and line:

```
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
```

Files with this exact `esc` line (check each with `grep -n "const esc = (value) => String(value).replace" <file>`):
- scripts/markup-renderers/visuals.mjs:11, motion.mjs:10, forms.mjs:12, layout.mjs:19, data.mjs:11, overlays.mjs:11
- core/theme-toggles.js:20, core/palette-cards.js:11, core/palette-swatches.js:10, core/design-cards.js:12

Check `core/price.js` too: it has an `ESCAPES` table. If its `esc` is the same line, include it; if its table or its line differs, leave it and say so in the PR body.

NOT duplicates, do not change them: `scripts/cases.mjs:39` and `scripts/typeset.mjs:77`. Their `esc` escapes only `& < >` (no quotes). They behave differently.

## Files

1. NEW `lib/util/escape.js`:
   ```
   /* React's escaping for text and attribute values (&, <, >, " and '). */
   export const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
   export const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
   ```
2. For each file listed above: delete its local `const esc = ...` line and any local `ESCAPES` table that is now unused (grep first); add `import { esc } from '<relative path>/lib/util/escape.js';` (a `.mjs` file under `scripts/markup-renderers/` imports `../../lib/util/escape.js`; a file under `core/` imports `../lib/util/escape.js`). Keep the import with the other imports at the top, after the header comment.
3. The `scripts/markup-renderers/*.mjs` headers say "No imports": change that sentence to name the import.

## Exact steps

1. `git checkout -b claude/256-share-escape master`
2. `grep -rn "const esc = \|const ESCAPES" scripts core lib` and paste the output in the PR body (before).
3. Make the edits.
4. Run the same grep again and paste it (after). Expect only `lib/util/escape.js` and the two files that are kept unchanged (`scripts/cases.mjs`, `scripts/typeset.mjs`), plus any file the PR body names as left alone.
5. Checks, commit, push, open the PR (body starts with `Closes #1398`), stop.

## Checks

- `npm run markup` runs; the output files are unchanged (`git status` shows no change to generated files, or the diff is only the intended source).
- `npm test` passes; `node --test tests/unit/*.test.mjs` passes.
- `npm run cases` builds and the cases pages render the same markup as master (save and diff one page).

## Done when

One `esc` definition is in `lib/util/escape.js`, the listed files import it, the two kept files are named in the PR body, and the checks pass.

## Notes

- Tasks 237 (listen), 238 (markup icon, which needs this task first), 248 and 249 (palette files, which are being split) also edit some of these files. Rebase on master before opening the PR.
- MDN page checked: not needed for the move itself; the escape rules are the HTML attribute and text rules: https://developer.mozilla.org/en-US/docs/Glossary/Entity (explains the five characters the table escapes).
