# Resale license audit

Every package in the shipped `dist/`, every font in the font registry, the icon set and the images the templates use, with its license, its source and the date it was checked.

- Date checked: 2026-12-24. Checked against the installed copies in `node_modules/` (versions from `package-lock.json`, which resolves each to `registry.npmjs.org`), reading each package's `package.json` `license` field and its LICENSE file.
- Not done: the upstream project sites (fontsource.org, font repositories, fontawesome.com, npm web pages) were **not** opened in this audit. Each row says where the license was read. Anything that needs an upstream check is marked **unverified**.
- Not a legal opinion. It lists what the files say, and marks what the files do not settle.

## Verdict for a template sale

- Most packages in `dist/` are under MIT, ISC, Apache-2.0, OFL-1.1 (fonts) or CC-BY-4.0 (Font Awesome icons). Each of these allows commercial use and resale.
- **One package is not permissive: p5 1.11.13 is under LGPL-2.1** (GNU Lesser General Public License 2.1). It is in the shipped `dist/` as `dist/chunks/p5.min-<hash>.js`, used by the canvas animations. It is hard to remove: the canvas animations draw with it, so removing it means rewriting them (a large change, not in scope for the licence work). Its duties are in section 1a below.
- The build writes the notices into `dist/` (`scripts/licences.mjs`, checked 2026-12-30: `dist/LICENSE.md`, `dist/LICENSE`, `dist/licenses/*.txt`, including `dist/licenses/p5.txt`). Whether they are complete is what the duties below decide.
- Four things must ship with the files:
  1. **OFL-1.1 fonts** (34 families): the OFL text must travel with the font files. Six families also carry a Reserved Font Name (see the table).
  2. **Font Awesome Free icons (CC-BY-4.0)**: attribution is required. Brand icons are trademarks of their owners.
  3. **p5 (LGPL-2.1)**: see 1a below. Its license text ships; the replace-and-relink duty is not confirmed.
  4. **MIT, ISC and Apache-2.0 packages**: keep each copyright and license notice with the code.
- Images in `markup/media/`: no source or license is recorded anywhere in the repo. **Unverified.** They must not ship in a template sale until their source is known.

## 1. Packages bundled in `dist/` (direct dependencies)

Command run: `npm ls --all --omit=dev` (run 2026-12-24; its full output is to be pasted into the PR description). Source: npm registry tarball (`package-lock.json`), plus the repository in `package.json`.

| Package | Version | License | Source | In `dist/` | Date checked |
|---|---|---|---|---|---|
| @codemirror/autocomplete | 6.20.4 | MIT | https://code.haverbeke.berlin/codemirror/autocomplete · https://www.npmjs.com/package/@codemirror/autocomplete | yes (code editor chunk) | 2026-12-24 |
| @codemirror/commands | 6.11.1 | MIT | https://code.haverbeke.berlin/codemirror/commands · https://www.npmjs.com/package/@codemirror/commands | yes (code editor chunk) | 2026-12-24 |
| @codemirror/lang-css | 6.3.1 | MIT | https://github.com/codemirror/lang-css · https://www.npmjs.com/package/@codemirror/lang-css | yes (code editor chunk) | 2026-12-24 |
| @codemirror/lang-html | 6.4.12 | MIT | https://code.haverbeke.berlin/codemirror/lang-html · https://www.npmjs.com/package/@codemirror/lang-html | yes (code editor chunk) | 2026-12-24 |
| @codemirror/lang-javascript | 6.2.5 | MIT | https://github.com/codemirror/lang-javascript · https://www.npmjs.com/package/@codemirror/lang-javascript | yes (code editor chunk) | 2026-12-24 |
| @codemirror/language | 6.13.1 | MIT | https://code.haverbeke.berlin/codemirror/language · https://www.npmjs.com/package/@codemirror/language | yes (code editor chunk) | 2026-12-24 |
| @codemirror/state | 6.7.6 | MIT | https://code.haverbeke.berlin/codemirror/state · https://www.npmjs.com/package/@codemirror/state | yes (code editor chunk) | 2026-12-24 |
| @codemirror/view | 6.43.15 | MIT | https://code.haverbeke.berlin/codemirror/view · https://www.npmjs.com/package/@codemirror/view | yes (code editor chunk, `cm-editor` found) | 2026-12-24 |
| @googlemaps/markerclusterer | 2.6.2 | Apache-2.0 | https://github.com/googlemaps/js-markerclusterer · https://www.npmjs.com/package/@googlemaps/markerclusterer | yes (maps chunk, `MarkerClusterer` found) | 2026-12-24 |
| @lezer/highlight | 1.2.5 | MIT | https://code.haverbeke.berlin/lezer/highlight · https://www.npmjs.com/package/@lezer/highlight | yes (code editor chunk) | 2026-12-24 |
| dayjs | 1.11.23 | MIT | https://github.com/iamkun/dayjs · https://www.npmjs.com/package/dayjs | yes (calendar, clock, toasts chunks) | 2026-12-24 |
| js-beautify | 2.0.3 | MIT | https://github.com/beautifier/js-beautify · https://www.npmjs.com/package/js-beautify | yes (code editor chunk) | 2026-12-24 |
| p5 | 1.11.13 | LGPL-2.1 | https://github.com/processing/p5.js · https://www.npmjs.com/package/p5 | yes (`dist/chunks/p5.min-<hash>.js` only; `dist/marccent.js` loads it by dynamic import) | 2026-12-30 |
| parse5 | 8.1.1 | MIT | https://github.com/inikulin/parse5 · https://www.npmjs.com/package/parse5 | no (only in `scripts/`, not in `dist/`) | 2026-12-24 |
| swiper | 12.2.0 | MIT | https://github.com/nolimits4web/Swiper · https://www.npmjs.com/package/swiper | yes (swiper chunk) | 2026-12-24 |

