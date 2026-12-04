/*
 * npm run url-map: does every URL in a site's URL map return the status the map says? (issue #246)
 *
 * Reads a CSV with the header `old,new,status` and checks each row over HTTP, one line per row:
 *   status 200: the new address returns 200 (no redirect followed).
 *   status 301: the old address returns 301, and its Location is the new address.
 * Any other result is a FAIL. The run exits 1 when any row fails, so it can gate a launch.
 * Works for every output (html, wp, django): it only checks HTTP, never the page's markup.
 *
 * Relative addresses in the CSV are joined to --base. Blank lines and lines starting with # are skipped.
 *
 *   node scripts/url-map.mjs <map.csv> [--base https://example.com] [--timeout 10000]
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const TIMEOUT = 10000;

// Minimal CSV: comma-separated, double quotes around a field allowed (with "" for a quote).
export function parseCsv(text) {
  const rows = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const cells = [];
    let cell = '';
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') {
        cells.push(cell.trim());
        cell = '';
      } else cell += ch;
    }
    cells.push(cell.trim());
    rows.push(cells);
  }
  return rows;
}

// Reads the map into { line, old, new, status } objects. Throws on a bad header or status.
export function readMap(text, base) {
  const rows = parseCsv(text);
  if (rows.length === 0) throw new Error('the map is empty');
  const [header, ...body] = rows;
  if (header.join(',').toLowerCase() !== 'old,new,status') {
    throw new Error(`the first line must be "old,new,status", found "${header.join(',')}"`);
  }
  const entries = [];
  body.forEach((cells, index) => {
    const line = index + 2; // the header is line 1
    const [oldUrl, newUrl, status] = cells;
    if (!oldUrl || !newUrl || !status) throw new Error(`line ${line}: needs old, new and status`);
    if (status !== '200' && status !== '301') throw new Error(`line ${line}: status must be 200 or 301, found "${status}"`);
    entries.push({ line, old: absolute(oldUrl, base, line), new: absolute(newUrl, base, line), status: Number(status) });
  });
  return entries;
}

function absolute(url, base, line) {
  try {
    return new URL(url, base).href;
  } catch {
    throw new Error(`line ${line}: "${url}" is not a URL (give --base for a relative address)`);
  }
}

// Requests one URL without following redirects. Returns { status, location } or { error }.
export async function request(url, timeout = TIMEOUT) {
  try {
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(timeout) });
    await response.body?.cancel();
    const location = response.headers.get('location');
    return { status: response.status, location: location ? new URL(location, url).href : null };
  } catch (error) {
    return { error: error.cause?.code || error.name || String(error) };
  }
}

// Checks one map row. Returns { pass, text }.
export async function checkRow(entry, timeout = TIMEOUT) {
  if (entry.status === 200) {
    const result = await request(entry.new, timeout);
    if (result.error) return { pass: false, text: `FAIL 200 ${entry.new}: ${result.error}` };
    const pass = result.status === 200;
    return {
      pass,
      text: `${pass ? 'PASS' : 'FAIL'} 200 ${entry.new} -> ${result.status}${pass ? '' : ' (expected 200)'}`,
    };
  }
  const result = await request(entry.old, timeout);
  if (result.error) return { pass: false, text: `FAIL 301 ${entry.old}: ${result.error}` };
  if (result.status !== 301) {
    return { pass: false, text: `FAIL 301 ${entry.old} -> ${result.status} (expected 301 to ${entry.new})` };
  }
  if (result.location !== entry.new) {
    return { pass: false, text: `FAIL 301 ${entry.old} -> ${result.location} (expected ${entry.new})` };
  }
  return { pass: true, text: `PASS 301 ${entry.old} -> ${entry.new}` };
}

// Checks every row in order. Returns the list of { pass, text } results.
export async function checkMap(entries, timeout = TIMEOUT) {
  const results = [];
  for (const entry of entries) results.push(await checkRow(entry, timeout));
  return results;
}

async function main(argv) {
  const option = (name, fallback) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback);
  const file = argv.find((a, i) => !a.startsWith('--') && !['--base', '--timeout'].includes(argv[i - 1]));
  if (!file) {
    console.error('usage: node scripts/url-map.mjs <map.csv> [--base https://example.com] [--timeout 10000]');
    return 2;
  }
  const base = option('--base', undefined);
  const timeout = Number(option('--timeout', TIMEOUT));
  let entries;
  try {
    entries = readMap(readFileSync(file, 'utf8'), base);
  } catch (error) {
    console.error(`url-map: ${error.message}`);
    return 2;
  }
  const results = await checkMap(entries, timeout);
  for (const result of results) console.log(result.text);
  const failed = results.filter((r) => !r.pass).length;
  console.log(`${results.length - failed} of ${results.length} rows pass${failed ? `, ${failed} fail` : ''}`);
  return failed ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv.slice(2));
}
