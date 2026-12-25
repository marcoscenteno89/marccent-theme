#!/usr/bin/env node
/*
 * npm run css-duplicates: finds styling waste in the theme's CSS, its component source and its rendered markup
 * (docs/tasks/marccent-theme/009-css-duplication-tests.md). Not part of npm test yet: task 011 wires it in.
 *
 * Source scan (S), every .js file under components/ (the folder was removed by #1213, so the scan is empty until it returns): static inline styles written by the code, in style={{ }} objects,
 * style: { } objects, style="" strings, .style.x = and .style.setProperty(). A value built from a variable is UNKNOWN.
 *
 * Rendered scan (R), markup/reference.json: A1 duplicate rules; A2 a class defined in two files, or a @keyframes name
 * written twice; C1 a class, or an inline declaration, that duplicates a utility; C2 a class no stylesheet defines;
 * B static inline styles.
 *
 * Two things that are not waste (docs/PRODUCT-LINE.md section 9, 2026-12-25): a class whose motion is in
 * base/animations.css and whose look is in its component file, when no property is set in both; and a class with no
 * style that a script or a test looks up (a hook). The classes of an npm stylesheet a file imports count as defined.
 *
 * A dynamic declaration (a custom property, or a value with var(--...)) is never reported, in either scan.
 *
 * Usage: node scripts/css-duplicates.mjs [--styles dir] [--components dir] [--reference file] [--allowlist file]
 *                                       [--hooks dir] [--findings file]
 *        node scripts/css-duplicates.mjs --selftest
 * Prints FAIL and WARN lines, then a summary. Exits 1 when a check fails. Warnings and unknowns never change the exit code.
 * Each inline-* WARN line names the renderer file (scripts/markup-renderers/*.mjs) that defines its case's render key, or '(no renderer file)'.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { parseFragment } from 'parse5';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULTS = {
  styles: join(ROOT, 'styles'),
  components: join(ROOT, 'components'),
  reference: join(ROOT, 'markup/reference.json'),
  allowlist: join(ROOT, 'markup/inline-allowlist.json'),
  hooks: [join(ROOT, 'core'), join(ROOT, 'lib'), join(ROOT, 'tests')], // where scripts and tests look classes up
};
// Paths relative to --styles.
const UTILITY_FILES = new Set(['utilities.css', 'variants.css', 'layout.css']);
const ANIMATIONS_FILE = 'base/animations.css'; // every animation's one home (docs/AGENTS.md rule 15)

// Every check, its scan and its level, in the order the output and the findings file use.
const CHECKS = [
  { check: 'dup-rule', scan: 'rendered', level: 'FAIL' },
  { check: 'dup-class', scan: 'rendered', level: 'FAIL' },
  { check: 'class-duplicates-utility', scan: 'rendered', level: 'FAIL' },
  { check: 'class-undefined', scan: 'rendered', level: 'FAIL' },
  { check: 'allowlist', scan: 'rendered', level: 'FAIL' },
  { check: 'src-static', scan: 'source', level: 'WARN' },
  { check: 'src-unknown', scan: 'source', level: 'WARN' },
  { check: 'inline-static', scan: 'rendered', level: 'WARN' },
  { check: 'inline-repeated', scan: 'rendered', level: 'WARN' },
  { check: 'inline-duplicates-utility', scan: 'rendered', level: 'WARN' },
];
const LEVEL = Object.fromEntries(CHECKS.map((c) => [c.check, c.level]));
const SCAN = Object.fromEntries(CHECKS.map((c) => [c.check, c.scan]));

// ---------- small helpers ----------

function parseArgs(argv) {
  const opts = { ...DEFAULTS, findings: null, selftest: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--selftest') opts.selftest = true;
    else if (arg === '--hooks') {
      const value = argv[++i];
      if (value === undefined) throw new Error(`${arg} needs a path`);
      opts.hooks = [resolve(ROOT, value)];
    }
    else if (arg.startsWith('--') && ['styles', 'components', 'reference', 'allowlist', 'findings'].includes(arg.slice(2))) {
      const value = argv[++i];
      if (value === undefined) throw new Error(`${arg} needs a path`);
      opts[arg.slice(2)] = resolve(ROOT, value);
    } else throw new Error(`unknown argument ${arg}`);
  }
  return opts;
}

function walk(dir, keep) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(path, keep));
    else if (keep(path)) out.push(path);
  }
  return out.sort();
}

const rel = (path) => relative(ROOT, path);

// The renderer files (scripts/markup-renderers/*.mjs): each render key (a property of its exported renderers object) -> its file, relative to the repo root.
const RENDERER_DIR = join(ROOT, 'scripts/markup-renderers');
const NO_RENDERER_FILE = '(no renderer file)';
function rendererFiles() {
  const files = new Map();
  const entries = readdirSync(RENDERER_DIR).filter((name) => name.endsWith('.mjs')).sort();
  for (const name of entries) {
    const file = join(RENDERER_DIR, name);
    // Whole-line comments go first: an apostrophe in one ("React's") would confuse the quote tracking in matchBrace and splitTop.
    const text = readFileSync(file, 'utf8').replace(/^\s*\/\/.*$/gm, '');
    const start = text.search(/\brenderers\s*=\s*\{/);
    if (start < 0) continue;
    const open = text.indexOf('{', start);
    const close = matchBrace(text, open);
    if (close < 0) continue;
    for (let entry of splitTop(text.slice(open + 1, close), ',')) {
      // Read the entry's key: name: value, 'name': value, "name": value, name(...) {}, or a shorthand name alone.
      entry = entry.trim();
      const match = entry.match(/^(?:'([^']+)'|"([^"]+)"|([\w$]+))\s*(?:[:(]|$)/);
      if (!match) continue;
      const key = match[1] ?? match[2] ?? match[3];
      if (!files.has(key)) files.set(key, rel(file));
    }
  }
  return files;
}

// A declaration as "prop:value", the form every comparison uses: lowercase property, one-space values.
const declKey = (prop, value) => `${prop.trim().toLowerCase()}:${value.replace(/\s+/g, ' ').trim()}`;

// Dynamic: a custom property, or a value that reads a custom property. Never reported.
const isDynamic = (prop, value) => prop.startsWith('--') || value.includes('var(--');

const kebab = (name) => (name.startsWith('--') ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`));

const unescapeClass = (raw) => raw.replace(/\\(.)/g, '$1');

// Classes named anywhere in a selector, attribute selectors left out.
function selectorClasses(selector) {
  const bare = selector.replace(/\[[^\]]*\]/g, '');
  return [...bare.matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => unescapeClass(m[1]));
}

// Index of the brace that closes the one at `open`, or -1.
function matchBrace(text, open) {
  let depth = 0;
  let quote = null;
  for (let k = open; k < text.length; k++) {
    const c = text[k];
    if (quote) {
      if (c === '\\') k++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') quote = c;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return k;
  }
  return -1;
}

// Splits on a separator that is outside (), {}, [] and quotes.
function splitTop(text, separator) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let current = '';
  for (let k = 0; k < text.length; k++) {
    const c = text[k];
    if (quote) {
      current += c;
      if (c === '\\' && k + 1 < text.length) current += text[++k];
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') quote = c;
    if ('([{'.includes(c)) depth++;
    if (')]}'.includes(c)) depth--;
    if (c === separator && depth === 0 && !quote) {
      parts.push(current);
      current = '';
    } else current += c;
  }
  parts.push(current);
  return parts;
}

// A style attribute's declarations, split on ; outside parentheses and quotes.
const splitDeclarations = (text) => splitTop(text, ';').map((s) => s.trim()).filter(Boolean);

function parseDeclaration(text) {
  const colon = text.indexOf(':');
  if (colon < 0) return null;
  return { prop: text.slice(0, colon).trim().toLowerCase(), value: text.slice(colon + 1).replace(/\s+/g, ' ').trim() };
}

// The text of a JavaScript literal (quoted without interpolation, or a plain number), or null.
function literalValue(text) {
  const quoted = /^(['"`])([^'"`\\$]*)\1$/.exec(text);
  if (quoted) return quoted[2];
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(text)) return text;
  return null;
}

// ---------- CSS (rendered scan, A and C) ----------

function cssFiles(stylesDir) {
  return walk(stylesDir, (path) => {
    if (!path.endsWith('.css')) return false;
    const inside = relative(stylesDir, path);
    // Generated by styles/themes/designs.gen.mjs (designs.css, designs/), and bundle.css, which only imports.
    return !(inside === 'bundle.css' || inside === 'designs.css' || inside.startsWith('themes/') || inside.startsWith('designs/'));
  });
}

function parseCss(file, stylesDir) {
  const root = postcss.parse(readFileSync(file, 'utf8'), { from: file });
  const rules = [];
  root.walkRules((rule) => {
    const selector = rule.selector.replace(/\s+/g, ' ').trim();
    const ancestors = [];
    for (let p = rule.parent; p && p.type !== 'root'; p = p.parent) {
      if (p.type === 'atrule') ancestors.unshift(`@${p.name} ${p.params}`.replace(/\s+/g, ' ').trim());
    }
    const decls = (rule.nodes ?? [])
      .filter((node) => node.type === 'decl')
      .map((d) => declKey(d.prop, d.important ? `${d.value} !important` : d.value));
    const exact = /^\.((?:\\.|[\w-])+)$/.exec(selector);
    rules.push({
      rel: rel(file),
      line: rule.source?.start?.line ?? 0,
      selector,
      ancestors,
      decls,
      cls: exact ? unescapeClass(exact[1]) : null,
      inUtilityFile: UTILITY_FILES.has(relative(stylesDir, file)),
      inAnimationsFile: relative(stylesDir, file) === ANIMATIONS_FILE,
    });
  });
  return rules;
}

// Every @keyframes in the stylesheets: its name, and where it is.
function readKeyframes(opts) {
  const found = [];
  for (const file of cssFiles(opts.styles)) {
    postcss.parse(readFileSync(file, 'utf8'), { from: file }).walkAtRules(/keyframes$/i, (rule) => {
      found.push({ name: rule.params.trim(), vendor: rule.name.toLowerCase(), where: `${rel(file)}:${rule.source?.start?.line ?? 0}` });
    });
  }
  return found;
}

// The classes of the npm stylesheets that the theme's files import (@import "swiper/css"). A relative path or a URL is
// not a package.
function importedClasses(opts) {
  const classes = new Set();
  for (const file of cssFiles(opts.styles)) {
    postcss.parse(readFileSync(file, 'utf8'), { from: file }).walkAtRules('import', (rule) => {
      const target = /^(?:url\(\s*)?["']?([^"')\s]+)/.exec(rule.params)?.[1];
      if (!target || /^(?:[./]|[a-z]+:)/i.test(target)) return;
      const css = postcss.parse(readFileSync(createRequire(file).resolve(target), 'utf8'));
      css.walkRules((r) => { for (const cls of selectorClasses(r.selector)) classes.add(cls); });
    });
  }
  return classes;
}

// The classes that scripts and tests look up: named in a selector passed to a lookup ('.orbit-hub'), or in a classList call.
const LOOKUP = /\b(?:querySelector|querySelectorAll|closest|matches|locator|waitForSelector|getElementsByClassName|classList\.(?:add|remove|toggle|contains))\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g;
function hookClasses(dirs) {
  const classes = new Set();
  for (const dir of dirs.filter((d) => existsSync(d))) {
    for (const file of walk(dir, (path) => /\.m?js$/.test(path))) {
      const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
      for (const [call, , argument] of text.matchAll(LOOKUP)) {
        const names = /^(?:classList|getElementsByClassName)/.test(call) ? argument.split(/\s+/).filter(Boolean) : selectorClasses(argument);
        for (const name of names) classes.add(name);
      }
    }
  }
  return classes;
}

function addToSet(map, key, value) {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(value);
}

// ---------- source (S) ----------

// The 1-based line of a character index in the text.
function lineAt(text, index) {
  let line = 1;
  for (let k = 0; k < index; k++) if (text.charCodeAt(k) === 10) line++;
  return line;
}

// One declaration as a hit: static (a literal value), or unknown (built at run time). Null when dynamic (skipped).
function declarationHit(text, index, prop, value, fromAttribute = false) {
  if (isDynamic(prop, value)) return null;
  const line = lineAt(text, index);
  if (fromAttribute ? value.includes('${') : literalValue(value) === null) {
    return { kind: 'unknown', line, expr: `${prop}: ${value}` };
  }
  const literal = fromAttribute ? value : literalValue(value);
  return { kind: 'static', line, prop, value: literal.replace(/\s+/g, ' ').trim() };
}

// Index of the first colon outside (), {}, [] and quotes, or -1.
function topLevelColon(text) {
  let depth = 0;
  let quote = null;
  for (let k = 0; k < text.length; k++) {
    const c = text[k];
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') quote = c;
    else if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth--;
    else if (c === ':' && depth === 0) return k;
  }
  return -1;
}

// The hits of one object's entries (the text between its braces). `index` is the object's position in `text`.
function entryHits(text, inner, index) {
  const found = [];
  for (const entry of splitTop(inner, ',')) {
    const t = entry.trim();
    if (!t || t.startsWith('...')) continue; // a spread: its own object is scanned where it is written
    const colon = topLevelColon(t);
    if (colon < 0) {
      found.push({ kind: 'unknown', line: lineAt(text, index), expr: t });
      continue;
    }
    const key = t.slice(0, colon).trim().replace(/^['"`]|['"`]$/g, '');
    const value = t.slice(colon + 1).trim();
    if (!value || value === 'undefined' || value === 'null') continue;
    const hit = declarationHit(text, index, kebab(key), value);
    if (hit) found.push(hit);
  }
  return found;
}

// Every object inside a slice of the text (a plain object, or one picked by a condition). `base` is the slice's offset in `text`.
function objectHits(text, slice, base) {
  const found = [];
  for (let i = 0; i < slice.length; i++) {
    if (slice[i] !== '{') continue;
    const j = matchBrace(slice, i);
    if (j < 0) break;
    found.push(...entryHits(text, slice.slice(i + 1, j), base + i));
  }
  return found;
}

// style="..." inside a string or template.
function styleAttributeHits(text) {
  const found = [];
  for (const m of text.matchAll(/style=\\?(["'])(.*?)\\?\1/g)) {
    for (const part of splitDeclarations(m[2].replace(/\\$/, ''))) {
      const decl = parseDeclaration(part);
      if (!decl) continue;
      const hit = declarationHit(text, m.index, decl.prop, decl.value, true);
      if (hit) found.push(hit);
    }
  }
  return found;
}

// style={ ... } in JSX.
function jsxStyleHits(text) {
  const found = [];
  for (const m of text.matchAll(/style=\{/g)) {
    const open = m.index + m[0].length - 1;
    const close = matchBrace(text, open);
    if (close > 0) found.push(...objectHits(text, text.slice(open + 1, close), open + 1));
  }
  return found;
}

// style: { ... } object literals.
function styleObjectHits(text) {
  const found = [];
  for (const m of text.matchAll(/\bstyle:\s*\{/g)) {
    const open = m.index + m[0].length - 1;
    const close = matchBrace(text, open);
    if (close > 0) found.push(...objectHits(text, text.slice(open, close + 1), open));
  }
  return found;
}

// el.style.prop = value, then el.style.setProperty(name, value).
function styleAssignmentHits(text) {
  const found = [];
  for (const m of text.matchAll(/\.style\.([A-Za-z]\w*)\s*=(?!=)\s*([^;\n]+)/g)) {
    const hit = declarationHit(text, m.index, kebab(m[1]), m[2].trim());
    if (hit) found.push(hit);
  }
  for (const m of text.matchAll(/\.style\.setProperty\(\s*(['"`])([^'"`]+)\1\s*,\s*([^;\n]+?)\s*\)/g)) {
    const hit = declarationHit(text, m.index, m[2], m[3].trim());
    if (hit) found.push(hit);
  }
  return found;
}

// Every static and unknown style declaration the source writes, in the order: style attributes, JSX style={}, style: {}, assignments.
function scanSource(text) {
  return [...styleAttributeHits(text), ...jsxStyleHits(text), ...styleObjectHits(text), ...styleAssignmentHits(text)];
}

// ---------- rendered markup (R, B and C) ----------

function elementsOf(node, out = []) {
  for (const child of node.childNodes ?? []) {
    if (child.tagName) out.push(child);
    elementsOf(child, out);
  }
  if (node.content) elementsOf(node.content, out);
  return out;
}

function readAllowlist(path) {
  if (!existsSync(path)) return { allowed: new Set(), problems: [] };
  const entries = JSON.parse(readFileSync(path, 'utf8'));
  const allowed = new Set();
  const problems = [];
  for (const entry of entries) {
    const decl = parseDeclaration(entry.declaration ?? '');
    if (!decl) {
      problems.push(`no declaration in allowlist entry ${JSON.stringify(entry)}`);
      continue;
    }
    if (!entry.reason || !entry.issue) problems.push(`${entry.declaration} has no reason or issue`);
    allowed.add(declKey(decl.prop, decl.value));
  }
  return { allowed, problems };
}

// ---------- the run ----------

// Every stylesheet rule under --styles (the generated ones left out).
function readRules(opts) {
  return cssFiles(opts.styles).flatMap((file) => parseCss(file, opts.styles));
}

// A1: the same rule (ancestors, selector and declarations) written more than once.
function checkDuplicateRules(rules, add) {
  const sameRule = new Map();
  for (const r of rules) {
    if (!r.decls.length) continue;
    const key = [...r.ancestors, r.selector, r.decls.join(';')].join('\n');
    if (!sameRule.has(key)) sameRule.set(key, []);
    sameRule.get(key).push(r);
  }
  for (const group of sameRule.values()) {
    const [first, ...others] = group;
    for (const other of others) add('dup-rule', `${first.selector} | ${first.rel}:${first.line} = ${other.rel}:${other.line}`);
  }
}

// The properties a class's rules set. animation-name and the like count as animation: the shorthand sets them too.
const propertiesOf = (rules) => new Set(rules.flatMap((r) => r.decls.map((d) => d.slice(0, d.indexOf(':')).replace(/^animation-.*/, 'animation'))));

