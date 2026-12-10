# Task 028: vanilla JS for TagInput (typed text becomes tags)
Status: in progress
Dependency: Prefer after task 027. If 027 is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: #264 (marccent-theme: React tag-input has no task, vanilla JS migration; part of #221)
Branch base: master
Give to: Code in marccent-theme

## Goal

`TagInput` gets a plain-JS setup, wired with `define()`, so tags are typed and removed with no React. The rules already
exist in `core/tag-input.js` (`addTags`, `tagInput(root)`). Do not change those rules. The React file
`components/ui/tag-input.js` stays in place until task 021 deletes it.

## Why open

No task before it. It touches `core/tag-input.js`, `core/components.js` and the tag-input markup/cases. Task 022 (the APG
keyboard test for tagInput) waits on task 021; this task does not change that.

## Components in this task

- `components/ui/tag-input.js` (the React file to port; deleted in task 021)

## Exact steps

1. Read `components/ui/tag-input.js` and `core/tag-input.js`. The core file already has `tagInput(root)` for the markup:
   `[data-component="tag-input"]` with `data-maximum`, a `[data-tags]` list, a `[data-tag-entry]` text input and a hidden
   `input[type="hidden"]` holding the tags joined by commas.
2. Check that the React component renders that same markup (same attributes, same classes). If it does not, stop and
   write the difference in the PR body. Do not change the core markup to match the React one without saying so.
3. Check that `core/components.js` does not already `define('tag-input', ...)`. If it does, skip the define and say so.
4. Register it: `define('tag-input', tagInput);` in `core/components.js`.
5. Run `npm run markup`, `npm run build`, `npm test`. Paste the output into the PR body. Run `git diff --stat dist/`
   and say what changed.
6. On the cases page, check the tag-input case at 375, 768 and 1280 px: typing and pressing Enter or comma adds a tag;
   a duplicate (any case) is not added; the remove button on a tag removes it; the hidden input value updates.

## Checks

- `npm test` passes (paste the last lines of the output).
- `npm run build` runs, and `dist/marccent.js` contains `tag-input`.
- The tag-input case works at the three widths.

## Done when

- `tagInput` is registered with `define('tag-input', ...)` (or the PR says why it already was).
- The React file is untouched (task 021 deletes it).
- The PR body lists the checks with their output, and the case result at 375, 768 and 1280 px.

## Notes

- Not blocked. Default for every open question: keep the current markup and the current behavior.
- Give to: Code in marccent-theme.
