# Tools for the Marccent roles

**Summary:** One table of every tool a role in [README.md](README.md) uses, with its job, its cost and its status. Each role file has its own "Tools" section with the same rows. Where cost or status is not confirmed, the cell says "To confirm". Nothing here is a purchase.

Status: guideline (docs only). Sites are inactive until Marcos asks for work on one (PRODUCT-LINE.md section 3).

Status words:
- **In use**: the repo, the wp stack or the team's checks use it now.
- **Documented**: a role file names it, but no check in this repo runs it yet.
- **Planned**: a tracked issue or a proposal, not built.
- **Not chosen (Marcos)**: a decision Marcos has not made. Do not pick it.
- **Not in use**: named in a doc only to say it is not used.

## The table

| Tool | Roles that use it | Purpose | Cost | Status |
|---|---|---|---|---|
| git, git worktrees | Developer | One branch and one worktree per task | Free | In use |
| GitHub (repos, issues, PRs, CI) | Developer, QA, Devops | Issues, labels, pull requests, check results | Free for public repos | In use |
| `gh` CLI | Developer | Command-line access to issues and PRs | Free | In use |
| GitHub Projects, "Marccent queue" (project 2) | Developer | Claim and track tasks | Free | In use |
| GitHub releases and tags | Devops | Theme tags and release assets (docs/RELEASES.md) | Free | In use |
| GitHub Actions (CI) | Devops, QA | Builds `dist/` on releases; checks on each PR | Free for public repos | In use |
| WSL (Linux on Windows) | Developer, QA, Devops | Marcos's machine for repos and checks | Free | In use |
| Node.js and npm | Developer, QA | `npm run cases`, `npm test`, `npm run build`, `npm run affected` | Free | In use |
| Docker, the `wp` stack | Developer, Devops | Local WordPress at `wp.localhost` | Free for personal and small business use. To confirm the Docker Desktop licence | In use (local) |
| WP-CLI | Developer, Devops | Commands on the WordPress install | Free | In use on the wp stack. On hosts: to confirm |
| Playwright | Developer, QA | Width checks at 375, 768 and 1280 px | Free | In use |
| axe | Developer, QA | Accessibility scan | Free | In use |
| `npm run cases` | Developer, QA, Designer | Each component in its case | Free | In use |
| Lighthouse | Developer, QA, SEO | Speed and quality scores | Free | Documented |
| PageSpeed Insights | QA, SEO, Devops | Speed and field data, mobile and desktop | Free | Documented |
| Chrome (Claude in Chrome extension) | QA, Developer (checks), Marcos | Browser checks a person can see | To confirm (depends on the Claude plan) | In use (AGENTS.md) |
| Claude Code | Developer | Changes code in the repos (the Code instance) | To confirm (depends on the Claude plan) | In use |
| Rank Math | SEO, Content writer, Developer | Titles, descriptions, sitemaps, redirects in wp | Free core. Pro price for the redirect CSV import: to confirm | In use on the wp stack. Pro decision open |
| Google Search Console | SEO, Devops, Content writer, Marketing | Verification, sitemap, queries, indexing | Free | Documented |
| Google Business Profile | Marketing | Local listing | Free | Not in use yet |
| Yoast SEO | SEO (naming model only) | Source of the naming model in seo.md section 5 | Free and paid tiers | Not in use (see open points) |
| WordPress block editor | Content writer | Entering copy and alt text | Free | In use on the wp stack |
| `wc -m` | Content writer | Counts characters for length checks | Free | In use |
| Theme tokens (`styles/tokens/`) | Designer | The only colours, sizes and fonts | Free (in the repo) | In use |
| Paper (paper.design) | Designer | Optional drafts of a page | To confirm | Option, not decided |
| Figma | Designer | Named only as Paper's import guide | To confirm | Not in use |
| Turnstile (Cloudflare) | Developer | Spam check on forms (issue #54) | To confirm | Planned |
| Cloudflare (DNS, TLS, R2) | Devops | DNS, certificates, backup storage | Free tier for DNS and TLS: to confirm. R2: to confirm | Proposed, not decided |
| Hosting (one VPS is the recommendation) | Devops | Staging and production | To confirm per host | Not chosen (Marcos) |
| Mail provider (transactional SMTP) | Devops | Form emails | To confirm per provider | Not chosen (Marcos) |
| Backup storage | Devops | Nightly backups | To confirm per provider | Not chosen (Marcos) |
| Uptime monitor | Devops | Checks the home page every minute | To confirm per tool | Not chosen (Marcos) |
| Consent-based analytics | Devops, Marketing | Lead source per page | To confirm | Not chosen (Marcos) |
| CRM or lead record | Marketing | Record of each lead | To confirm | Not chosen (Marcos) |
| dig, curl, openssl | QA, Devops | DNS, status, redirect and certificate checks | Free (standard on Linux and WSL) | Documented |

## Open points (for Marcos)

1. **Yoast in seo.md.** Marcos decided on 2026-12-01 that Yoast is not used and Rank Math is. seo.md section 5 still says the naming "follows Yoast", and its section 2 cites Yoast's pixel rule. This file treats Yoast as "not used". Give to: Code in marccent-theme, a docs PR to change the wording, or Marcos to say the naming model stays Yoast's.
2. **Pricing.** Every "To confirm" cell needs a price or a plan name before a site uses the tool. Give to: Marcos.
3. **Not chosen.** Hosting, mail, backup storage, uptime monitor, analytics and the lead record are Marcos's decisions. Until he chooses, no role may set them up.
4. **business-admin.md** is not in the repo yet (README.md says another thread is writing it). Its tools (payments, invoicing, tax) are not listed here. Add them when that file lands.

## How to update this file

- A role adds or drops a tool: change the role's Tools section and its row here, in the same PR.
- A status moves (for example, Planned to In use): change the row. Link the issue or check that shows the change.
- Never mark a tool "In use" without a check or a file that shows it. If unsure, write "To confirm".