// A2: one class defined in two or more files. A class's motion in the animations file and its look in one other file is
// one definition in two halves, as long as no property is in both. Returns every class named in any selector.
function checkDuplicateClasses(rules, add) {
  const byClass = new Map();
  for (const r of rules) {
    if (!r.cls) continue;
    if (!byClass.has(r.cls)) byClass.set(r.cls, []);
    byClass.get(r.cls).push(r);
  }
  for (const [cls, own] of byClass) {
    const files = [...new Set(own.map((r) => r.rel))].sort();
    if (files.length < 2) continue;
    const look = own.filter((r) => !r.inAnimationsFile);
    const oneLookFile = new Set(look.map((r) => r.rel)).size === 1;
    if (oneLookFile) {
      const motion = propertiesOf(own.filter((r) => r.inAnimationsFile));
      const both = [...propertiesOf(look)].filter((prop) => motion.has(prop));
      if (both.length) add('dup-class', `.${cls} in ${files.join(', ')} (both set ${both.join(', ')})`);
    } else add('dup-class', `.${cls} in ${files.join(', ')}`);
  }
  return new Set(rules.flatMap((r) => selectorClasses(r.selector)));
}

// A2: one @keyframes name written more than once (the last one wins, so the others never run).
function checkDuplicateKeyframes(keyframes, add) {
  const byName = new Map();
  for (const k of keyframes) addToSet(byName, `${k.vendor} ${k.name}`, k.where);
  for (const [name, places] of byName) if (places.size > 1) add('dup-class', `@${name} in ${[...places].sort().join(', ')}`);
}

