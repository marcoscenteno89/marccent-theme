/*
 * npm run css-duplicates: styling waste in the theme's CSS, its component source and its rendered markup (task 009,
 * TESTING.md 3c). Not part of npm test yet: task 011 wires it in, once it reports zero failing findings.
 *
 *   node scripts/css-duplicates.mjs [--styles <dir>] [--components <dir>] [--reference <file>] [--allowlist <file>]
 *                                   [--findings <file>]
 *   node scripts/css-duplicates.mjs --selftest        (runs tests/css-duplicates/clean and dirty)
 *
 * FAIL (exit 1): dup-rule (A1, the same selector and declarations twice), dup-class (A2, one class in two stylesheet
 * files), class-duplicates-utility (C1, a component class with a utility's declarations), class-undefined (C2, a class
 * in the markup that no stylesheet defines).
 * WARN (never fail): src-static and src-unknown (the component source, S); inline-static, inline-repeated and
 * inline-duplicates-utility (the rendered markup, B and C1 inline). src-unknown is a value read at runtime.
 *
 * Dynamic declarations are never reported: a custom property (--name: value), or a value that uses var(--...). Every
 * other declaration is static. markup/inline-allowlist.json lists static ones that are truly dynamic, each with a
 * reason and an issue: [{ "declaration": "property:value", "reason": "...", "issue": "#N" }].
 *
 * Generated files are not scanned: styles/bundle.css, styles/designs.css, styles/designs/ and styles/themes/.
 * The source scan reads the JSX style={{ ... }} objects too, as well as style="..." strings, style: { ... } objects
 * and .style.x / .style.setProperty() assignments.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { parseFragment } from 'parse5';

const SELF = fileURLToPath(import.meta.url);
const ROOT = join(dirname(SELF), '..');
const args = process.argv.slice(2);
const option = (name, fallback) => (args.includes(name) ? resolve(args[args.indexOf(name) + 1]) : fallback);

const UTILITY_FILES = new Set(['utilities.css', 'variants.css', 'layout.css']);
const ONE_CLASS = /^\.([\w-]+)$/;

// Every check, in output order: its name, whether it fails the build, and which scan it belongs to.
const CHECKS = [
  ['dup-rule', 'FAIL', 'rendered'],
  ['dup-class', 'FAIL', 'rendered'],
  ['class-duplicates-utility', 'FAIL', 'rendered'],
  ['class-undefined', 'FAIL', 'rendered'],
  ['src-static', 'WARN', 'source'],
  ['src-unknown', 'WARN', 'source'],
  ['inline-static', 'WARN', 'rendered'],
  ['inline-repeated', 'WARN', 'rendered'],
  ['inline-duplicates-utility', 'WARN', 'rendered'],
];
const found = new Map(CHECKS.map(([check]) => [check, []]));
const add = (check, key) => found.get(check).push(key);

// ---------- helpers ----------

function walk(dir, keep) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(path, keep));
    else if (keep(path)) out.push(path);
  }
  return out;
}

const rel = (file) => relative(ROOT, file).split(sep).join('/');

function loadAllowlist(file) {
  if (!existsSync(file)) return new Set();
  const entries = JSON.parse(readFileSync(file, 'utf8'));
  return new Set(entries.map((e) => declKeyOf(e.declaration)));
}

// "property:value" with the property lowercased (custom properties keep their case) and spaces collapsed.
function declKeyOf(text) {
  const colon = text.indexOf(':');
  const prop = text.slice(0, colon).trim();
  const value = text.slice(colon + 1).replace(/\s+/g, ' ').trim();
  return `${prop.startsWith('--') ? prop : prop.toLowerCase()}:${value}`;
}

const isDynamic = (prop, value) => prop.startsWith('--') || value.includes('var(--');
const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const unquote = (text) => text.trim().replace(/^(['"`])([\s\S]*)\1$/, '$2');
const escapeRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// A JS or CSS expression that is a plain literal: its text, or null when a variable or a call supplies it.
function literal(expression) {
  const text = expression.trim();
  const quoted = text.match(/^(['"`])([\s\S]*)\1$/);
  if (quoted) return quoted[2].includes(quoted[1]) || quoted[2].includes('${') ? null : quoted[2];
  return /^-?[\d.]+$/.test(text) ? text : null;
}

// Splits on a separator at the top level: not inside brackets or quotes. Each part keeps its start offset.
function splitTopLevel(text, separator) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') quote = c;
    else if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth--;
    else if (c === separator && depth === 0) {
      parts.push({ text: text.slice(start, i), start });
      start = i + 1;
    }
  }
  parts.push({ text: text.slice(start), start });
  return parts;
}

// The index of the bracket that closes the one at `open`, or -1.
function matchClose(text, open) {
  const pair = { '(': ')', '{': '}', '[': ']' }[text[open]];
  let depth = 0;
  let quote = null;
  for (let i = open; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') quote = c;
    else if (c === text[open]) depth++;
    else if (c === pair && --depth === 0) return i;
  }
  return -1;
}

// Block comments and full-line // comments become blanks, so the source scan doesn't read a @example or a note.
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
    .replace(/^\s*\/\/.*$/gm, (c) => ' '.repeat(c.length));
}

// ---------- the source scan (S): components/**/*.js ----------

