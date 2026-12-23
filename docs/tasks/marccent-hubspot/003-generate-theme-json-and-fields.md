# Task 003: Generate theme.json and fields.json from settings and tokens
Status: blocked
Repo: marccent-hubspot
Issue: none
Branch base: master
Give to: Code in marccent-hubspot
Blocked by: none (blocked by the marccent-theme 1.0 release and task 002 of this repo)
Needs Marcos: H1 and H3 in docs/adapters/hubspot.md section 5

## Goal
Write a build script that produces theme.json and the theme-level fields.json from the pinned marccent-theme tag. Values come from the tag's files, never typed by hand.

## Files
- Create: scripts/gen-theme.mjs in marccent-hubspot.
- Create: theme.json, fields.json (generated).

## Exact steps
1. Read the pinned tag's styles/tokens/colors.css and styles/tokens/defaults.css, and markup/settings.json.
2. For each color token a site may change, add one `color` field to the theme fields.json, with its default from the token file. Keep at least three color fields (marketplace requirement, docs/adapters/hubspot.md section 2.4).
3. Add typography fields: body font, and h1 to h6 fonts, as `font` fields. Add hyperlink color (with hover) as `color` fields.
4. Add one `choice` field named `design` whose choices are the ids of styles/designs/*.css. Its default is `minimal`.
5. Write theme.json with these keys: label, preview_path, screenshot_path, enable_domain_stylesheets, version, author, documentation_url, license, example_url, is_available_for_new_content. Fill them from package.json and the repo's own README. Do not leave boilerplate values.
6. Commit, push, open a PR.

## Checks
- `node scripts/gen-theme.mjs` exits 0.
- theme.json parses (`node -e "JSON.parse(require('fs').readFileSync('theme.json'))"`).
- fields.json has at least 3 entries with `"type": "color"`.

## Done when
The checks pass and the PR body lists their output.

## Notes
The design choice field depends on the design ids being stable in the pinned tag. Check each id against styles/designs/ before writing it.
