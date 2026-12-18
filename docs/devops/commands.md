# Devops process: command reference (paths and scripts on the server)

Status: reference (docs only, 2026-12-09). The scripts below are **planned, not built**. Until each is built, the "by hand" steps in its entry are the way to do the job, and each step is in [server-setup-and-new-site.md](server-setup-and-new-site.md). Every usage line is marked **(to confirm)** until the script exists and has been run on the server.

## 0. Layout (paths)

| Path | What is there | Owner |
|---|---|---|
| `/srv/wp/bin/site` | The one entry point for every site script. Runs a subcommand (section 2) | root, mode 755 |
| `/srv/wp/sites.json` | Inventory: one object per site (fields in server-setup-and-new-site.md step 17) | deploy, mode 644 |
| `/srv/wp/sites/<domain>/` | One folder per site | deploy |
| `/srv/wp/sites/<domain>/compose.yml` | The site's PHP-FPM container | deploy |
| `/srv/wp/sites/<domain>/.env` | The site's database name, user and password. Mode 600 | deploy |
| `/srv/wp/sites/<domain>/html/` | WordPress root for the site (core, `wp-content/`, `wp-config.php` if present) | deploy (written by the container) |
| `/srv/wp/sites/<domain>/html/wp-content/uploads/` | Media for path A, or the local copy for path B | deploy |
| `/srv/wp/caddy/sites/<site-slug>.caddy` | The site's Caddy route (`<site-slug>` is the domain with dots changed to dashes) | deploy |
| `/srv/wp/caddy/certs/` | Origin CA certificate and key. Mode 600 for the key | deploy |
| `/srv/wp/shared/` | Shared MariaDB (compose, `.env`, `data/`) | deploy |
| `/srv/wp/image/` | Shared WordPress image (Dockerfile) | deploy |
| `/srv/backups/` | Local backup staging, kept 14 days | deploy |
| `/srv/wp/shared/cloudflare.env` | Cloudflare token (mode 600) | deploy |

**Site path in short:** every site is `/srv/wp/sites/<domain>/`. Its scripts are the `site` subcommands with `<domain>` as the argument, so nothing is typed by hand per site.

Naming: `<domain>` is the full domain, for example `example.com`. `<site-slug>` is the same with dots replaced by dashes, for example `example-com`. Container name: `wp-site-<site-slug>`.

---

## 1. Set the working variables (per session)

One line. Replace the value:

```bash
export DOMAIN="<domain.tld>"
```

---

## 2. Subcommands of `/srv/wp/bin/site`

Usage in one line each. Run as deploy with sudo where the script needs root (Docker and the backup folders need it).

| Command | What it does | Status |
|---|---|---|
| `site new <domain>` | Creates DB, user, container, Caddy route, WordPress install, pinned theme and Blocks | Planned |
| `site list` | Prints the inventory (`sites.json`) as a table | Planned |
| `site verify <domain>` | Runs the health checks (section 3, `verify`) | Planned |
| `site backup <domain>` | Dumps the DB and archives uploads into `/srv/backups` | Planned |
| `site restore <domain> <backup-stamp>` | Restores a backup into a **test** site, never the live site | Planned |
| `site update <domain> <component> <tag>` | Moves one component (`wp`, `theme`, `blocks`, `plugins`) to a tag, on staging first | Planned |
| `site export <domain>` | Writes the standard WordPress package (hosting-and-site-move.md section 7) | Planned |

Show usage (once built):

```bash
sudo /srv/wp/bin/site help
```

---

## 3. Each command in detail

### 3.1 `site new <domain>`

Arguments: `<domain>` (required). Optional flags (to confirm): `--php 8.3`, `--theme-tag <tag>`, `--blocks-tag <tag>`, `--staging` (noindex on).

Steps (the manual steps are server-setup-and-new-site.md, N1 to N14):
1. Reads the domain's row. Fails if the domain is already in `sites.json`.
2. Adds the row as `building` (N3).
3. Creates the DB and user; writes `.env` (N4, N5).
4. Writes `compose.yml` and starts the container (N6, N7).
5. Writes the Caddy route and reloads Caddy (N8).
6. Installs WordPress (N9), activates the pinned theme and Blocks (N10).
7. Runs `site verify` (3.6).

Usage (once built):

```bash
sudo /srv/wp/bin/site new "$DOMAIN" --php 8.3 --theme-tag "<tag>" --blocks-tag "<tag>" --staging
```

Output: `PASS new <domain>` or `FAIL new <domain> <step>`. The generated admin password is written to `/srv/wp/sites/<domain>/admin-password.txt` (mode 600). Marcos copies it to the password manager, then deletes that file. The script never prints it.

