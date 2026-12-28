/*
 * Where the company docs are: the marccent-company checkout, which holds projects.json (and every doc the projects
 * read). MARCCENT_COMPANY_DIR names it; without it, it's the folder named marccent-company next to the theme.
 *
 *   import { projectsFile, readProjects } from './company.mjs';
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const companyDir = resolve(process.env.MARCCENT_COMPANY_DIR || join(ROOT, '..', 'marccent-company'));
export const projectsFile = join(companyDir, 'projects.json');

// The projects list, or null when there's no marccent-company checkout (CI has none).
export function readProjects() {
  if (!existsSync(projectsFile)) return null;
  return JSON.parse(readFileSync(projectsFile, 'utf8')).projects;
}

// The projects list, or exit 1 with what to do.
export function requireProjects() {
  const projects = readProjects();
  if (projects) return projects;
  console.error(`No projects.json at ${projectsFile}. Clone marccent-company next to the theme, or set MARCCENT_COMPANY_DIR to its folder.`);
  process.exit(1);
}