function scanSource(file, allow) {
  const name = rel(file);
  const text = stripComments(readFileSync(file, 'utf8'));
  const lineAt = (index) => text.slice(0, index).split('\n').length;
  const where = (index) => `${name}:${lineAt(index)}`;

  const staticDecl = (index, prop, value) => {
    const p = prop.trim();
    const v = value.replace(/\s+/g, ' ').trim();
    if (!p || !v || isDynamic(p, v) || allow.has(declKeyOf(`${p}:${v}`))) return;
    add('src-static', `${where(index)} | ${p}:${v}`);
  };
  const unknownDecl = (index, expression) => add('src-unknown', `${where(index)} | ${expression.trim()}`);
  // A JS value: a plain literal is static, anything else is read at runtime (unknown). '' clears a property.
  const jsDecl = (index, prop, expression) => {
    const p = prop.trim();
    const value = expression.trim();
    if (!p || isDynamic(p, value)) return;
    const lit = literal(value);
    if (lit === null) unknownDecl(index, value);
    else if (lit !== '') staticDecl(index, p, lit);
  };

  // style="..." (or '...') inside a template string or a string literal.
  for (const m of text.matchAll(/style=\\?(["'])(.+?)\\?\1/g)) {
    for (const d of splitTopLevel(m[2], ';')) {
      const colon = d.text.indexOf(':');
      if (colon < 0) continue;
      const prop = d.text.slice(0, colon).trim();
      const value = d.text.slice(colon + 1).trim();
      if (!prop || isDynamic(prop, value)) continue;
      if (value.includes('${')) unknownDecl(m.index, value);
      else staticDecl(m.index, prop, value);
    }
  }

  // style={{ ... }} (JSX) and style: { ... } (an object literal): one entry per property.
  for (const m of text.matchAll(/\bstyle=\{\{|\bstyle:\s*\{/g)) {
    const open = m.index + m[0].length - 1;
    const close = matchClose(text, open);
    if (close < 0) continue;
    for (const entry of splitTopLevel(text.slice(open + 1, close), ',')) {
      const body = entry.text.trim();
      if (!body) continue;
      const at = open + 1 + entry.start;
      const colon = entry.text.indexOf(':');
      if (colon < 0) {
        if (/^[\w$]+$/.test(body)) unknownDecl(at, body);
        continue;
      }
      const key = unquote(entry.text.slice(0, colon));
      jsDecl(at, key.startsWith('--') ? key : kebab(key), entry.text.slice(colon + 1));
    }
  }

  // el.style.width = value
  for (const m of text.matchAll(/\.style\.([A-Za-z]\w*)\s*=(?!=)/g)) {
    const value = text.slice(m.index + m[0].length).split('\n')[0].replace(/;\s*$/, '').trim();
    if (value) jsDecl(m.index, kebab(m[1]), value);
  }

  // el.style.setProperty(name, value)
  for (const m of text.matchAll(/\.style\.setProperty\(/g)) {
    const open = m.index + m[0].length - 1;
    const close = matchClose(text, open);
    if (close < 0) continue;
    const [name, value] = splitTopLevel(text.slice(open + 1, close), ',');
    const lit = name ? literal(name.text) : null;
    if (lit === null) {
      unknownDecl(m.index, name?.text ?? '');
      continue;
    }
    if (value) jsDecl(m.index, lit, value.text);
  }
}

// ---------- the CSS checks (A1, A2, and the class half of C1 and C2) ----------

function readStyles(stylesDir) {
  const generated = (path) => {
    const r = relative(stylesDir, path).split(sep).join('/');
    return r === 'bundle.css' || r === 'designs.css' || r.startsWith('designs/') || r.startsWith('themes/');
  };
  const files = walk(stylesDir, (p) => p.endsWith('.css') && !generated(p));
  const rules = [];
  for (const file of files) {
    const styleRel = relative(stylesDir, file).split(sep).join('/');
    const root = postcss.parse(readFileSync(file, 'utf8'), { from: file });
    root.walkRules((rule) => {
      const decls = [];
      for (const n of rule.nodes ?? []) {
        if (n.type !== 'decl') continue;
        const prop = n.prop.trim();
        decls.push({
          prop: prop.startsWith('--') ? prop : prop.toLowerCase(),
          value: `${n.value.replace(/\s+/g, ' ').trim()}${n.important ? ' !important' : ''}`,
        });
      }
      const chain = [];
      for (let p = rule.parent; p && p.type !== 'root'; p = p.parent) {
        if (p.type === 'atrule') chain.unshift(`@${p.name} ${p.params}`.replace(/\s+/g, ' ').trim());
      }
      rules.push({
        file: rel(file),
        line: rule.source?.start?.line ?? 0,
        selector: rule.selector.replace(/\s+/g, ' ').trim(),
        chain: chain.join(' > '),
        decls,
        utility: UTILITY_FILES.has(styleRel),
      });
    });
  }
  return rules;
}

const declText = (decls) => decls.map((d) => `${d.prop}:${d.value};`).join('');
const pushTo = (map, key, items) => map.set(key, [...(map.get(key) ?? []), ...items]);

function scanCss(rules) {
  // A1: the same at-rule chain, selector and declarations, twice.
  const byKey = new Map();
  for (const r of rules) {
    if (!r.decls.length) continue;
    pushTo(byKey, `${r.chain}|${r.selector}|${declText(r.decls)}`, [r]);
  }
  for (const members of byKey.values()) {
    if (members.length > 1) {
      add('dup-rule', `${members[0].selector} | ${members.map((m) => `${m.file}:${m.line}`).join(' = ')}`);
    }
  }

  // A2: one class defined by rules in two different files.
  const classFiles = new Map();
  for (const r of rules) {
    const m = r.selector.match(ONE_CLASS);
    if (m) pushTo(classFiles, m[1], [r.file]);
  }
  for (const [cls, files] of classFiles) {
    const unique = [...new Set(files)].sort();
    if (unique.length > 1) add('dup-class', `.${cls} in ${unique.join(', ')}`);
  }

  // The utility and variant classes, and every class's declarations (all its rules, in order).
  const utilityDecls = new Map();
  const classDecls = new Map();
  for (const r of rules) {
    const m = r.selector.match(ONE_CLASS);
    if (!m) continue;
    pushTo(classDecls, m[1], r.decls);
    if (r.utility) pushTo(utilityDecls, m[1], r.decls);
  }
  const utilityByText = new Map(); // a utility's whole declarations -> its class
  const utilityByDeclaration = new Map(); // one "property:value" -> a utility class with it
  for (const cls of [...utilityDecls.keys()].sort()) {
    const decls = utilityDecls.get(cls);
    const text = declText(decls);
    if (text && !utilityByText.has(text)) utilityByText.set(text, cls);
    for (const d of decls) {
      const key = `${d.prop}:${d.value}`;
      if (!utilityByDeclaration.has(key)) utilityByDeclaration.set(key, cls);
    }
  }
  return { utilityDecls, classDecls, utilityByText, utilityByDeclaration, selectors: rules.map((r) => r.selector.replace(/\\/g, '')) };
}

// C1 (class) and C2 need the classes the markup uses, so they run after the rendered scan has collected them.
function checkClasses(css, usedClasses) {
  for (const cls of [...usedClasses].sort()) {
    if (!css.utilityDecls.has(cls)) {
      const decls = css.classDecls.get(cls);
      const util = decls && css.utilityByText.get(declText(decls));
      if (util) add('class-duplicates-utility', `.${cls} = .${util}`);
    }
    if (cls.startsWith('fa-') || cls.startsWith('js-')) continue;
    const defined = new RegExp(`\\.${escapeRe(cls)}(?![\\w-])`);
    if (!css.selectors.some((s) => defined.test(s))) add('class-undefined', `.${cls}`);
  }
}

// ---------- the rendered scan (R, B and C1 inline): markup/reference.json ----------

function elementsOf(node, out = []) {
  for (const child of node.childNodes ?? []) {
    if (child.tagName) out.push(child);
    elementsOf(child, out);
  }
  if (node.content) elementsOf(node.content, out);
  return out;
}

const attr = (el, name) => el.attrs?.find((a) => a.name === name)?.value;

function scanRendered(referencePath, allow, usedClasses) {
  const cases = JSON.parse(readFileSync(referencePath, 'utf8'));
  const elementsWith = new Map(); // a static "property:value" -> how many elements in the file have it
  for (const [component, list] of Object.entries(cases)) {
    for (const entry of list) {
      const label = `${component} / ${entry.case}`;
      for (const el of elementsOf(parseFragment(entry.html))) {
        for (const c of (attr(el, 'class') ?? '').split(/\s+/).filter(Boolean)) usedClasses.add(c);
        const style = attr(el, 'style');
        if (!style) continue;
        const keys = new Set();
        for (const d of splitTopLevel(style, ';')) {
          const colon = d.text.indexOf(':');
          if (colon < 0) continue;
          const prop = d.text.slice(0, colon).trim().toLowerCase();
          const value = d.text.slice(colon + 1).replace(/\s+/g, ' ').trim();
          if (!prop || isDynamic(prop, value)) continue;
          const key = `${prop}:${value}`;
          if (allow.has(key)) continue;
          add('inline-static', `${label} | ${key}`);
          keys.add(key);
        }
        for (const key of keys) elementsWith.set(key, (elementsWith.get(key) ?? 0) + 1);
      }
    }
  }
  return elementsWith;
}

// ---------- output ----------

function printAndCount() {
  const lines = [];
  for (const severity of ['FAIL', 'WARN']) {
    for (const [check, sev] of CHECKS) {
      if (sev !== severity) continue;
      for (const key of found.get(check)) lines.push(`${severity} ${check} ${key}`);
    }
  }
  for (const line of lines) console.log(line);

  const failing = CHECKS.filter(([, sev]) => sev === 'FAIL').reduce((n, [c]) => n + found.get(c).length, 0);
  const warnings = CHECKS.filter(([c, sev]) => sev === 'WARN' && c !== 'src-unknown').reduce((n, [c]) => n + found.get(c).length, 0);
  const unknown = found.get('src-unknown').length;
  const perCheck = CHECKS.map(([c]) => `${c} ${found.get(c).length}`).join(', ');
  const perScan = (scan) => CHECKS.filter(([, , s]) => s === scan).map(([c]) => `${c} ${found.get(c).length}`).join(', ');
  console.log(`css-duplicates: ${failing} failing, ${warnings} warnings, ${unknown} unknown (source), per check: ${perCheck}`);
  console.log(`  source scan: ${perScan('source')}`);
  console.log(`  rendered scan: ${perScan('rendered')}`);
  return failing;
}

function writeFindings(file) {
  const sections = CHECKS.map(([check, severity, scan]) => {
    const lines = found.get(check).map((key) => `${severity} ${check} ${key}`);
    const heading = scan === 'source' ? 'Source scan (S)' : 'Rendered scan (R)';
    return `## ${heading}: ${check} (${severity}), ${lines.length}\n${lines.join('\n') || '(none)'}\n`;
  });
  writeFileSync(file, `Task 009 findings: npm run css-duplicates, one section per check. Generated; do not edit.\n\n${sections.join('\n')}`);
}

// ---------- the self-test: two fixtures, one clean and one dirty ----------

function selfTest() {
  const fixtures = join(ROOT, 'tests/css-duplicates');
  const scan = (name) => spawnSync(process.execPath, [SELF,
    '--styles', join(fixtures, name, 'styles'),
    '--components', join(fixtures, name, 'components'),
    '--reference', join(fixtures, name, 'reference.json'),
    '--allowlist', join(fixtures, name, 'allowlist.json'),
  ], { encoding: 'utf8' });
  const problems = [];
  const clean = scan('clean');
  if (clean.status !== 0) problems.push(`clean: exit ${clean.status}, expected 0`);
  if (/^FAIL /m.test(clean.stdout)) problems.push('clean: a FAIL line was printed');
  const dirty = scan('dirty');
  if (dirty.status !== 1) problems.push(`dirty: exit ${dirty.status}, expected 1`);
  for (const expected of [
    'FAIL dup-rule', 'FAIL dup-class', 'FAIL class-duplicates-utility', 'FAIL class-undefined',
    'WARN src-static', 'WARN src-unknown', 'WARN inline-static', 'WARN inline-repeated',
  ]) {
    if (!dirty.stdout.includes(expected)) problems.push(`dirty: no "${expected}" line`);
  }
  if (problems.length) {
    console.log(`selftest FAIL: ${problems[0]}`);
    return 1;
  }
  console.log('selftest ok');
  return 0;
}

// ---------- main ----------

function main() {
  if (args.includes('--selftest')) return selfTest();

  const stylesDir = option('--styles', join(ROOT, 'styles'));
  const componentsDir = option('--components', join(ROOT, 'components'));
  const referencePath = option('--reference', join(ROOT, 'markup/reference.json'));
  const allow = loadAllowlist(option('--allowlist', join(ROOT, 'markup/inline-allowlist.json')));
  const findingsPath = option('--findings', undefined);

  for (const file of walk(componentsDir, (p) => p.endsWith('.js'))) scanSource(file, allow);

  const rules = readStyles(stylesDir);
  const css = scanCss(rules);
  const usedClasses = new Set();
  const elementsWith = scanRendered(referencePath, allow, usedClasses);
  for (const [key, count] of elementsWith) {
    if (count >= 2) add('inline-repeated', key);
  }
  for (const key of elementsWith.keys()) {
    const util = css.utilityByDeclaration.get(key);
    if (util) add('inline-duplicates-utility', `${key} = .${util}`);
  }
  checkClasses(css, usedClasses);

  const failing = printAndCount();
  if (findingsPath) writeFindings(findingsPath);
  return failing > 0 ? 1 : 0;
}

process.exitCode = main();
