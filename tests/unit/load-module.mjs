/*
 * The helper the unit tests share: bundle a core/ module with esbuild (a devDependency) and import the bundle. A module that
 * imports JSON or CSS, or reads process.env, needs the bundle; the tests all use this one, so they build alike.
 *
 * This file is not a test (node --test runs only the *.test.mjs files in tests/unit).
 */
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export async function loadModule(source) {
  const result = await build({
    absWorkingDir: ROOT,
    entryPoints: [ source ],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    loader: { '.js': 'jsx', '.css': 'empty' },
    define: { 'process.env.NODE_ENV': '"test"' },
    logLevel: 'silent',
  });
  const dir = mkdtempSync(join(tmpdir(), `${basename(source, '.js')}-`));
  const file = join(dir, 'bundle.mjs');
  writeFileSync(file, result.outputFiles[0].text);
  return import(pathToFileURL(file).href);
}
