// The package holds every file its code imports: a relative import in core/, lib/ or components/ that leads to a folder
// package.json "files" leaves out breaks every site that installs the theme, and nothing in the repo itself shows it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const { files } = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const RELATIVE_IMPORT = /(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])(\.[^'"\n]+)\1/g;

test('every relative import leads to a folder the package includes', () => {
  const outside = [];
  for (const folder of [ 'core', 'lib', 'components' ]) {
    for (const file of readdirSync(join(ROOT, folder), { recursive: true }).filter((f) => /\.m?js$/.test(f))) {
      const path = join(ROOT, folder, file);
      for (const [ , , target ] of readFileSync(path, 'utf8').matchAll(RELATIVE_IMPORT)) {
        const [ top ] = relative(ROOT, join(dirname(path), target)).split(sep);
        if (!files.includes(top)) outside.push(`${folder}/${file} imports ${target}`);
      }
    }
  }
  assert.deepEqual(outside, []);
});
