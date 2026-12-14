# Task 001: django-marccent reads the theme's release asset, not dist/ from a tag (after rc.28)
Status: blocked
Repo: django-marccent
Issue: marccent-theme#503 (open point: the consumers that read dist/ from git)
Branch base: master
Give to: Code in django-marccent
Blocked by: core tasks 052 to 058 (docs/tasks/marccent-theme/052-*.md to 058-*.md, all Status open on master) and the open core PRs listed as "needed for 1.0" in docs/triage/2026-12-09.md, List 1. Do not start until those are done.
Needs Marcos: none

## Why

After task 048, `dist/` is not in git on any branch, so a tag made after it has no `dist/` in its tarball. Two places in this repo read `dist/` from a tag:
- `scripts/sync_theme.py` lines 20 and 26 to 37: downloads `https://codeload.github.com/marcoscenteno89/marccent-theme/tar.gz/refs/tags/v{VERSION}` and copies `dist/` out of it. For v1.0.0-rc.28 the tarball has no `dist/`, so the script stops with "No dist/ in marccent-theme v...".
- `marccent/conf.py` line 29: `CDN = 'https://cdn.jsdelivr.net/gh/marcoscenteno89/marccent-theme@v{version}/dist/'`. jsDelivr serves files from the tag's tree, so the same files are missing.

The release workflow (`.github/workflows/release.yml`, merged in marccent-theme #651) attaches `marccent-theme-<version>-dist.tar.gz` to the GitHub release for each tag. That is the file to read.

## Steps

1. Branch `claude/django-release-asset` from master.
2. `scripts/sync_theme.py`: change the URL from the codeload tarball to the release asset:
   `https://github.com/marcoscenteno89/marccent-theme/releases/download/v{VERSION}/marccent-theme-{VERSION}-dist.tar.gz`
   Its contents are the `dist/` folder, so the extraction keeps the files at the archive's top level. Change line 31 (`parts[1] == "dist"`) to match the new layout: the asset has no leading `dist/` folder, so take each member's path as is. Keep the "markup reference" part (line 26 comment) only if the asset has `markup/reference.json`; if not, fetch it from the tag's tree with the codeload URL, and say so in the PR body.
3. `marccent/conf.py` line 29: change the CDN to the release asset path the same way, or set `'source': 'static'` as the only supported source until the CDN is decided (issue #503). Do not guess: write which one in the PR body.
4. Run the django tests (`tests/test_markup.py`, `tests/render_markup.py`) and `python scripts/sync_theme.py --help` (or the dry run the script has). Paste the output.
5. The PR says `Refs marccent-theme#503`. Marcos decides the CDN question in #503; until he does, the PR keeps the static source only.

## Done when

- `python scripts/sync_theme.py` for `VERSION` = `1.0.0-rc.28` copies the release's files under `marccent/static/marccent/`.
- The tests pass, and their output is in the PR body.

## Not in this task

- `THEME_VERSION` is not changed here. A separate step (Marcos or Hub) bumps it after the tag.
