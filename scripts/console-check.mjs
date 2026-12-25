/*
 * npm test: no console output in lib/ and core/ (PRODUCT-LINE.md section 4, rule 18).
 *
 * Fails on any `console.` in a .js or .mjs file under lib/ or core/, except the lines listed in ALLOWED below. Each
 * allowed line is matched by its file and its text (trimmed), so a changed or moved line fails until it is listed
 * again or removed.
 *
 * ALLOWED is for task 224, part 2 only (docs/tasks/marccent-theme/224-no-console-in-lib-and-core.md): the three
 * core/ calls stay until Marcos names how core/ reports a failure. Remove each entry when its call is replaced; the
 * list may only shrink.
 *
 *   node scripts/console-check.mjs
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FOLDERS = ['lib', 'core'];
const EXTENSIONS = ['.js', '.mjs'];

const ALLOWED = [
  // Task 224, part 2: waiting on Marcos's answer on how core/ reports a failure.
  { file: 'core/calendar.js', text: "console.warn('calendar: data-events is not valid JSON, so no events are shown.');" },
  { file: 'core/enhance.js', text: 'console.error(`marccent: ${kind} failed to start`, err);' },
  { file: 'core/enhance.js', text: 'console.error(`marccent: ${kind} failed to load`, err);' },
];

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return EXTENSIONS.some((ext) => name.endsWith(ext)) ? [path] : [];
  });

const found = [];
for (const folder of FOLDERS) {
  for (const path of files(join(ROOT, folder))) {
    const file = relative(ROOT, path).split('\\').join('/');
    readFileSync(path, 'utf8').split('\n').forEach((line, index) => {
      if (/\bconsole\./.test(line)) found.push({ file, line: index + 1, text: line.trim() });
    });
  }
}

const unlisted = found.filter((hit) => !ALLOWED.some((a) => a.file === hit.file && a.text === hit.text));
const stale = ALLOWED.filter((a) => !found.some((hit) => hit.file === a.file && hit.text === a.text));

for (const hit of unlisted) console.log(`FAIL ${hit.file}:${hit.line}: console output is not allowed in lib/ or core/ (rule 18)\n     ${hit.text}`);
for (const a of stale) console.log(`FAIL ${a.file}: an allowed console line is gone, so remove it from ALLOWED in scripts/console-check.mjs\n     ${a.text}`);

if (unlisted.length || stale.length) process.exit(1);
console.log(`ok   console: ${found.length} console call${found.length === 1 ? '' : 's'} in lib/ and core/, all in the task 224 allowlist`);
