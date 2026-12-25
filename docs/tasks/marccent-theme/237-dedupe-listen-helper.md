# Task 237: move the identical `listen` helper into one shared module
Status: open
Repo: marccent-theme
Issue: marccent-theme#1379
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

`listen` is defined twice with the same body. Keep one copy in a new module, and import it in both files. No behavior change.

## Read first (the comparison, done on master 9e6000d)

- `core/code-tabs.js` lines 9-12:
  ```
  const listen = (target, type, fn) => {
    target.addEventListener(type, fn);
    return () => target.removeEventListener(type, fn);
  };
  ```
- `components/form/form.js` lines 21-24: the same four lines, character for character.
- Both bodies are identical, so this is a true duplicate. Nothing else in either file changes.

MDN page checked: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener and https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener (the helper adds a listener and returns a function that removes it).

## Files

1. NEW `lib/util/listen.js`:
   ```
   /* Add an event listener and return a function that removes it (EventTarget.addEventListener / removeEventListener). */
   export const listen = (target, type, fn) => {
     target.addEventListener(type, fn);
     return () => target.removeEventListener(type, fn);
   };
   ```
2. `core/code-tabs.js`: delete lines 9-12 (the `const listen` block). Add `import { listen } from '../lib/util/listen.js';` below the header comment, above the first code line.
3. `components/form/form.js`: delete lines 21-24 (the `const listen` block). Add the same import line, above the first code line.

Check the line numbers with `sed -n 9,12p core/code-tabs.js` and `sed -n 21,24p components/form/form.js` before deleting. If the text is not what is written above, stop and report.

## Exact steps

1. `git checkout -b claude/237-dedupe-listen master`
2. Make the three edits above.
3. Run `grep -rn "const listen" core lib` and paste the output in the PR body. Expect no output.
4. Run the checks below.
5. Commit, `git push -u origin claude/237-dedupe-listen`, open the PR (body starts with `Closes #1379`), stop.

## Checks

- `npm test` passes (paste the last 5 lines).
- `node --test tests/unit/*.test.mjs` passes.
- `npm run build` passes.

## Done when

`grep -rn "const listen" core lib` prints nothing, both files import `listen` from `lib/util/listen.js`, and the checks pass.

## Notes

- Task 178 (native audit of Form) also edits `components/form/form.js`. If 178 merges first, rebase; the change here is one import line and a 4-line deletion.
