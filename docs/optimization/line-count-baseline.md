# Line count baseline (before optimization)

Measured on marccent-theme `master` at commit `fb23f2676e08add67d5f6c08dc0191396cc4501e` (short `fb23f26`), 2026-12-21.

This is the "before" count. Marcos wants an "after" count once optimization is done. Re-run the same command on the optimized master and compare.

## What is counted

- Every file tracked by git (`git ls-files`), so `node_modules/`, `dist/` and other untracked output are not counted (none is committed).
- Excluded: `package-lock.json` (generated lockfile, 1,563 lines), `LICENSE`, `.gitignore`, and binary images (`markup/media/*.webp`, `*.jpg`).
- Lines are counted with `wc -l` (newline count).
- Languages: JS = `.js` + `.mjs`; CSS = `.css`; JSON = `.json`; MD = `.md`; Other = `.py`, `.php`, `.yml`, `.txt`.

## Command (re-run this for the after-count)

Run from the root of a clean marccent-theme checkout at the commit you are measuring:

```bash
git ls-files | grep -vE '^(package-lock\.json|LICENSE|\.gitignore)$|\.(webp|jpg|png)$' | tr '\n' '\0' | xargs -0 wc -l | awk '$2!="total" {n=$1; p=$2; L="Other"; if (p ~ /\.(js|mjs)$/) L="JS"; else if (p ~ /\.css$/) L="CSS"; else if (p ~ /\.json$/) L="JSON"; else if (p ~ /\.md$/) L="MD"; else if (p ~ /\.html$/) L="HTML"; F=(index(p,"/")?substr(p,1,index(p,"/")-1):"(root)"); lang[L]+=n; fold[F]+=n; tot+=n} END {printf "TOTAL %d\n", tot; for (k in lang) printf "LANG %s %d\n", k, lang[k]; for (k in fold) printf "FOLDER %s %d\n", k, fold[k]}' | sort
```

The output has one `TOTAL` line, then `LANG` lines and `FOLDER` lines.

## Totals (before)

| Measure | Lines |
|---|---:|
| **TOTAL** | **53,657** |

By language:

| Language | Lines | Files |
|---|---:|---:|
| MD | 27,096 | 390 |
| JS (`.js` + `.mjs`) | 13,939 | 205 |
| JSON | 5,890 | 17 |
| CSS | 5,708 | 102 |
| Other (`.py`, `.php`, `.yml`, `.txt`) | 1,024 | 5 |
| HTML | 0 | 0 |

By folder:

| Folder | Lines |
|---|---:|
| docs | 26,746 |
| styles | 5,870 |
| markup | 5,578 |
| core | 5,270 |
| scripts | 3,073 |
| lib | 2,718 |
| tests | 2,385 |
| components | 360 |
| server | 273 |
| .github | 121 |
| react | 16 |
| (root files: README.md, CHANGELOG.md, package.json, playwright.config.mjs, CLAUDE.md, ...) | 1,247 |

Code only (JS + CSS, excluding docs and markdown): 13,939 + 5,708 = **19,647 lines**. This is the number most likely to change during optimization.

## React-only files

"React-only" means the file imports `react` or `react-dom` (strict match: `from 'react'`, `from 'react-dom'` or `require('react')`), or is the `react/` folder. These are the files that go away when React is removed (vanilla migration, task 021).

| File | Lines |
|---|---:|
| lib/close-menus.js | 28 |
| lib/context.js | 41 |
| lib/in-view.js | 22 |
| lib/inverse-mode.js | 18 |
| lib/link.js | 17 |
| lib/media.js | 22 |
| lib/scrolled.js | 17 |
| lib/store.js | 20 |
| react/index.js | 16 |
| **React-only total (9 files)** | **201** |

Files checked and NOT counted as React-only: `components/ui/button.js` and `core/theme-view.js` (plain JS, no React import; `core/theme-view.js` says it replaces React's `withTheme` without React). Other files that match the word `createElement` (for example `core/calendar.js`, `core/toasts.js`) use the DOM `document.createElement`, not React.

## Notes for the after-count

- Compare the `TOTAL`, `LANG` and `FOLDER` lines, and the React-only total above, against the new commit.
- The after-count will also change the `docs` folder (task files and this file are docs). Report the code-only number (JS + CSS) next to the total so the two can be compared without docs noise.
- This baseline was measured before any optimization work started. No code was changed.