Fonts and Font Awesome are listed in sections 2 and 3.

### 1a. p5 (LGPL-2.1): what is used, why it is hard to remove, and the duty

Checked 2026-12-30 on master. Version and license read from `node_modules/p5/package.json` (1.11.13, `LGPL-2.1`).

- **Who imports it.** `components/canvas/canvas.js` (static import) and `components/canvas/canvas-background.js` (dynamic `import('p5')`, loaded once when a page first has a canvas). `components/canvas/util.js` has no import; it works on p5 objects its callers pass in.
- **Where it ends up.** Command: `npm run build && ls dist/chunks | grep p5 && grep -o 'import("./chunks/p5[^"]*")' dist/marccent.js`. Output: `dist/chunks/p5.min-3ZPNHVQV.js` (1,074,855 bytes; contains the banner `p5.js v1.11.13`); `dist/marccent.js` (37,511 bytes) holds only `import("./chunks/p5.min-3ZPNHVQV.js")`, a dynamic import. So p5 is not in `dist/marccent.js`; it is a separate file. (The hash changes with the build.)
- **Licence text.** `dist/licenses/p5.txt` (GNU LGPL 2.1 text, from `node_modules/p5`), and an index entry in `dist/LICENSE.md`.
- **Why hard to remove.** The canvas animations are written against p5. Removing it means rewriting them, a large change. Not done under the licence work.
- **The duty (LGPL-2.1 section 6, read from `dist/licenses/p5.txt`).** A work that uses p5 may be distributed under other terms only if it: gives prominent notice that p5 is used and that its use is under the LGPL; supplies a copy of the licence (done); and then does one of (a) ship the complete machine-readable source of p5, (b) use a shared-library mechanism that loads a copy already on the user's system and works with a modified, interface-compatible p5, (c) make a written offer valid three years, (d) offer equivalent access from the same place, or (e) confirm the user already has the materials.
- **Status.** The licence text and notice ship. The separate chunk is loaded at run time, so it is close to (b), but (b) needs the user to be able to swap in their own p5 file. The hashed file name and the lack of a documented swap step make that doubtful, and no source offer (a, c, d) is in the release. **Not confirmed.** A decision on which option to take is needed (Marcos).
- **Not checked.** Whether the 1,074,855-byte chunk matches the npm tarball byte for byte; no lawyer's opinion.

## 2. Fonts (every family in `markup/fonts.json`)

Each font is shipped as `dist/fonts/<id>.css` plus woff2 files. License read from the package's `LICENSE` file (SIL Open Font License 1.1 for all 34). Copyright line is the first copyright line in that file. **RFN** = the LICENSE says the font is "with Reserved Font Name" (a modified derivative may not use that name; the unmodified fontsource files keep it).

