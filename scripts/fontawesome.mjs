/*
 * npm run icons: the Font Awesome icons the theme ships, from the theme's own source (task 203, issue #1096).
 *
 *   styles/fontawesome.css          the trimmed set: every rule of Font Awesome's all.css except the icon rules
 *                                   of icons the theme does not use (core.css imports it; a host may swap it)
 *   styles/fontawesome.icons.json   the names kept, one list
 *   markup/settings.json            the icon settings' "about" text ends with the same list, so the editor and
 *                                   the CSS can't disagree
 *
 * An icon is used when the theme's source (markup/*.json strings, core/, lib/, scripts/, styles/) names it: as
 * "fa-<name>" or as a quoted string "<name>". Site content can still name any other icon; it needs the full set
 * (styles/fontawesome-full.css, README "Icons").
 *
 *   npm run icons           write the three files
 *   npm run icons -- --check   exit 1 if any of them is out of date (npm test runs this)
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FA = join(ROOT, 'node_modules/@fortawesome/fontawesome-free');
const CSS_OUT = join(ROOT, 'styles/fontawesome.css');
const LIST_OUT = join(ROOT, 'styles/fontawesome.icons.json');
const SETTINGS = join(ROOT, 'markup/settings.json');
const CHECK = process.argv.includes('--check');

// The icon settings whose "about" says which icons work out of the box.
const ICON_SETTINGS = [
  [ 'Button', 'icon' ], [ 'DockItem', 'icon' ], [ 'OrbitItem', 'icon' ], [ 'RadialMenuItem', 'icon' ],
  [ 'Stars', 'icon' ], [ 'Tab', 'icon' ], [ 'TimelineItem', 'icon' ], [ 'Icon', 'name' ], 
];
// Names the theme uses that no scan above can see: core/data-table.js sortIcon() returns them from a ternary.
const NAMED_IN_CODE = [ 'sort-up', 'sort-down' ];

const WORKS = 'Works out of the box: ';

const version = JSON.parse(readFileSync(join(FA, 'package.json'), 'utf8')).version;

// ---- 1. Font Awesome's icon rules: `.fa-<name>[, .fa-<alias>] { --fa: "\f…"; }` ------------------------------
const faCss = readFileSync(join(FA, 'css/all.css'), 'utf8');
const license = faCss.match(/^\/\*![\s\S]*?\*\//)[0];
const noComments = faCss.replace(/\/\*[\s\S]*?\*\//g, '');

/** Top-level blocks as { prelude, body, raw }; a block's body may hold nested braces (@media). */
function topLevelBlocks(css) {
  const blocks = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    let depth = 0;
    let j = open;
    for (; j < css.length; j++) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}' && --depth === 0) break;
    }
    const prelude = css.slice(i, open).trim();
    blocks.push({ prelude, body: css.slice(open + 1, j), raw: css.slice(i, j + 1).trim() });
    i = j + 1;
  }
  return blocks;
}

const blocks = topLevelBlocks(noComments);
const iconBlocks = blocks.filter((b) => /--fa:/.test(b.body));
const iconSelectors = iconBlocks.flatMap((b) => b.prelude.split(',').map((s) => s.trim()));
const badSelector = iconSelectors.find((s) => !/^\.fa-[a-z0-9-]+$/.test(s));
if (badSelector) throw new Error(`fontawesome: an icon rule with an unexpected selector: ${badSelector}`);
const allNames = new Set(iconSelectors.map((s) => s.slice(4)));

// ---- 2. The theme's source: which names it uses ------------------------------------------------------------
const SCAN_DIRS = [ 'markup', 'core', 'lib', 'scripts', 'styles' ];
const SCAN_SKIP = new Set([ 'node_modules', 'dist', 'tests', 'docs', 'archive' ]);
const SKIP_FILES = new Set([ CSS_OUT, LIST_OUT, fileURLToPath(import.meta.url) ]); // generated: not uses
const used = new Set();

// Every string in a JSON file, with whether it sits under an icon key ("icon", "activeIcon", "submitIcon" and their
// "default"): there a string is a name whole, anywhere else only through scanText (no quoted-word guessing).
function scanJson(value, underIcon = false) {
  if (typeof value === 'string') {
    if (underIcon) used.add(value.replace(/^fa-/, ''));
    scanText(value);
  } else if (Array.isArray(value)) {
    value.forEach((v) => scanJson(v, underIcon));
  } else if (value && typeof value === 'object') {
    for (const [ key, v ] of Object.entries(value)) {
      if (key === 'about') continue; // help text for editors: it names icons only as examples
      scanText(key);
      scanJson(v, underIcon || /icon/i.test(key));
    }
  }
}

