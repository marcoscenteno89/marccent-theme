/*
 * npm run layout-check: where each component's code is, against the layout in #1498. Report only: it never fails.
 *
 * For every component key in markup/settings.json it prints:
 *   js          its JS file (components/<name>/, core/ or lib/), matched by the key's kebab-case name (or that name plus "s")
 *   css         its CSS file (components/<name>/ or styles/components/), matched the same way
 *   importers   the files that import each of those (a quoted import, @import, require or import() path)
 * Then it lists:
 *   outside     every file outside the layout: lib/ (removed by task 10), component JS in core/ (moves into
 *               components/<name>/), styles/components/ (moves into components/<name>/), and loose styles/*.css
 *               other than styles/hovers.css
 *   imports     an import from one component's file into another component's file
 *   counts      hover rules outside styles/hovers.css and keyframes outside styles/base/animations.css
 *
 *   node scripts/layout-check.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'dist', '.git', 'test-results', 'playwright-report', 'coverage']);
const SCANNED = ['components', 'core', 'lib', 'styles', 'scripts', 'tests', 'server'];
const CODE = /\.(js|mjs|cjs|css)$/;

const toRel = (abs) => relative(ROOT, abs).split(sep).join('/');
const stripExt = (p) => p.replace(/\.(js|mjs|css)$/, '');
const kebab = (key) => key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase();

// Every file under the given folders (relative to the repo), skipping build output and dependencies.
const listFiles = (dirs, keep = () => true) => {
  const out = [];
  const visit = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (SKIP.has(entry.name)) continue;
      const abs = join(dir, entry.name);
      if (entry.isDirectory()) visit(abs);
      else if (keep(abs)) out.push(toRel(abs));
    }
  };
  for (const dir of dirs) visit(join(ROOT, dir));
  return out.sort();
};

// The first existing file for a key: its own folder (components/<name>/<name>), then kebab name, then kebab name plus "s" (icons.css for Icon).
const findFile = (folders, key, ext) => {
  const name = kebab(key);
  const own = `components/${name}/${name}${ext}`;
  if (existsSync(join(ROOT, own))) return own;
  for (const folder of folders) {
    for (const candidate of [name, `${name}s`]) {
      const file = `${folder}/${candidate}${ext}`;
      if (existsSync(join(ROOT, file))) return file;
    }
  }
  return null;
};

// The paths a file imports, resolved from its folder and from the repo root.
// Only import contexts: `from '…'`, `import '…'`, `import('…')`, `require('…')`, `@import "…"` and `@import url(…)`.
const IMPORT = /(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\s*\(\s*|@import\s+(?:url\(\s*)?)(['"`])([^'"`\n]+)\1/g;
const importsOf = (file) => {
  const text = readFileSync(join(ROOT, file), 'utf8');
  const dir = dirname(join(ROOT, file));
  const targets = new Set();
  for (const match of text.matchAll(IMPORT)) {
    const literal = match[2];
    for (const abs of [join(dir, literal), join(ROOT, literal)]) {
      const target = toRel(normalize(abs));
      if (!target.startsWith('..')) targets.add(stripExt(target));
    }
  }
  targets.delete(stripExt(file));
  return targets;
};

const settings = JSON.parse(readFileSync(join(ROOT, 'markup', 'settings.json'), 'utf8'));
const keys = Object.keys(settings);

const jsFile = Object.fromEntries(keys.map((key) => [key, findFile(['core', 'lib'], key, '.js')]));
const cssFile = Object.fromEntries(keys.map((key) => [key, findFile(['styles/components'], key, '.css')]));

// Every scanned code file's import targets, and the reverse: target -> files that import it.
const codeFiles = listFiles(SCANNED, (abs) => CODE.test(abs));
const importsByFile = new Map(codeFiles.map((file) => [file, importsOf(file)]));
const importersOf = new Map();
for (const [file, targets] of importsByFile) {
  for (const target of targets) {
    if (!importersOf.has(target)) importersOf.set(target, []);
    importersOf.get(target).push(file);
  }
}
// A component's JS and CSS share one name in its folder, so a stylesheet's importers are the stylesheets, and a script's the scripts.
const importersFor = (file) => (file ? (importersOf.get(stripExt(file)) || []).filter((f) => f.endsWith('.css') === file.endsWith('.css')).sort() : []);

const label = (file) => file ?? '(none)';
const list = (files) => (files.length ? files.join(', ') : '-');

// Table: one row per component key.
const rows = keys.map((key) => [
  key,
  label(jsFile[key]),
  label(cssFile[key]),
  String(importersFor(jsFile[key]).length),
  String(importersFor(cssFile[key]).length),
  list(importersFor(jsFile[key])),
  list(importersFor(cssFile[key])),
]);
const header = ['key', 'js', 'css', 'js#', 'css#', 'js importers', 'css importers'];
const widths = header.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
const line = (cells) => cells.map((c, i) => c.padEnd(widths[i])).join('  ').trimEnd();

console.log('layout-check: markup/settings.json component keys vs the layout in #1498 (report only)\n');
console.log(`Component keys: ${keys.length}`);
console.log(`With a JS file: ${keys.filter((k) => jsFile[k]).length} (components/: ${keys.filter((k) => jsFile[k]?.startsWith('components/')).length}, core/: ${keys.filter((k) => jsFile[k]?.startsWith('core/')).length}, lib/: ${keys.filter((k) => jsFile[k]?.startsWith('lib/')).length})`);
console.log(`With a CSS file: ${keys.filter((k) => cssFile[k]).length} (components/: ${keys.filter((k) => cssFile[k]?.startsWith('components/')).length}, styles/components/: ${keys.filter((k) => cssFile[k]?.startsWith('styles/')).length})`);
console.log(`With both: ${keys.filter((k) => jsFile[k] && cssFile[k]).length}; with neither: ${keys.filter((k) => !jsFile[k] && !cssFile[k]).length}\n`);

console.log('Table (js#/css# = number of importers; lists are the importing files, "-" = none)');
console.log(line(header));
console.log(line(widths.map((w) => '-'.repeat(w))));
for (const row of rows) console.log(line(row));

// Files outside the layout.
const componentJs = new Set(Object.values(jsFile).filter(Boolean));
const componentCss = new Set(Object.values(cssFile).filter(Boolean));
const outside = [];
for (const file of listFiles(['lib'])) outside.push([file, 'lib/ is removed (task 10); its files move into components/<name>/ or core/']);
for (const file of componentJs) if (file.startsWith('core/')) outside.push([file, 'component file in core/ (core/ is the shared engine only); moves to components/<name>/']);
for (const file of listFiles(['styles/components'], (abs) => CODE.test(abs))) {
  outside.push([file, componentCss.has(file) ? 'component CSS; moves to components/<name>/ (styles/components/ is removed, task 14)' : 'in styles/components/ with no component key; moves or is removed']);
}
for (const file of listFiles(['styles'], (abs) => abs.endsWith('.css') && dirname(abs) === join(ROOT, 'styles'))) {
  if (file === 'styles/hovers.css') continue;
  outside.push([file, 'loose stylesheet in styles/ (only styles/hovers.css may stay there)']);
}
console.log(`\nFiles outside the layout: ${outside.length}`);
for (const [file, reason] of outside) console.log(`  ${file}  -- ${reason}`);

// Imports from one component's file into another component's file.
const componentByFile = new Map([...keys.flatMap((key) => [[stripExt(jsFile[key] || ''), key], [stripExt(cssFile[key] || ''), key]])].filter(([f]) => f));
const crossImports = [];
for (const key of keys) {
  for (const file of [jsFile[key], cssFile[key]].filter(Boolean)) {
    for (const target of importsByFile.get(file) || []) {
      const other = componentByFile.get(target);
      if (other && other !== key) crossImports.push(`  ${key} (${file}) imports ${other} (${target})`);
    }
  }
}
console.log(`\nImports from one component's file into another's: ${crossImports.length}`);
for (const line of crossImports) console.log(line);

// Measured counts from #1498: hovers and keyframes outside their shared files.
const stylesheets = listFiles(['components', 'styles'], (abs) => abs.endsWith('.css'));
const hoverFiles = stylesheets.filter((f) => f !== 'styles/hovers.css' && /:hover\b/.test(readFileSync(join(ROOT, f), 'utf8')));
const keyframeFiles = stylesheets.filter((f) => f !== 'styles/base/animations.css' && /@keyframes\s/.test(readFileSync(join(ROOT, f), 'utf8')));
console.log(`\nHover rules (":hover") in stylesheets outside styles/hovers.css: ${hoverFiles.length} files`);
for (const f of hoverFiles) console.log(`  ${f}`);
console.log(`Keyframes (@keyframes) in stylesheets outside styles/base/animations.css: ${keyframeFiles.length} files`);
for (const f of keyframeFiles) console.log(`  ${f}`);
console.log(`\nChecked: ${new Date().toISOString().slice(0, 10)}, ${codeFiles.length} code files scanned (${SCANNED.join(', ')}).`);
console.log('Heuristic: importers are quoted import/require/@import paths; a path string that is not an import (a comment-free string in a script) can count too.');
