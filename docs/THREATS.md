# Threats for 1.0 (PROPOSAL, 2026-12-11)

**Summary:** One list of the security threats Marccent 1.0 must answer. For each threat: the role that owns it (from `docs/roles/`), what is in place now and where it is written, and what is missing. Exit criterion 14 in `docs/proposals/1.0-exit-criteria.md` asks for this list.

Status: proposal by Hub, for Marcos. It is a rule once merged, so it takes effect only when Marcos OKs this PR (AGENTS.md, merge gate item 6). Every "in place" entry names its source file. A gap is written as "Missing", not as "fine". Where a fact was not checked, the row says "not checked".

The five areas the exit criteria name are: forms, private fields, keys, dependencies, and agent access. Threats T1 to T9 cover them. T10 and T11 are added for the release and the host.

## How to read the table

- **Owner** is a role from `docs/roles/README.md`. The owner answers for the threat, and keeps its row true.
- **In place** is what exists today. A rule in a doc does not count as in place unless a check or a person must follow it. Say which.
- **Missing** is the work that closes the gap. A missing item becomes an issue in the repo that owns the fix (AGENTS.md, "Hub creates an issue for every problem").

## The threats

| # | Threat | Owner | In place now (source) | Missing |
|---|---|---|---|---|
| T1 | **Form spam and abuse.** Bots submit forms. | developer | Every form needs a spam check (`docs/SITE-BUILD.md` section 6). The spam check is Cloudflare Turnstile; its site key goes in the form's theme setting, its secret key in the server's `.env` (`docs/devops/cloudflare.md`, step 9). | The form spam check is not built: `docs/devops/cloudflare.md` names it as issue #54, and this proposal did not confirm that the issue is still open. Not checked: whether the forms in `marccent-blocks` read the Turnstile key. |
| T2 | **Private field data leaks** through a Loop's where, a visitor's filter, a count or sum, show-if, or a repeating group's rows. | qa | `tests/private-where.php` in marccent-content, run by its CI `private-where` job on WordPress 6.9 (`docs/TESTING.md` section 3b). It fails the build when a check fails. | The test list in `docs/TESTING.md` section 3b names five places. `docs/SITE-BUILD.md` section 11 also requires that private data is not in the REST API (`/wp-json/`), JSON-LD, feeds or sitemaps. Not checked: whether any test covers those four. |
| T3 | **A form or AJAX call runs without a nonce or a capability check.** | developer | Required by `docs/SITE-BUILD.md` sections 3.1 and 11, and in `docs/TESTING.md` section 3.1 as a manual check. | Manual only. Not checked: whether `marccent-blocks` and `marccent-wp` have an automated test for it. |
| T4 | **An editor reaches an admin-only screen or action** by typing its address, not by a link. | qa | Required by `docs/SITE-BUILD.md` section 11 and `docs/TESTING.md` section 3.1 (the admin and incognito checks). | Manual only. The server must refuse the request. Not checked: whether any test sends the request as an editor. |
| T5 | **API keys leak** into content, code, or a chat (Turnstile, maps). | devops | Keys are kept in the admin's keys screen, not in content or code (`docs/SITE-BUILD.md` section 11). Secret keys go in the server's `.env` only (`docs/devops/cloudflare.md`). No script prints a password, token or private key (`docs/devops/commands.md`, around line 195). | The keys screen is in `marccent-blocks`, not checked here. A maps key must be restricted by referrer, and that is a checklist item only. |
| T6 | **Secrets in agent and developer tools.** A prompt, log or session transcript holds a key or a password. | devops | `docs/devops/commands.md` rule: scripts read secrets from `.env`, not from arguments. | No rule covers logs or transcripts kept on a developer's machine, or pasting a secret into a chat. Missing: a rule that says what a person must do when a secret is pasted (rotate it, and where). |
| T7 | **A dependency is compromised or stops being maintained.** This covers npm packages and the git dependency. | developer | `package-lock.json` is committed; CI installs with `npm ci` (`.github/workflows/ci.yml`). The fonts are bundled from npm (`@fontsource-variable/*`), not loaded from a third-party host. | No audit step: `ci.yml` has no `npm audit`. No Dependabot config (`.github/` holds only `ci.yml` and `release.yml`). `@marccent/util` is a git dependency pinned to a tag (`github:marcoscenteno89/util#v2.1.1`); a tag can be moved, so the commit is not fixed. Not checked: the licence of each dependency (exit criterion 15). |
| T8 | **A bad or tampered release** reaches a consumer. | devops | `release.yml` builds on a `v*` tag, checks the tag equals the `package.json` version, and attaches the asset (`.github/workflows/release.yml`). Tags are cut by Marcos only (`docs/RELEASES.md`). | `release.yml` does not run `npm test` (see `docs/RELEASES.md` decision D1). The asset has no checksum or signature. Tags are not signed. A published tag can be moved by anyone with push access. |
| T9 | **An upload runs as code** on the server. | devops | Required by `docs/SITE-BUILD.md` section 11. Checked on each host, by hand. | A 2026-11-03 note says the upload folder relies on an Apache `.htaccess` file only. Not checked on any host. |
| T10 | **The database or its passwords are reached** from the public internet. | devops | Required by `docs/SITE-BUILD.md` section 11: the database is not public, and its passwords are rotated before launch. | The hosting choice is open (`docs/plans/hosting-options.md`). Nothing can be checked until a host is chosen. |
| T11 | **An agent acts beyond its rights**: it merges, pushes to the wrong repo, or reads a repo it should not. | Marcos (no role in `docs/roles/` fits; see decision S1) | `docs/AGENTS.md` sets the rules: Code never merges; Hub merges only behind the merge gate; Hub never changes code; Chrome changes nothing. The GitHub access scope is set per session. | The rules are in docs, not enforced by a tool, except the GitHub scope and CI. Not checked: whether each agent's access token is limited to the repos it needs. Sign-in for the local agents must be renewed by hand when it expires. |