// Where a script names an icon: `icon: 'x'`, `icon('x')`, `buttonIcon('x')`, `iconClass('x')`, `event.icon ?? 'x'`,
// `data-icon="x"` (also escaped inside a JSON string). Only these: a quoted word elsewhere is not an icon.
const ICON_ARG = /(?:icon|Icon|glyph)\w*\s*(?:\?\?|\|\||[:=(,])\s*\\?(["'`])([a-z0-9-]+)\\?\1/g;

function scanText(text) {
  for (const m of text.matchAll(/fa-([a-z0-9-]+)/g)) used.add(m[1]);
  for (const m of text.matchAll(ICON_ARG)) used.add(m[2]);
}

function walk(dir, visit) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (SCAN_SKIP.has(entry) || SKIP_FILES.has(path)) continue;
    if (statSync(path).isDirectory()) walk(path, visit);
    else visit(path);
  }
}

for (const dir of SCAN_DIRS) {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) continue;
  walk(abs, (path) => {
    if (path.endsWith('.json')) {
      const data = JSON.parse(readFileSync(path, 'utf8'));
      // The "about" texts are help for editors, not uses: they name icons only as examples.
      scanJson(data);
    } else if (/\.(m?js|css)$/.test(path)) {
      scanText(readFileSync(path, 'utf8'));
    }
  });
}

const names = [ ...new Set([ ...used, ...NAMED_IN_CODE ]) ].filter((n) => allNames.has(n)).sort();

// ---- 3. The trimmed stylesheet -----------------------------------------------------------------------------
const keep = new Set(names);
const kept = [];
for (const block of blocks) {
  if (!/--fa:/.test(block.body)) { kept.push(block.raw); continue; }
  const selectors = block.prelude.split(',').map((s) => s.trim()).filter((s) => keep.has(s.slice(4)));
  if (selectors.length) kept.push(`${selectors.join(',\n')} {${block.body}}`);
}
// The fonts: all.css names them relative to itself (../webfonts/); from styles/ that is the package, by name.
const FONT_URL = /url\("\.\.\/webfonts\//g;
const cssOut = `/*
${license.split('\n').slice(1, -1).map((line) => ` *${line.slice(2)}`).join('\n')}
 *
 * The icons the theme uses (${names.length} of ${allNames.size} in Font Awesome ${version}). Generated by
 * \`npm run icons\` (scripts/fontawesome.mjs): do not edit. Any other icon needs the full set (fontawesome-full.css).
 */
${kept.join('\n\n').replace(FONT_URL, 'url("@fortawesome/fontawesome-free/webfonts/')}
`;

// ---- 4. The list, and the settings' "about" texts ----------------------------------------------------------
const listOut = `${JSON.stringify({ fontAwesome: version, icons: names }, null, 2)}\n`;

const tail = `${WORKS}${names.join(', ')}. Any other icon needs the full set loaded by the site (README: Icons).`;
let settingsText = readFileSync(SETTINGS, 'utf8');
for (const [ component, key ] of ICON_SETTINGS) {
  const lineStart = settingsText.indexOf(`\n  "${component}": `);
  if (lineStart < 0) throw new Error(`fontawesome: no ${component} in markup/settings.json`);
  const lineEnd = settingsText.indexOf('\n', lineStart + 1);
  let line = settingsText.slice(lineStart, lineEnd);
  const keyAt = line.indexOf(`"${key}": {`);
  if (keyAt < 0) throw new Error(`fontawesome: no ${component}.${key} in markup/settings.json`);
  const aboutAt = line.indexOf('"about": "', keyAt);
  if (aboutAt < 0) throw new Error(`fontawesome: ${component}.${key} has no about`);
  // The text is raw JSON: find the closing quote, skipping the escaped ones (\\").
  const start = aboutAt + '"about": "'.length;
  let close = start;
  while (line[close] !== '"' || line[close - 1] === '\\') close++;
  let head = line.slice(start, close);
  if (head.includes(WORKS)) head = head.slice(0, head.indexOf(WORKS)).trimEnd();
  if (!/[.!?…]$/.test(head)) head += '.';
  const escaped = `${head} ${tail}`; // the tail is names and punctuation only: no quotes or backslashes
  line = line.slice(0, start) + escaped + line.slice(close);
  settingsText = settingsText.slice(0, lineStart) + line + settingsText.slice(lineEnd);
}
JSON.parse(settingsText); // the edit must still be valid JSON

// ---- 5. Write, or check --------------------------------------------------------------------------------------
const outputs = [
  [ CSS_OUT, cssOut ],
  [ LIST_OUT, listOut ],
  [ SETTINGS, settingsText ],
];
const stale = outputs.filter(([ path, text ]) => !existsSync(path) || readFileSync(path, 'utf8') !== text);
if (CHECK) {
  if (stale.length) {
    console.error(`npm run icons: out of date: ${stale.map(([ p ]) => relative(ROOT, p)).join(', ')}. Run: npm run icons`);
    process.exit(1);
  }
  console.log(`icons: ${names.length} icons, up to date (Font Awesome ${version})`);
} else {
  for (const [ path, text ] of outputs) writeFileSync(path, text);
  console.log(`icons: ${names.length} of ${allNames.size} icons kept (Font Awesome ${version})`);
}
