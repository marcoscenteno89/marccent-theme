// Tests scripts/url-map.mjs against a local server: run with `node --test tests/url-map.test.mjs` (npm test runs it).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCsv, readMap, checkMap } from '../scripts/url-map.mjs';

const run = promisify(execFile);
const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'url-map.mjs');

// A site with: /new-page (200), /old-page (301 to /new-page), /gone (404), /bad-redirect (301 to /elsewhere),
// /soft (200 at its old address, not a redirect), /loop (redirects to itself).
function startSite() {
  const server = createServer((req, res) => {
    const routes = {
      '/new-page': () => res.writeHead(200).end('new'),
      '/old-page': () => res.writeHead(301, { Location: '/new-page' }).end(),
      '/bad-redirect': () => res.writeHead(301, { Location: '/elsewhere' }).end(),
      '/soft': () => res.writeHead(200).end('old page, still served'),
      '/loop': () => res.writeHead(301, { Location: '/loop' }).end(),
    };
    (routes[req.url] || (() => res.writeHead(404).end('nope')))();
  });
  return new Promise((resolve) =>
    server.listen(0, '127.0.0.1', () => resolve({ server, base: `http://127.0.0.1:${server.address().port}` })),
  );
}

test('parseCsv reads quoted fields, skips blanks and comments', () => {
  assert.deepEqual(parseCsv('old,new,status\n\n# note\n"/a,b",/c,301\n'), [
    ['old', 'new', 'status'],
    ['/a,b', '/c', '301'],
  ]);
});

test('readMap rejects a bad header, a bad status and a relative URL without --base', () => {
  assert.throws(() => readMap('a,b,c\n/x,/y,301'), /first line must be/);
  assert.throws(() => readMap('old,new,status\n/x,/y,302', 'https://a.test'), /status must be 200 or 301/);
  assert.throws(() => readMap('old,new,status\n/x,/y,301'), /is not a URL/);
});

test('checkMap passes correct rows and fails each kind of wrong row', async () => {
  const { server, base } = await startSite();
  try {
    const map = `old,new,status
${base}/new-page,${base}/new-page,200
${base}/old-page,${base}/new-page,301
${base}/gone,${base}/new-page,301
${base}/bad-redirect,${base}/new-page,301
${base}/soft,${base}/soft-new,200
${base}/loop,${base}/new-page,301
${base}/new-page,${base}/new-page,301`;
    const results = await checkMap(readMap(map));
    assert.deepEqual(
      results.map((r) => r.pass),
      [true, true, false, false, false, false, false],
    );
    assert.match(results[2].text, /expected 301 to/);
    assert.match(results[3].text, /expected/);
    assert.match(results[4].text, /404/);
    assert.match(results[5].text, /expected/);
  } finally {
    server.close();
  }
});

test('the command prints one line per row and exits 1 when a row fails', async () => {
  const { server, base } = await startSite();
  try {
    const dir = mkdtempSync(join(tmpdir(), 'url-map-'));
    const good = join(dir, 'good.csv');
    const bad = join(dir, 'bad.csv');
    writeFileSync(good, `old,new,status\n/old-page,/new-page,301\n/new-page,/new-page,200\n`);
    writeFileSync(bad, `old,new,status\n/old-page,/new-page,301\n/gone,/new-page,301\n`);
    const { stdout: ok } = await run('node', [SCRIPT, good, '--base', base]);
    assert.match(ok, /PASS 301 .*old-page -> .*new-page/);
    assert.match(ok, /2 of 2 rows pass/);
    let code = 0;
    let out = '';
    try {
      await run('node', [SCRIPT, bad, '--base', base]);
    } catch (error) {
      code = error.code;
      out = error.stdout;
    }
    assert.equal(code, 1);
    assert.match(out, /FAIL 301 .*gone/);
    assert.match(out, /1 of 2 rows pass, 1 fail/);
  } finally {
    server.close();
  }
});
