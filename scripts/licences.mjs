/*
 * The licence and notice files that ship in dist/ (docs/RESALE-LICENSES.md, "Verdict for a template sale").
 * Called by scripts/build.mjs after the bundles are written. It writes:
 *   dist/LICENSE.md                 the index: every package in the bundles and the fonts, its version, its license
 *                                   and where its license text is; the Font Awesome attribution; the p5 notice
 *   dist/licenses/<package>.txt     the full license text of each package (copied from node_modules, unchanged)
 *   dist/LICENSE                    marccent-theme's own ISC license
 * Packages come from esbuild's metafile (every file that went into a bundle) plus the fonts in markup/fonts.json.
 * Throws if a package has no license file, so a build cannot ship a bundle without its text.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LICENSE_NAMES = /^(licen[cs]e|copying)(\.(md|txt|markdown))?$/i;

// The packages in node_modules that a bundle or a font file came from: "@scope/name" or "name".
export function packagesOf(inputPaths) {
  const names = new Set();
  for (const path of inputPaths) {
    const match = path.replace(/\\/g, '/').match(/(?:^|\/)node_modules\/((?:@[^/]+\/)?[^/]+)\//);
    if (match) names.add(match[1]);
  }
  return names;
}

function readPackage(root, name) {
  const dir = join(root, 'node_modules', name);
  const meta = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  const file = readdirSync(dir).find((f) => LICENSE_NAMES.test(f));
  if (!file) throw new Error(`licence: ${name} has no LICENSE file in ${dir}`);
  const repo = typeof meta.repository === 'string' ? meta.repository : meta.repository?.url ?? '';
  return {
    name,
    version: meta.version,
    license: typeof meta.license === 'string' ? meta.license : JSON.stringify(meta.license ?? 'unknown'),
    repo: repo.replace(/^git\+/, ''),
    text: readFileSync(join(dir, file), 'utf8'),
  };
}

const fileNameOf = (name) => `${name.replace(/^@/, '').replace('/', '--')}.txt`;

/*
 * Font Awesome Free's icons are CC BY 4.0 and need attribution. Its LICENSE.txt is copied with the rest; this line
 * goes into the index so the attribution is visible without opening the text.
 */
const FONT_AWESOME = '@fortawesome/fontawesome-free';

export function writeLicences({ root, dist, metafile, fonts, version }) {
  const bundled = packagesOf([ ...Object.keys(metafile.inputs) ]);
  const fontPackages = new Set(Object.values(fonts).map((font) => font.package));
  const all = [ ...new Set([ ...bundled, ...fontPackages ]) ].sort();
  const entries = all.map((name) => readPackage(root, name));

  mkdirSync(join(dist, 'licenses'), { recursive: true });
  for (const entry of entries) writeFileSync(join(dist, 'licenses', fileNameOf(entry.name)), entry.text);
  copyFileSync(join(root, 'LICENSE'), join(dist, 'LICENSE'));

  const rows = entries.map((e) => `| ${e.name} | ${e.version} | ${e.license} | [${fileNameOf(e.name)}](licenses/${fileNameOf(e.name)}) |`);
  const byName = new Map(entries.map((e) => [ e.name, e ]));
  const fontLines = Object.values(fonts).map((font) => {
    const rfn = /with Reserved Font Name/.test(byName.get(font.package).text) ? ' (Reserved Font Name)' : '';
    return `- ${font.name} (\`${font.package}\`)${rfn}`;
  });
  const index = `# Licences and notices

marccent-theme ${version} (ISC, see [LICENSE](LICENSE)). This folder lists every third-party package in the files
in this folder, with its version and license. The full text of each license is in [licenses/](licenses/).

## Notices that must travel with the files

- **Fonts (SIL Open Font License 1.1).** The fonts below are in \`fonts/\`. Their license texts are listed here. Some
  marked "(Reserved Font Name)" carry a Reserved Font Name: a modified copy may not use that name.
${fontLines.join('\n')}
- **Font Awesome Free (CC BY 4.0 icons, SIL OFL 1.1 fonts, MIT code).** Icons: Font Awesome Free by Fonticons, Inc.
  Attribution is required under CC BY 4.0. Brand icons are trademarks of their owners.
- **p5.js (GNU Lesser General Public License 2.1).** p5 is used by the canvas animations and is in \`chunks/\`, separate
  from \`marccent.js\`. The license text is in [licenses/p5.txt](licenses/p5.txt).
- **MIT, ISC and Apache-2.0 packages.** Their copyright and license notices are in the texts listed below.

## Packages

| Package | Version | License | Text |
|---|---|---|---|
${rows.join('\n')}
`;
  writeFileSync(join(dist, 'LICENSE.md'), index);

  return { count: entries.length, fontAwesome: bundled.has(FONT_AWESOME) };
}

/* The notices the release output must contain, one per family (the check the build and the tests run). */
export function checkLicences(dist, { fonts, metafile }) {
  const missing = [];
  const need = (file) => { if (!existsSync(join(dist, file))) missing.push(file); };
  need('LICENSE.md');
  need('LICENSE');
  need('licenses/p5.txt');
  for (const font of Object.values(fonts)) need(join('licenses', fileNameOf(font.package)));
  for (const name of packagesOf(Object.keys(metafile.inputs))) need(join('licenses', fileNameOf(name)));
  if (missing.length) throw new Error(`licence files missing from dist/: ${missing.join(', ')}`);
}
