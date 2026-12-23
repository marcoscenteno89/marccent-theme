# Task 218: Parallax `tag` setting (the old React `as` prop, issue #1150)
Status: open
Repo: marccent-theme
Issue: #1150 (labels `code`, `project: marccent-theme`). The PR says `Closes #1150`.
Blocked by: none
Needs Marcos: confirm the tag list before coding. Marcos said on 2026-12-18 that Parallax stays and its functionality is kept. The list he needs to confirm: `div` (default), `section`, `figure`. Until he confirms the list, the queue skips this task.
Branch base: master
Freeze: freeze-safe. It restores the old React Parallax `as` prop (parity with `git show 61b5ef0:components/visuals/effects.js`). Adding a new tag value beyond the old React prop would be a new option: do not add one.
MDN page checked: not needed (the tag is written by the markup renderer).
Give to: Code in marccent-theme, after Marcos confirms the tag list

## Goal
A Parallax can render as a tag other than `div`, as the old React Parallax could.

## Steps
1. Open `scripts/markup-renderers/motion.mjs`, line 68: the `parallax` renderer always writes a `div`.
2. In `markup/settings.json`, Parallax entry: add `"tag": {"type": "text", "default": "div", "choices": ["div", "section", "figure"], "sanitize": "class", "about": "The element it renders as"}`. Use the same format as the other settings and keep the file valid JSON. Use the list Marcos confirmed.
3. In the renderer, use `f.tag ?? 'div'` in place of the hard-coded `div`. Validate it against the choices; anything else falls back to `div`.
4. Add a case to `markup/cases.json` under `"parallax"` with `"tag": "section"`. Run `npm run markup`.
5. Run `npm run build && npm test && npm run cases`. Paste the last 20 lines of each into the PR body.

## Pass when
- The case renders as a `section` with the `data-component="parallax"` attribute, at 375, 768 and 1280 (screenshots at deviceScaleFactor 2 in the PR body).
- `npm test` exits 0.

## Report to
The PR body and issue #1150.
