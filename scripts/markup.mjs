/*
 * npm run markup: markup/reference.json, each case of markup/cases.json with the HTML its component renders (README
 * there). npm test (--check): fails when reference.json isn't what the components render now.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REFERENCE = join(ROOT, 'markup/reference.json');

import { renderers as group0 } from './markup-renderers/layout.mjs';
import { renderers as group1 } from './markup-renderers/overlays.mjs';
import { renderers as group2 } from './markup-renderers/motion.mjs';
import { renderers as group3 } from './markup-renderers/visuals.mjs';
import { renderers as group4 } from './markup-renderers/data.mjs';
import { renderers as group5 } from './markup-renderers/forms.mjs';

// React's ids (useId), as id-1, id-2… in the order they appear: a host picks its own.
const IDS = /«[A-Za-z0-9]+»|_R_[A-Za-z0-9]*_|:R[A-Za-z0-9]*:/g;
const ids = (markup) => {
  const seen = new Map();
  return markup.replace(IDS, (id) => seen.get(id) ?? seen.set(id, `id-${seen.size + 1}`).get(id));
};
// React 19 hoists a preload link for each eager image ahead of the markup: React's, not the component's.
const PRELOADS = /<link rel="preload" as="image"[^>]*>/g;

// Each component's fields (cases.json) as its props.
const RENDER = { ...group0, ...group1, ...group2, ...group3, ...group4, ...group5 };

// The components pass popoverTarget (React's name for the prop; React would warn on popovertarget). Server rendering writes
// that name as it is, so it's put back as the HTML attribute, popovertarget, which is what a page carries.
const POPOVER_TARGET = / popoverTarget=/g;

const render = (name, fields) => {
  const markup = RENDER[name](fields).replace(PRELOADS, '').replace(POPOVER_TARGET, ' popovertarget=');
  return ids(markup);
};

const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const reference = Object.fromEntries(Object.entries(cases).map(([ name, list ]) => [
  name,
  list.map((c) => ({ ...c, html: render(name, c.fields) })),
]));
const json = `${JSON.stringify(reference, null, 2)}\n`;

if (process.argv.includes('--check')) {
  if (readFileSync(REFERENCE, 'utf8') !== json) {
    console.error('markup/reference.json is out of date with the components: run npm run markup and commit it.');
    process.exit(1);
  }
  console.log('markup/reference.json matches the components.');
} else {
  writeFileSync(REFERENCE, json);
  console.log('Wrote markup/reference.json.');
}