## Decisions (Marcos, 2026-12-11: "accept all 8")

- **S1. Who owns T11 (agent access):** option A. Marcos owns it.
- **S2. Dependency audit in CI (T7):** option A. Code task: issue #743 (`docs/tasks/marccent-theme/069-ci-npm-audit.md`).
- **S3. Tests before a release (T8):** option B, the same decision as `docs/RELEASES.md` D1. Code task: issue #742 (`docs/tasks/marccent-theme/068-release-runs-tests.md`).

The options as written below are kept for the record.

- **S1. Who owns T11 (agent access)?** No role in `docs/roles/` covers it.
  - A. Marcos owns it, as the only operator of the agents. **Recommended:** he is the only person who can grant or revoke access.
  - B. Add a new role file, `docs/roles/security.md`, with its own steps. Adds a role to the list in `docs/roles/README.md`.
  - C. Devops owns it, with its T5 and T6 rows. Not recommended: devops is the host and the release, not the agents.
- **S2. Add a dependency audit to CI (T7)?**
  - A. Add `npm audit --omit=dev --audit-level=high` as a CI step that fails the build. A Code task. **Recommended:** it stops a known high-severity advisory from shipping, and a report-only step would be read by no one.
  - B. Report only: print the audit, never fail. Not recommended, for the reason in A.
  - C. Nothing. Keep the risk as written here.
- **S3. Make the release run the tests (T8)?** The same as `docs/RELEASES.md` decision D1. Answer it once, in that file, and link the answer here.
  - A. No change. **Not recommended:** a red build can then be tagged.
  - B. `release.yml` runs `npm test` before it packs. **Recommended.**

## Not in this list

- Site-level threats that come from the content a client writes (spam pages, copied text). Those belong to the site's launch checks in `docs/SITE-BUILD.md`, not to the 1.0 product.
- Physical or personal-device threats on Marcos's machines. They are out of scope for the product list.