// Utilities: a class with a rule in utilities.css, variants.css or layout.css, and its declarations from those files.
function indexUtilities(rules) {
  const utilityDecls = new Map();
  for (const r of rules) {
    if (!r.cls || !r.inUtilityFile) continue;
    if (!utilityDecls.has(r.cls)) utilityDecls.set(r.cls, []);
    utilityDecls.get(r.cls).push(...r.decls);
  }
  const bySignature = new Map();
  const byDeclaration = new Map();
  for (const name of [...utilityDecls.keys()].sort()) {
    const decls = utilityDecls.get(name);
    if (!bySignature.has(decls.join(';'))) bySignature.set(decls.join(';'), name);
    for (const decl of decls) if (!byDeclaration.has(decl)) byDeclaration.set(decl, name);
  }
  return { utilityDecls, bySignature, byDeclaration };
}

// Rendered markup: the classes used, each static inline declaration per case, and how often each declaration appears.
function scanMarkup(reference, allowed) {
  const usedClasses = new Set();
  const inlineCount = new Map();
  const inlineStatic = [];
  const inlineComponents = new Map(); // declaration -> the components whose cases carry it
  for (const [component, cases] of Object.entries(reference)) {
    for (const item of cases) {
      const caseKey = `${component} / ${item.case}`;
      const fragment = parseFragment(item.html);
      for (const el of elementsOf(fragment)) {
        for (const attr of el.attrs) {
          if (attr.name === 'class') for (const name of attr.value.split(/\s+/).filter(Boolean)) usedClasses.add(name);
          if (attr.name !== 'style') continue;
          for (const part of splitDeclarations(attr.value)) {
            const decl = parseDeclaration(part);
            if (!decl || isDynamic(decl.prop, decl.value)) continue;
            const key = declKey(decl.prop, decl.value);
            if (allowed.has(key)) continue;
            inlineStatic.push({ caseKey, component, key });
            inlineCount.set(key, (inlineCount.get(key) ?? 0) + 1);
            addToSet(inlineComponents, key, component);
          }
        }
      }
    }
  }
  return { usedClasses, inlineCount, inlineStatic, inlineComponents };
}