### 3.2 `site list`

Usage:

```bash
sudo /srv/wp/bin/site list
```

Output: a table of domain, status, PHP, WordPress, theme tag, Blocks tag, media, backup stored.

### 3.3 `site verify <domain>`

Checks, in order. Stops on the first FAIL and names it:
1. Container running: `docker ps --filter "name=wp-site-<site-slug>" --format '{{.Status}}'` starts with `Up`.
2. Database reachable from the container: `docker exec wp-site-<site-slug> wp db check --allow-root`.
3. Home page answers: `curl -sI --max-time 10 "https://<domain>/" | head -1` is `HTTP/2 200` (or 301 for a redirect).
4. Certificate: `echo | openssl s_client -connect <domain>:443 -servername <domain> 2>/dev/null | openssl x509 -noout -enddate` shows at least 30 days ahead.
5. No `admin` user: `docker exec -u www-data wp-site-<site-slug> wp user list --role=administrator --fields=user_login` has no `admin`.
6. Staging is `noindex` if the row says `staging`: `curl -s "https://<domain>/" | grep -ci noindex` is at least 1.

Usage:

```bash
sudo /srv/wp/bin/site verify "$DOMAIN"
```

### 3.4 `site backup <domain>`

Arguments: `<domain>`. Output: `/srv/backups/wp-site-<site-slug>-<YYYY-MM-DD>.sql.gz` and `/srv/backups/wp-site-<site-slug>-uploads-<YYYY-MM-DD>.tar.gz`. The nightly run is the same script for every site (server-setup-and-new-site.md, step 18). Off-server copy: not yet set (Marcos's storage decision).

Usage:

```bash
sudo /srv/wp/bin/site backup "$DOMAIN"
```

Check after the run (the archives test clean):

```bash
gzip -t /srv/backups/wp-site-$(echo "$DOMAIN" | tr '.' '-')-$(date +%F).sql.gz && echo "OK"
```

### 3.5 `site restore <domain> <backup-stamp>`

Arguments: `<domain>` (the **source** site), `<backup-stamp>` (the date, `YYYY-MM-DD`). Restores into a new test site named `test-<domain>`. It never writes to the live site. The live site is restored only by hand, with devops.md section 13 (rollback).

Usage:

```bash
sudo /srv/wp/bin/site restore "$DOMAIN" "<YYYY-MM-DD>"
```

Check: the home page of `test-<domain>` loads, and the post count matches the source (devops.md section 7, step 3).

### 3.6 `site update <domain> <component> <tag>`

Arguments: `<domain>`, `<component>` (`wp`, `theme`, `blocks`, `plugins`), `<tag>` (a Marccent release tag, or the WordPress version). Order: backup first, then the staging copy, then the live site, one component at a time (devops.md section 8). Pins: the release tag, never a branch.

Usage:

```bash
sudo /srv/wp/bin/site update "$DOMAIN" theme "<tag>"
```

### 3.7 `site export <domain>`

Full steps and checks: hosting-and-site-move.md section 7. Output folder must be empty.

Usage:

```bash
sudo /srv/wp/bin/site export "$DOMAIN" --media r2 --out "/srv/exports/$DOMAIN"
```

Use `--media local` for path A. The flag names are **(to confirm)** when the script is written.

---

## 4. Common checks (run any time)

Containers and their state:

```bash
docker ps --format 'table {{.Names}}\t{{.Status}}'
```

Disk use (alert at 80%, devops.md section 9):

```bash
df -h /
```

Next backup time and last result:

```bash
tail -n 20 /var/log/wp-backup.log
```

Firewall: only 22, 80, 443 allowed (server-setup-and-new-site.md step 8):

```bash
sudo ufw status verbose
```

---

## 5. Rules for every script

- One entry point, `/srv/wp/bin/site`. No second copy of a script on the server.
- Every script reads `sites.json` before it changes anything, and writes its result back to it.
- Every script stops on the first failed check, prints `FAIL <command> <domain> <reason>`, and changes nothing else.
- No script prints a password, a token or a private key. Secrets are read from the site's `.env` or `cloudflare.env`. The one exception is a generated admin password, which `site new` writes to a mode 600 file (section 3.1), never to the terminal or a log.
- Every script is in git, in a repo Marcos picks (hosting-and-site-move.md section 12). A script on the server that is not in git is not used.
- A script is tested on the acceptance site first (hosting-and-site-move.md section 10).

---

## 6. Open

- Which repo holds the scripts (hosting-and-site-move.md section 12).
- Exact flag names (to confirm when written).
- Off-server backup storage (not chosen).
