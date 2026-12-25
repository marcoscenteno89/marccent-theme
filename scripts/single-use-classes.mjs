#!/usr/bin/env node
/*
 * npm run single-use-classes: warns about CSS classes used in only one place (PRODUCT-LINE.md section 4, rule 19;
 * docs/tasks/marccent-theme/225-no-single-use-css-classes.md).
 *
 * A class counts when a stylesheet in styles/ defines it (a rule selector). Its uses are the elements that carry it in
 * markup/reference.json (every case's HTML) plus the string arguments of classList.add/remove/toggle/contains in
 * core/ and lib/. A class with exactly one use fails, unless it is exempt:
 *   - a component's root: the first class of an element that has data-component, or a class named like a component
 *     (its kebab-case settings key in markup/settings.json, or its file name in styles/components/ or components/<name>/);
 *   - a state class: is-*, has-*, open, active;
 *   - a generic class: one a stylesheet outside styles/components/ defines (utilities, layout, tokens, hovers, base);
 *     such a class is the generic class the rule asks for, so one use of it is fine;
 *   - a class listed in scripts/single-use-classes.exceptions.json, with its reason. That list only shrinks: each
 *     existing single-use component class is listed until it is replaced by a generic class.
 *
 * Warn only: the check prints a WARN line per class and always exits 0, so npm test never fails on it (Marcos, 2026-12-24).
 * Classes with no use at all are not reported here (another check finds those).
 *
 *   node scripts/single-use-classes.mjs
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { parseFragment } from 'parse5';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STATE_CLASS = /^(is|has)-|^(open|active)$/;
const CLASSLIST_CALL = /classList\.(?:add|remove|toggle|contains)\(([^)]*)\)/g;
const STRING_ARG = /'([^'\n]*)'|"([^"\n]*)"/g;

function walk(dir, test, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, test, out);
    else if (test(path)) out.push(path);
  }
  return out;
}

const rel = (path) => relative(ROOT, path);
const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

// 1. Classes the stylesheets define (rule selectors), and whether one of them is outside styles/components/ (generic).
function definedClasses() {
  const defined = new Map();
  for (const file of [ 'styles', 'components' ].flatMap((d) => walk(join(ROOT, d), (p) => p.endsWith('.css')))) {
    const generic = !/^(styles\/)?components\//.test(rel(file));
    postcss.parse(readFileSync(file, 'utf8')).walkRules((rule) => {
      for (const match of rule.selector.matchAll(/\.(-?[A-Za-z_][\w-]*)/g)) {
        defined.set(match[1], (defined.get(match[1]) ?? false) || generic);
      }
    });
  }
  return defined;
}

// 2. Uses in the rendered markup: one entry per element that carries the class.
function markupUses(uses) {
  const reference = JSON.parse(readFileSync(join(ROOT, 'markup/reference.json'), 'utf8'));
  for (const [component, cases] of Object.entries(reference)) {
    for (const item of cases) {
      const fragment = parseFragment(item.html);
      const visit = (node) => {
        if (node.attrs) {
          const attrs = Object.fromEntries(node.attrs.map((a) => [a.name, a.value]));
          const classes = (attrs.class || '').split(/\s+/).filter(Boolean);
          const root = 'data-component' in attrs ? classes[0] : undefined;
          for (const cls of new Set(classes)) {
            const isRoot = cls === root || cls === kebab(component);
            add(uses, cls, { where: `markup/reference.json: ${component} "${item.case}"`, isRoot });
          }
        }
        for (const child of node.childNodes || []) visit(child);
        if (node.content) visit(node.content);
      };
      visit(fragment);
    }
  }
}

// 3. Uses in the code: the string arguments of classList calls.
function codeUses(uses) {
  for (const file of [ 'core', 'lib', 'components' ].flatMap((d) => walk(join(ROOT, d), (p) => /\.m?js$/.test(p)))) {
    const source = readFileSync(file, 'utf8');
    for (const call of source.matchAll(CLASSLIST_CALL)) {
      const line = source.slice(0, call.index).split('\n').length;
      for (const str of call[1].matchAll(STRING_ARG)) {
        for (const cls of (str[1] ?? str[2]).split(/\s+/).filter(Boolean)) {
          add(uses, cls, { where: `${rel(file)}:${line}`, isRoot: false });
        }
      }
    }
  }
}

function add(uses, cls, use) {
  if (!uses.has(cls)) uses.set(cls, []);
  uses.get(cls).push(use);
}

// 4. Names that are component roots by name.
function componentNames() {
  const names = new Set();
  const settings = JSON.parse(readFileSync(join(ROOT, 'markup/settings.json'), 'utf8'));
  for (const key of Object.keys(settings)) names.add(kebab(key));
  for (const file of [ 'styles/components', 'components' ].flatMap((d) => walk(join(ROOT, d), (p) => p.endsWith('.css')))) {
    names.add(file.split('/').pop().replace(/\.css$/, ''));
  }
  return names;
}

function exceptions() {
  const file = join(ROOT, 'scripts/single-use-classes.exceptions.json');
  if (!existsSync(file)) return new Map();
  const data = JSON.parse(readFileSync(file, 'utf8'));
  for (const [cls, reason] of Object.entries(data.exempt || {})) {
    if (typeof reason !== 'string' || !reason.trim()) throw new Error(`exception "${cls}" has no reason`);
  }
  return new Map(Object.entries(data.exempt || {}));
}

function main() {
  const defined = definedClasses();
  const uses = new Map();
  markupUses(uses);
  codeUses(uses);
  const names = componentNames();
  const manual = exceptions();

  let warned = 0;
  let exempt = 0;
  const lines = [];
  for (const cls of [...defined.keys()].sort()) {
    const places = uses.get(cls) || [];
    if (places.length !== 1) continue;
    const [place] = places;
    if (place.isRoot || defined.get(cls) || names.has(cls) || STATE_CLASS.test(cls) || manual.has(cls)) {
      exempt++;
      continue;
    }
    warned++;
    lines.push(`WARN single-use-class "${cls}" is used only in ${place.where}. Use a generic class, or add it to scripts/single-use-classes.exceptions.json with a reason.`);
  }
  for (const line of lines) console.log(line);
  console.log(`single-use-classes: ${warned} warning(s), ${exempt} exempt, ${defined.size} classes defined in styles/ (warn only, exit 0).`);
}

main();