// Where a warning's fix goes: the renderer file of a component, and the renderer files of every case that carries a
// declaration, sorted and joined.
function rendererFilesOf(inlineComponents) {
  const renderFiles = rendererFiles();
  const fileOf = (component) => renderFiles.get(component) ?? NO_RENDERER_FILE;
  const filesOf = (key) => [...new Set([...(inlineComponents.get(key) ?? [])].map(fileOf))].sort().join(', ');
  return { fileOf, filesOf };
}

// C1: a class in the markup whose declarations are exactly those of a utility.
function checkClassDuplicatesUtility(usedClasses, rules, utilities, add) {
  for (const cls of [...usedClasses].sort()) {
    if (utilities.utilityDecls.has(cls)) continue;
    const decls = rules.filter((r) => r.cls === cls).flatMap((r) => r.decls);
    if (!decls.length) continue;
    const util = utilities.bySignature.get(decls.join(';'));
    if (util) add('class-duplicates-utility', `.${cls} = .${util}`);
  }
}

// C1: an inline declaration that a utility already has.
function checkInlineDuplicatesUtility(inlineCount, utilities, files, add) {
  for (const [key] of inlineCount) {
    const util = utilities.byDeclaration.get(key);
    if (util) add('inline-duplicates-utility', `${files.filesOf(key)} | ${key} = .${util}`);
  }
}

