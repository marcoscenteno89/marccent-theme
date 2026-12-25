/*
 * npm run heading-order (in npm test): no heading level is skipped inside a case of markup/cases.json (SITE-BUILD.md
 * section 2, TESTING.md section 3e). Each case is read from markup/reference.json, the rendered HTML of cases.json
 * (npm test checks that it is current). A case's headings are read from its first heading on: a heading may go up
 * any number of levels (h4 to h2) but may go down by at most one (h2 to h3, never h2 to h4).
 * The one-h1-per-page rule is not checked here: no case is a whole page (TESTING.md section 3e).
 *
 * --selftest: runs the rule on a case that skips a level and on one that starts at h2, and fails if either is misread.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REFERENCE = join(ROOT, 'markup/reference.json');

// The heading levels of an HTML fragment, in order.
export const headingLevels = (html) => [...html.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));

// The first place a heading level is skipped, or null. Starts at the first heading (a fragment that begins at h2 passes).
export const skippedLevel = (levels) => {
  for (let index = 1; index < levels.length; index += 1) {
    if (levels[index] > levels[index - 1] + 1) {
      return { from: levels[index - 1], to: levels[index], position: index + 1 };
    }
  }
  return null;
};

const selftest = () => {
  const failures = [];
  const expect = (name, levels, want) => {
    const got = skippedLevel(levels);
    const ok = want === null ? got === null : got !== null && got.from === want.from && got.to === want.to;
    if (!ok) failures.push(`${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
  };
  expect('h1 then h4 is a skip', [1, 4], { from: 1, to: 4 });
  expect('h2 start passes', [2, 3, 3, 2, 3], null);
  expect('going up several levels passes', [1, 2, 3, 4, 2], null);
  expect('one level down at a time passes', [1, 2, 3, 4], null);
  expect('skip in the middle is found', [2, 3, 5], { from: 3, to: 5 });
  expect('no headings passes', [], null);
  if (failures.length) {
    console.error(`heading-order selftest failed:\n${failures.join('\n')}`);
    process.exit(1);
  }
  console.log('heading-order selftest passed (6 cases).');
};

if (process.argv.includes('--selftest')) {
  selftest();
} else {
  const reference = JSON.parse(readFileSync(REFERENCE, 'utf8'));
  const failures = [];
  let checked = 0;
  let withHeadings = 0;
  for (const [name, list] of Object.entries(reference)) {
    for (const entry of list) {
      checked += 1;
      const levels = headingLevels(entry.html);
      if (levels.length) withHeadings += 1;
      const skip = skippedLevel(levels);
      if (skip) {
        failures.push(`${name} / "${entry.case}": heading h${skip.from} is followed by h${skip.to} (heading ${skip.position} of the case, levels ${levels.join(',')})`);
      }
    }
  }
  if (failures.length) {
    console.error(`Skipped heading levels in ${failures.length} case(s):\n${failures.join('\n')}`);
    process.exit(1);
  }
  console.log(`heading-order: ${checked} cases checked (${withHeadings} with headings), no skipped heading level.`);
}