| Font id | Name | npm package | License | Copyright (from LICENSE) | RFN | Source | Date checked |
|---|---|---|---|---|---|---|---|
| archivo-black | Archivo Black | @fontsource/archivo-black | OFL-1.1 | Copyright 2017 The Archivo Black Project Authors (https://github.com/Omnibus-Type/ArchivoBlack) | no | https://fontsource.org/fonts/archivo-black | 2026-12-24 |
| baloo-2 | Baloo 2 | @fontsource-variable/baloo-2 | OFL-1.1 | Copyright 2019 The Baloo 2 Project Authors (https://github.com/EkType/Baloo2) | no | https://fontsource.org/fonts/baloo-2 | 2026-12-24 |
| bangers | Bangers | @fontsource/bangers | OFL-1.1 | Copyright 2010 The Bangers Project Authors (https://github.com/googlefonts/bangers) | no | https://fontsource.org/fonts/bangers | 2026-12-24 |
| caveat | Caveat | @fontsource-variable/caveat | OFL-1.1 | Copyright 2014 The Caveat Project Authors (https://github.com/googlefonts/caveat) | no | https://fontsource.org/fonts/caveat | 2026-12-24 |
| comic-neue | Comic Neue | @fontsource/comic-neue | OFL-1.1 | Copyright 2014 The Comic Neue Project Authors (https://github.com/crozynski/comicneue) ComicNeue-LightItalic.t | no | https://fontsource.org/fonts/comic-neue | 2026-12-24 |
| dm-sans | DM Sans | @fontsource-variable/dm-sans | OFL-1.1 | Copyright 2014 The DM Sans Project Authors (https://github.com/googlefonts/dm-fonts) DMSans-Italic[opsz,wght]. | no | https://fontsource.org/fonts/dm-sans | 2026-12-24 |
| eb-garamond | EB Garamond | @fontsource-variable/eb-garamond | OFL-1.1 | Copyright 2017 The EB Garamond Project Authors (https://github.com/octaviopardo/EBGaramond12) EBGaramond-Itali | no | https://fontsource.org/fonts/eb-garamond | 2026-12-24 |
| fraunces | Fraunces | @fontsource-variable/fraunces | OFL-1.1 | Copyright 2020 The Fraunces Project Authors (github.com/undercasetype/Fraunces) Fraunces-Italic[SOFT,WONK,opsz | no | https://fontsource.org/fonts/fraunces | 2026-12-24 |
| fredoka | Fredoka | @fontsource-variable/fredoka | OFL-1.1 | Copyright 2016 The Fredoka Project Authors (https://github.com/hafontia/Fredoka-One) | no | https://fontsource.org/fonts/fredoka | 2026-12-24 |
| ibm-plex-mono | IBM Plex Mono | @fontsource/ibm-plex-mono | OFL-1.1 | Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ThinItalic.ttf: Copyright 2017 IBM Corp. All rights  | no | https://fontsource.org/fonts/ibm-plex-mono | 2026-12-24 |
| ibm-plex-sans | IBM Plex Sans | @fontsource/ibm-plex-sans | OFL-1.1 | Copyright 2019 IBM Corp. All rights reserved. IBMPlexSans-Italic[wdth,wght].ttf: Copyright 2019 IBM Corp. All  | no | https://fontsource.org/fonts/ibm-plex-sans | 2026-12-24 |
| inter | Inter | @fontsource-variable/inter | OFL-1.1 | Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) Inter-Italic[opsz,wght].ttf: Copyrigh | no | https://fontsource.org/fonts/inter | 2026-12-24 |
| inter-tight | Inter Tight | @fontsource-variable/inter-tight | OFL-1.1 | Copyright 2022 The Inter Project Authors (https://github.com/rsms/inter-tight) InterTight-Italic[wght].ttf: Co | no | https://fontsource.org/fonts/inter-tight | 2026-12-24 |
| jetbrains-mono | JetBrains Mono | @fontsource-variable/jetbrains-mono | OFL-1.1 | Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono) JetBrainsMono-I | no | https://fontsource.org/fonts/jetbrains-mono | 2026-12-24 |
| josefin-sans | Josefin Sans | @fontsource-variable/josefin-sans | OFL-1.1 | Copyright 2010 The Josefin Sans Project Authors (https://github.com/ThomasJockin/JosefinSansFont-master), with | yes | https://fontsource.org/fonts/josefin-sans | 2026-12-24 |
| kalam | Kalam | @fontsource/kalam | OFL-1.1 | Copyright (c) 2014 Indian Type Foundry (info@indiantypefoundry.com) Kalam-Regular.ttf: Copyright (c) 2014 Indi | no | https://fontsource.org/fonts/kalam | 2026-12-24 |
| lora | Lora | @fontsource-variable/lora | OFL-1.1 | Copyright 2011 The Lora Project Authors (https://github.com/cyrealtype/Lora-Cyrillic), with Reserved Font Name | yes | https://fontsource.org/fonts/lora | 2026-12-24 |
| manrope | Manrope | @fontsource-variable/manrope | OFL-1.1 | Copyright 2019 The Manrope Project Authors (https://github.com/sharanda/manrope) | no | https://fontsource.org/fonts/manrope | 2026-12-24 |
| nunito | Nunito | @fontsource-variable/nunito | OFL-1.1 | Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito) Nunito-Italic[wght].ttf: Cop | no | https://fontsource.org/fonts/nunito | 2026-12-24 |
| orbitron | Orbitron | @fontsource-variable/orbitron | OFL-1.1 | Copyright 2018 The Orbitron Project Authors (https://github.com/theleagueof/orbitron) | no | https://fontsource.org/fonts/orbitron | 2026-12-24 |
| outfit | Outfit | @fontsource-variable/outfit | OFL-1.1 | Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts) | no | https://fontsource.org/fonts/outfit | 2026-12-24 |
| patrick-hand | Patrick Hand | @fontsource/patrick-hand | OFL-1.1 | Copyright (c) 2010-2012 Patrick Wagesreiter (mail@patrickwagesreiter.at) | no | https://fontsource.org/fonts/patrick-hand | 2026-12-24 |
| playfair-display | Playfair Display | @fontsource-variable/playfair-display | OFL-1.1 | Copyright 2017 The Playfair Display Project Authors (https://github.com/clauseggers/Playfair-Display), with Re | yes | https://fontsource.org/fonts/playfair-display | 2026-12-24 |
| plus-jakarta-sans | Plus Jakarta Sans | @fontsource-variable/plus-jakarta-sans | OFL-1.1 | Copyright 2020 The Plus Jakarta Sans Project Authors (https://github.com/tokotype/PlusJakartaSans) PlusJakarta | no | https://fontsource.org/fonts/plus-jakarta-sans | 2026-12-24 |
| poiret-one | Poiret One | @fontsource/poiret-one | OFL-1.1 | Copyright 2011 The Poiret One Project Authors (https://github.com/alexeiva/poiretone) | no | https://fontsource.org/fonts/poiret-one | 2026-12-24 |
| press-start-2p | Press Start 2P | @fontsource/press-start-2p | OFL-1.1 | Copyright 2012 The Press Start 2P Project Authors (cody@zone38.net), with Reserved Font Name "Press Start 2P" | yes | https://fontsource.org/fonts/press-start-2p | 2026-12-24 |
| quicksand | Quicksand | @fontsource-variable/quicksand | OFL-1.1 | Copyright 2019 The Quicksand Project Authors (https://github.com/andrew-paglinawan/QuicksandFamily.git), with  | yes | https://fontsource.org/fonts/quicksand | 2026-12-24 |
| rajdhani | Rajdhani | @fontsource/rajdhani | OFL-1.1 | Copyright (c) 2014 Indian Type Foundry (info@indiantypefoundry.com) Rajdhani-Regular.ttf: Copyright (c) 2014 I | no | https://fontsource.org/fonts/rajdhani | 2026-12-24 |
| righteous | Righteous | @fontsource/righteous | OFL-1.1 | Copyright (c) 2011 by Brian J. Bonislawsky DBA Astigmatic (AOETI) (astigma@astigmatic.com), with Reserved Font | yes | https://fontsource.org/fonts/righteous | 2026-12-24 |
| sora | Sora | @fontsource-variable/sora | OFL-1.1 | Copyright 2019 The Sora Project Authors (https://github.com/sora-xor/sora-font) | no | https://fontsource.org/fonts/sora | 2026-12-24 |
| source-serif-4 | Source Serif 4 | @fontsource-variable/source-serif-4 | OFL-1.1 | **unverified**: no copyright line in LICENSE file (the holder is in the font files) | no | https://fontsource.org/fonts/source-serif-4 | 2026-12-24 |
| space-grotesk | Space Grotesk | @fontsource-variable/space-grotesk | OFL-1.1 | Copyright 2020 The Space Grotesk Project Authors (https://github.com/floriankarsten/space-grotesk) | no | https://fontsource.org/fonts/space-grotesk | 2026-12-24 |
| space-mono | Space Mono | @fontsource/space-mono | OFL-1.1 | Copyright 2016 The Space Mono Project Authors (https://github.com/googlefonts/spacemono) SpaceMono-Italic.ttf: | no | https://fontsource.org/fonts/space-mono | 2026-12-24 |
| vt323 | VT323 | @fontsource/vt323 | OFL-1.1 | Copyright 2011, The VT323 Project Authors (peter.hull@oikoi.com) | no | https://fontsource.org/fonts/vt323 | 2026-12-24 |

## 3. Icon sets

| Set | Version | License | Parts | Source | Date checked |
|---|---|---|---|---|---|
| Font Awesome Free (`@fortawesome/fontawesome-free`) | 6.7.2 | CC-BY-4.0 (icons), SIL OFL 1.1 (fonts), MIT (code) | Icons in `dist/fonts/fa-*`. Brand icons are trademarks of their owners and are used under the license's trademark clause (license section "Brand Icons") | https://fontawesome.com/license/free · https://github.com/FortAwesome/Font-Awesome | 2026-12-24 |
| Inline SVG filter in `core/browser.js` | repo | repo's ISC license | a blur filter, not an icon | this repo, commit `13e098c3` (2026-10-28) | 2026-12-24 |

Font Awesome icons used by the markup: 56 distinct `fa-*` class names found in `markup/*.json` (checked 2026-12-24). The license text is in `node_modules/@fortawesome/fontawesome-free/LICENSE.txt`; the "Attribution" section there states what is required.

## 4. Images

| File | Used by | Source | License | Date checked |
|---|---|---|---|---|
| `markup/media/hero.jpg` | `markup/cases.json` (cases page) | **unverified**: not recorded in the repo. Commit `0789de88` (2026-11-11) says only "the before, after and hero images the cases name", with no source | **unverified** | 2026-12-24 |
| `markup/media/before.webp` | `markup/cases.json` (Compare case) | **unverified**: same as above | **unverified** | 2026-12-24 |
| `markup/media/after.webp` | `markup/cases.json` (Compare, Section cases) | **unverified**: same as above | **unverified** | 2026-12-24 |

The images are served only by the cases page (`scripts/cases.mjs`), not from `dist/`. Their metadata was not read, because no tool for it is installed here (`file` and `strings` are missing), so no author or EXIF data was checked.

## 5. Transitive production packages

All packages in the production tree (`npm ls --all --omit=dev`, excluding the direct ones above). Licenses read from each installed `package.json`.

| Package | Version | License | Repository | Date checked |
|---|---|---|---|---|
| @codemirror/lint | 6.9.7 | MIT | https://code.haverbeke.berlin/codemirror/lint | 2026-12-24 |
| @codemirror/streamparser | 6.0.0 | MIT | https://code.haverbeke.berlin/codemirror/streamparser | 2026-12-24 |
| @isaacs/nonrecursive-glob-match | 1.1.10 | BlueOak-1.0.0 | https://github.com/isaacs/nonrecursive-glob-match | 2026-12-24 |
| @lezer/common | 1.5.4 | MIT | https://code.haverbeke.berlin/lezer/common | 2026-12-24 |
| @lezer/css | 1.3.9 | MIT | https://code.haverbeke.berlin/lezer/css | 2026-12-24 |
| @lezer/html | 1.3.13 | MIT | https://github.com/lezer-parser/html | 2026-12-24 |
| @lezer/javascript | 1.5.6 | MIT | https://code.haverbeke.berlin/lezer/javascript | 2026-12-24 |
| @lezer/lr | 1.4.11 | MIT | https://code.haverbeke.berlin/lezer/lr | 2026-12-24 |
| @marijn/find-cluster-break | 1.0.4 | MIT | https://code.haverbeke.berlin/marijn/find-cluster-break | 2026-12-24 |
| @one-ini/wasm | 0.2.1 | MIT | https://github.com/one-ini/core | 2026-12-24 |
| @types/geojson | 7946.0.16 | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped | 2026-12-24 |
| @types/supercluster | 7.1.3 | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped | 2026-12-24 |
| abbrev | 5.0.0 | ISC | https://github.com/npm/abbrev-js | 2026-12-24 |
| balanced-match | 4.0.4 | MIT | https://github.com/juliangruber/balanced-match | 2026-12-24 |
| brace-expansion | 5.0.12 | MIT | https://github.com/juliangruber/brace-expansion | 2026-12-24 |
| commander | 14.0.3 | MIT | https://github.com/tj/commander.js | 2026-12-24 |
| config-chain | 1.1.13 | MIT | https://github.com/dominictarr/config-chain | 2026-12-24 |
| crelt | 1.0.7 | MIT | https://code.haverbeke.berlin/marijn/crelt | 2026-12-24 |
| editorconfig | 3.0.2 | MIT | https://github.com/editorconfig/editorconfig-core-js | 2026-12-24 |
| entities | 9.0.0 | BSD-2-Clause | https://github.com/fb55/entities | 2026-12-24 |
| fast-equals | 5.4.5 | MIT | https://github.com/planttheidea/fast-equals | 2026-12-24 |
| glob | 14.0.9 | BlueOak-1.0.0 | https://github.com/isaacs/node-glob | 2026-12-24 |
| ini | 1.3.8 | ISC | https://github.com/isaacs/ini | 2026-12-24 |
| js-cookie | 3.0.8 | MIT | https://github.com/js-cookie/js-cookie | 2026-12-24 |
| kdbush | 4.1.0 | ISC | https://github.com/mourner/kdbush | 2026-12-24 |
| lru-cache | 11.6.6 | BlueOak-1.0.0 | ssh://git@github.com/isaacs/node-lru-cache | 2026-12-24 |
| minimatch | 11.0.10 | BlueOak-1.0.0 | ssh://git@github.com/isaacs/minimatch | 2026-12-24 |
| minipass | 7.1.3 | BlueOak-1.0.0 | https://github.com/isaacs/minipass | 2026-12-24 |
| nopt | 10.0.1 | ISC | https://github.com/npm/nopt | 2026-12-24 |
| path-scurry | 3.0.3 | BlueOak-1.0.0 | https://github.com/isaacs/path-scurry | 2026-12-24 |
| proto-list | 1.2.4 | ISC | https://github.com/isaacs/proto-list | 2026-12-24 |
| semver | 7.8.6 | ISC | https://github.com/npm/node-semver | 2026-12-24 |
| style-mod | 4.1.4 | MIT | https://code.haverbeke.berlin/marijn/style-mod | 2026-12-24 |
| supercluster | 8.0.1 | ISC | https://github.com/mapbox/supercluster | 2026-12-24 |
| w3c-keyname | 2.2.8 | MIT | https://github.com/marijnh/w3c-keyname | 2026-12-24 |

Count: 35 transitive packages, plus 15 direct packages (section 1) and 34 fonts (section 2). Checked 2026-12-24.

## 6. Not shipped (dev only)

Not in `dist/` and not part of the shipped files: @axe-core/playwright (MPL-2.0), @playwright/test (Apache-2.0), esbuild (MIT), postcss (MIT). Checked 2026-12-24.

## 7. Unverified and open

- Upstream license pages not opened (see the top of this file). The fontsource packages' LICENSE files and the npm `license` fields were read locally.
- Source Serif 4 (`@fontsource-variable/source-serif-4`): its LICENSE file names no copyright holder; the holder is in the font files, not checked.
- Images in `markup/media/`: source and license unknown (section 4).
- The notice files now ship in `dist/` (section "Verdict"). Whether they meet the p5 duty (section 1a: option a, b, c, d or e) is **not confirmed**; Marcos decides which option.