// C2: a class in the markup that no stylesheet defines and nothing looks up (Font Awesome and script hooks are not styles).
function checkClassUndefined(usedClasses, known, add) {
  for (const cls of [...usedClasses].sort()) {
    if (cls.startsWith('fa-') || cls.startsWith('js-')) continue;
    if (!known.some((classes) => classes.has(cls))) add('class-undefined', `.${cls}`);
  }
}

// B: static inline styles, each occurrence, and the declarations that repeat.
function checkInlineStatic({ inlineStatic, inlineCount }, files, add) {
  for (const { caseKey, component, key } of inlineStatic) add('inline-static', `${files.fileOf(component)} | ${caseKey} | ${key}`);
  for (const [key, count] of inlineCount) if (count >= 2) add('inline-repeated', `${files.filesOf(key)} | ${key}`);
}

// S: the static and unknown inline styles in the component source.
function checkSourceStyles(componentsDir, allowed, add) {
  const sourceFiles = existsSync(componentsDir) ? walk(componentsDir, (path) => path.endsWith('.js')) : [];
  for (const file of sourceFiles) {
    for (const hit of scanSource(readFileSync(file, 'utf8'))) {
      const where = `${rel(file)}:${hit.line}`;
      if (hit.kind === 'unknown') add('src-unknown', `${where} | ${hit.expr}`);
      else if (!allowed.has(declKey(hit.prop, hit.value))) add('src-static', `${where} | ${hit.prop}:${hit.value}`);
    }
  }
}

