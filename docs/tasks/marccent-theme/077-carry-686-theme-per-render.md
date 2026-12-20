# Task 077: one fresh Theme per render in the markup generator (carry from #686 into #645)
Status: open
Repo: marccent-theme
Issue: #780 (Refs #780; #686 is closed as a duplicate of #645; #484 is closed as a duplicate of #586)
Branch base: master (start only after #645 is merged)
Give to: Code in marccent-theme
Blocked by: #645 (task 037) must merge first
Needs Marcos: none

## Why this task exists

PR #686 and PR #645 do the same fix for the cases page (task 037): the theme editors render with the default theme, not with `theme: null`. I compared their heads on 2026-12-11:

- `git diff pr645 pr686 -- scripts/markup.mjs lib/singleton.js` shows two kinds of change.
  1. `scripts/markup.mjs`: #645 keeps one `Theme` made at import time (`const defaultTheme = new Theme(); defaultTheme.loadDefaults();`) and wraps each editor in `withDefaultTheme`. #686 makes a new `Theme` on every call (`withLoadedTheme`).
  2. `lib/singleton.js`: the same export, written in a different order (`Theme` moved to the end of the export list). This is cosmetic.
- The generated `markup/reference.json` is the same in both (their diffs on that file are identical). So the output is the same. The only real difference is 1 (one shared instance vs one per render).

Per the duplicate rule, #645 (created 2026-12-08) is the original and stays. #686 is closed. Its one code difference is carried here.

## Goal

In `scripts/markup.mjs` on master, make each theme-dependent case build its own loaded `Theme` per render, not a shared one. The markup output must not change. Only `scripts/markup.mjs` changes.

## Read first

1. `scripts/markup.mjs`: find `defaultTheme` and `withDefaultTheme` (or the names #645 gave them) on master.
2. `git show pr686:scripts/markup.mjs | grep -n "withLoadedTheme" -A 6` to see the version to copy.

## Exact steps

1. Branch from master: `claude/077-markup-theme-per-render`.
2. In `scripts/markup.mjs`, replace the shared helper with the per-render helper, exactly as in #686:

   ```js
   // The theme as a first visit starts it (Theme.loadDefaults: lib/theme.defaults.json), in the context ThemeProvider
   // gives. The server render has no effects, so the theme is loaded here rather than when themeSI() resolves.
   const withLoadedTheme = (element) => {
     const theme = new Theme();
     theme.loadDefaults();
     return h(ThemeContext.Provider, { value: { theme, version: theme.version, path: '/', notify: () => {} } }, element);
   };
   ```

   Then change every call from the old helper name to `withLoadedTheme`. Remove the module-level `defaultTheme` line.
3. Do NOT change `lib/singleton.js` (the export order is cosmetic and is not carried).
4. Run `npm run markup`. Then `git diff --exit-code -- markup/reference.json`. It must print nothing (the output does not change). If it prints a diff, stop and write the diff in the PR body.
5. Run `npm test` and `npm run build`. Paste the last line of each into the PR body.

## Checks

- `git diff --exit-code -- markup/reference.json` prints nothing after `npm run markup`.
- `npm test` passes.

## Done when

- `scripts/markup.mjs` builds a loaded theme per render, the output is unchanged, and the PR body says `Refs #780` and `Refs #645`.

## Notes

- If #645 changed these lines differently on master by the time you start, rebase on master and keep the per-render form. Say so in the PR body.
- This PR touches `scripts/markup.mjs`, which task 073 (markup generator without React, PR #760) may also change. If #760 is open, rebase after it merges and say so.