function analyze(opts) {
  const findings = [];
  const add = (check, key) => findings.push({ check, key, level: LEVEL[check], scan: SCAN[check] });

  // CSS (A, C1 for classes, C2 input).
  const rules = readRules(opts);
  checkDuplicateRules(rules, add);
  const anyDefined = checkDuplicateClasses(rules, add);
  checkDuplicateKeyframes(readKeyframes(opts), add);
  const utilities = indexUtilities(rules);

  // Rendered markup: the cases in the reference file, and the allowlist (its problems are findings).
  const reference = JSON.parse(readFileSync(opts.reference, 'utf8'));
  const { allowed, problems } = readAllowlist(opts.allowlist);
  for (const problem of problems) add('allowlist', problem);
  const markup = scanMarkup(reference, allowed);
  const files = rendererFilesOf(markup.inlineComponents);

  checkClassDuplicatesUtility(markup.usedClasses, rules, utilities, add);
  checkInlineDuplicatesUtility(markup.inlineCount, utilities, files, add);
  checkClassUndefined(markup.usedClasses, [anyDefined, importedClasses(opts), hookClasses(opts.hooks)], add);
  checkInlineStatic(markup, files, add);
  checkSourceStyles(opts.components, allowed, add);
  return findings;
}

function summarize(findings) {
  const count = (check) => findings.filter((f) => f.check === check).length;
  const fails = findings.filter((f) => f.level === 'FAIL').length;
  const warns = findings.filter((f) => f.level === 'WARN').length;
  const unknown = count('src-unknown');
  const sourceWarns = findings.filter((f) => f.scan === 'source' && f.level === 'WARN' && f.check === 'src-static').length;
  const perCheck = CHECKS.map((c) => `${c.check} ${count(c.check)}`).join(', ');
  return { fails, warns, unknown, sourceWarns, perCheck };
}

function printFindings(findings) {
  const ordered = [...findings].sort((a, b) => (a.level === b.level ? 0 : a.level === 'FAIL' ? -1 : 1));
  for (const f of ordered) console.log(`${f.level} ${f.check} ${f.key}`);
  const s = summarize(findings);
  console.log(`css-duplicates: ${s.fails} failing, ${s.warns} warnings, ${s.unknown} unknown (source), per check: ${s.perCheck}`);
  const rendered = findings.filter((f) => f.scan === 'rendered');
  const source = findings.filter((f) => f.scan === 'source');
  console.log(`  source (S): ${source.filter((f) => f.level === 'FAIL').length} failing, ${source.filter((f) => f.level === 'WARN' && f.check === 'src-static').length} static, ${s.unknown} unknown`);
  console.log(`  rendered (R): ${rendered.filter((f) => f.level === 'FAIL').length} failing, ${rendered.filter((f) => f.level === 'WARN').length} warnings`);
}

function writeFindingsFile(path, findings) {
  const lines = ['# CSS duplicates: findings (task 009)', '', 'Written by: npm run css-duplicates -- --findings docs/tasks/marccent-theme/009-findings.txt', ''];
  for (const scan of ['source', 'rendered']) {
    lines.push(scan === 'source' ? '## Source scan (S): components/' : '## Rendered scan (R): styles/ and markup/reference.json', '');
    for (const c of CHECKS.filter((x) => x.scan === scan)) {
      const items = findings.filter((f) => f.check === c.check);
      lines.push(`### ${c.check} (${c.level}): ${items.length}`);
      for (const f of items) lines.push(`${f.level} ${f.check} ${f.key}`);
      if (!items.length) lines.push('none');
      lines.push('');
    }
  }
  writeFileSync(path, `${lines.join('\n')}\n`);
}

function selftest() {
  const base = join(ROOT, 'tests/css-duplicates');
  const fixture = (name) => ({
    styles: join(base, name, 'styles'),
    components: join(base, name, 'components'),
    reference: join(base, name, 'reference.json'),
    allowlist: join(base, name, 'no-allowlist.json'), // missing on purpose: an empty allowlist
    hooks: [join(base, name, 'hooks')],
    findings: null,
    selftest: false,
  });
  const problems = [];

  const clean = analyze(fixture('clean'));
  if (clean.some((f) => f.level === 'FAIL')) problems.push(`clean: expected zero FAIL lines, got ${clean.filter((f) => f.level === 'FAIL').map((f) => f.check).join(', ')}`);

  const dirty = analyze(fixture('dirty'));
  const expected = ['dup-rule', 'dup-class', 'class-duplicates-utility', 'class-undefined', 'src-static', 'src-unknown', 'inline-static', 'inline-repeated'];
  for (const check of expected) {
    if (!dirty.some((f) => f.check === check)) problems.push(`dirty: no ${check} finding`);
    else if (dirty.find((f) => f.check === check).level !== LEVEL[check]) problems.push(`dirty: ${check} is not ${LEVEL[check]}`);
  }
  if (!dirty.some((f) => f.level === 'FAIL')) problems.push('dirty: expected a failing finding (exit 1)');

  if (problems.length) {
    for (const p of problems) console.log(`selftest FAIL: ${p}`);
    process.exit(1);
  }
  console.log('selftest ok');
  process.exit(0);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.selftest) return selftest();
  const findings = analyze(opts);
  printFindings(findings);
  if (opts.findings) writeFindingsFile(opts.findings, findings);
  process.exit(findings.some((f) => f.level === 'FAIL') ? 1 : 0);
}

main();
