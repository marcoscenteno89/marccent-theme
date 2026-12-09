# Devops process: hosting design and site move

Status: process (docs only, 2026-12-09). This describes a target design and a move process. Nothing here is built, and no site is moved yet. Hosting provider and backup storage are still Marcos's decisions (see section 12).

**Summary.** Marcos's direction (2026-12-09): run the sites on one Debian VPS with the existing `wp` Docker and Caddy stack, behind Cloudflare, one PHP-FPM container per site and one shared MariaDB. Images either stay in local uploads (path A, the simpler fallback) or go to Cloudflare R2 (path B, Marcos's chosen direction, to confirm). Before any site leaves the server, a pre-move script returns R2 media to local uploads and fixes the URLs, and the site is handed over as a standard WordPress package.

**Give to: Marcos** for every open decision in section 12. Server setup from zero and the commands to install a new site are in [server-setup-and-new-site.md](server-setup-and-new-site.md).

Give to: Code in marccent-theme or a new tools repo for the `site export` script (section 7), once the decision in section 12 is made.

---

## 0. Labels used in this file

- **Fact**: read in a file or a command output. The source is named.
- **Estimate**: a rough number from the 2026-12-09 planning note. It was not measured. Measure before a decision depends on it.
- **To confirm**: not checked. Do not act on it until checked, and write the check result here.

---

## 1. Target server design

### 1.1 Layout (estimate of intent, to confirm on the first server)

| Piece | Setting |
|---|---|
| OS | Debian (current stable), VPS |
| Stack | The `wp` Docker stack that already runs `wp.localhost`, with Caddy as the reverse proxy and TLS |
| WordPress | One shared WordPress image. Each site runs its own PHP-FPM container from that image. Starting image: Debian-based. An Alpine image is smaller but is not the starting choice |
| Database | One shared MariaDB container. One database and one database user per site. A user can reach only its own database |
| Routing | Caddy routes each domain to its site's PHP-FPM container |
| DNS and proxy | Cloudflare in front of every site |
| Code | Marccent theme and Blocks are pinned to release tags (section 1.4). No `dist/` is committed (decision 2026-12-08) |

### 1.2 Hardening (each line has a check)

- Non-root deploy user, with `sudo` for admin tasks. Check: `id deploy` shows no uid 0 group membership except `sudo` if needed. Root login off: `sudo sshd -T | grep -i permitrootlogin` prints `permitrootlogin no`.
- SSH keys only. Check: `sudo sshd -T | grep -i passwordauthentication` prints `passwordauthentication no`.
- Firewall (ufw): only 22, 80 and 443 open. Check: `sudo ufw status verbose` lists exactly those three as ALLOW.
- fail2ban running for SSH. Check: `sudo fail2ban-client status sshd` returns without error.
- Unattended security upgrades on. Check: `systemctl is-enabled unattended-upgrades` prints `enabled`.
- The origin accepts web traffic only from Cloudflare IP ranges. Check: from a machine that is not behind Cloudflare, `curl -sI --max-time 5 --resolve <domain>:443:<origin-ip> https://<domain>/` must fail or be refused. The current Cloudflare range list is at https://www.cloudflare.com/ips/ (to confirm the list is current before the firewall rule is written).
- The database port is not published outside the Docker network. Check: `sudo ss -ltnp` shows no MariaDB listener on a public address.

### 1.3 Backups

- **What:** nightly database dump for each site, and the uploads folder for each site (path A) or the media manifest (path B, see 6.4).
- **Where:** off the server, in storage Marcos chooses (section 12). Not on the same disk.
- **Restore test:** once a month, restore one site's newest backup into a separate test container. Record the date and the result in the site's row in SITES.md.
- **Check:** the backup file exists, is not 0 bytes, and `gzip -t <file>` prints nothing for a `.gz` file.

### 1.4 Updates and pins

- Marccent theme and Blocks: pinned to a release tag, installed from the release file route (task 031, `docs/RELEASES.md`). Auto-update is off for them (devops.md section 8).
- WordPress core, PHP and plugins: follow devops.md section 8. Minor WordPress core updates are in conflict with that section. See conflict C2 in section 12.

---

## 2. Sizing (estimates, not measured)

| Case | Disk | RAM | Note |
|---|---|---|---|
| 20 sites, local uploads (path A) | 40 to 50 GB | 4 to 8 GB | Estimate from the planning note |
| 1 extra small site | about 1.2 GB | 100 to 200 MB | Estimate |
| Per site with R2 (path B) | about 250 MB | not given | Estimate: the local part, with media on R2 |
| Shared WordPress image | 600 to 700 MB, once | not applicable | Estimate; the image is shared by all sites |

Measure on the first server: `docker system df` for the image size, `docker stats --no-stream` for RAM per container, and `du -sh` on each site's uploads folder. Replace the estimates with the measured numbers in this table when done.

---

## 3. Scaling past about 20 sites (plan, not built)

Estimates from the planning note. Re-check before any step is taken.

- At about 100 sites, split the sites over 3 to 5 servers with about 25 sites each.
- Consider one shared PHP-FPM pool per site instead of one container per site, to save RAM. This is a design choice; it is not decided.
- Move the database to its own server, or servers, with point-in-time backups.
- Keep a **site inventory file** (site, server, WordPress version, PHP version, theme and Blocks tag). Build `site new` around this file from the start (section 5).
- Roll out theme and plugin updates in stages: one server, then the rest.
- Add central uptime and error alerts, and automated restore tests.

---

## 4. Why containers and not cPanel

| Question | Containers (this design) | cPanel shared hosting |
|---|---|---|
| Density | Lower per site (one container each) | Higher; many accounts share one OS, web server and MySQL |
| Isolation | Per container | Per account, with CloudLinux LVE limits |
| Cost | Server only | Licence per server, plus CloudLinux if used |
| Repeatable setup | Yes: scripts and one image | Click-driven; scripts are harder |
| Fit with the `wp` stack | Same stack as local `wp.localhost` | A different stack |

Decision in this doc: containers, because they are repeatable and scripted. Density is the cost. Estimate only: the density gap is not measured.

---

## 5. Site inventory and `site new`

- One file, `sites.json` or the table in SITES.md (decision for Marcos, section 12), lists every site: domain, server, WordPress version, PHP version, theme tag, Blocks tag, backup storage, status.
- `site new` reads that file, creates the container and the database, and writes a new row. It is designed here, not built. Its spec is part of the first Code task (to confirm).

---

## 6. Site move process (customer leaves the host)

The usual case: the customer leaves and moves to a shared cPanel account, or another host. The site is handed over as a standard WordPress package. Nothing in it depends on this server.

### 6.1 What the package contains (standard WordPress)

- `files/`: the WordPress root without WordPress core, or with core, at the core version in the package README. Contains `wp-content/` (themes, plugins, uploads). Theme and plugins are included only if the contract allows it (section 8).
- `database.sql`: a full dump from `wp db export`, taken after the pre-move steps (6.3 or 6.4).
- `wp-config.php`: the database name, user and host are replaced by placeholders in the README, not in the file.
- `README.md`: the site's domain, the WordPress and PHP versions, the theme and Blocks tags, the database placeholders, the steps for DNS, and the contact for questions.
- **No** Docker-only paths, no Redis, no container-only plugins, no reference to the Caddy config. Check: `grep -ri "docker\|/var/www\|redis" files/wp-config.php` prints nothing (to confirm the exact paths on the first server).

### 6.2 Shared cPanel minimums (to confirm on the target host)

| Setting | Minimum to test | Source |
|---|---|---|
| PHP | 8.1 or later (per the planning note) | Planning note, to confirm against the WordPress and plugin headers |
| PHP memory limit | 128 MB | Planning note, to confirm |
| Upload size limit | Set in the planning note as "to confirm"; use the largest file in `wp-content/uploads` as the test | To confirm |
| MySQL or MariaDB | The version the target host offers that the plugin headers name | To confirm |

Test on the target host before the move: upload one file the size of the largest upload, and load the home page.

### 6.3 Path A: uploads on local disk (fallback)

1. Take a database backup: `wp db export /backups/<site>-pre-move-$(date +%F).sql --add-drop-table`.
2. Confirm the uploads folder is complete: `wp media regenerate --dry-run` (to confirm the flag exists in the WP-CLI version on the host).
3. Go to 6.5 (package and cutover).

### 6.4 Path B: media on Cloudflare R2 (Marcos's chosen direction, to confirm)

The media offload plugin and its bucket layout are to confirm. The steps below assume an offload plugin that writes to R2 and rewrites URLs to a CDN domain.

**Pre-move script, run in this order, on a copy first:**

1. **Return the media to local disk.** Sync every R2 object for the site back into `wp-content/uploads`. Example (to confirm the remote name and bucket): `rclone sync r2:<bucket>/<site>/ <wordpress-root>/wp-content/uploads/`. Check: the file count in `uploads` equals the object count in R2 (`rclone size r2:<bucket>/<site>/` and `find <uploads> -type f | wc -l`; the counts must match).
2. **Turn off the offload plugin** for this site. Then take a database backup.
3. **Rewrite the URLs** from the CDN media domain to the site's own domain, including serialized data: `wp search-replace 'https://<cdn-media-domain>' 'https://<site-domain>' --all-tables --dry-run`. Read the dry-run count. Then run it without `--dry-run` on the copy. Only after the copy passes, run it on the real site. Serialized data is handled by `search-replace` itself; do not use a plain text editor on the dump.
4. **Verify.** Image count matches step 1. Crawl the site for 404s and for leftover CDN URLs: `wp search-replace 'https://<cdn-media-domain>' '' --all-tables --dry-run` must report 0 matches. Check the home page and two post pages in a browser.

**Then** go to 6.5. Export the database and files after step 4 passes, not before.

### 6.5 Package and DNS cutover

1. **Export.** Run the `site export <domain>` script (section 7), or do the steps by hand the first time.
2. **DNS cutover.** The customer changes DNS at their registrar. Marcos does not hold the registrar password (devops.md section 4). Set the TTL to 300 seconds at least 24 hours before the switch (devops.md section 3, step 1). Do not change MX records (devops.md section 4).
3. **Check after the cutover:** `dig @1.1.1.1 +short <domain> A` returns the new host's address. The new site loads. The forms send (SITE-BUILD.md section 6).
4. **Rollback:** put back the old DNS record from the export taken before the change (devops.md section 3, step 1).

### 6.6 Risks

- **Responsive image sizes.** Some offload plugins store generated sizes on R2 only. Step 1 of 6.4 must return all sizes, not only the original. Check the count in 6.4 step 1.
- **Images only in block or builder JSON.** A URL can sit inside block markup or a page builder's JSON, not only in `post_content`. `search-replace --all-tables` covers the database. Check the theme's own files and options with the crawl in 6.4 step 4.
- **Serialized data** breaks if edited by hand. Use `search-replace` only.
- **Stale cache** on the old host. Purge it after the cutover.

---

## 7. `site export <domain>` script: spec

Designed here, not built. Its inputs, steps, checks and outputs are fixed so Code can build it from this section alone.

**Inputs**
- `<domain>`: the site's domain, as it is in the inventory file (section 5).
- `--media local|r2` (default: read from the inventory file).
- `--out <dir>`: an empty folder to write the package to. The script stops if the folder is not empty.

**Steps**
1. Read the site's row in the inventory file. Stop if the domain is missing.
2. If `--media r2`: run the pre-move steps in 6.4, steps 1 to 4, on a copy of the site. Stop on any failed check.
3. Take a database dump: `wp db export <out>/database.sql --add-drop-table`.
4. Copy `wp-content/` (themes and plugins if the contract allows, section 8) and `wp-content/uploads/` into `<out>/files/`.
5. Write `<out>/README.md` from the inventory row, with the database placeholders.
6. Write `<out>/checksums.txt`: `sha256sum` of every file in the package.

**Checks (each must pass; a failed check stops the script and writes the reason to `<out>/FAILED.txt`)**
- The dump opens: `gzip -t` if compressed, and the last line of the dump is the dump-complete marker.
- File count in `<out>/files/wp-content/uploads` equals the count in the source.
- No file in the package matches `docker`, `redis` or a Caddy path (6.1).
- `checksums.txt` verifies: `sha256sum -c checksums.txt` returns `OK` for every line.

**Outputs**
- `<out>/database.sql`, `<out>/files/`, `<out>/README.md`, `<out>/checksums.txt`.
- A one-line result: `PASS <domain> <out>` or `FAIL <domain> <reason>`.

---

## 8. Contract and licence notes (to decide, not decided)

Before a site is handed over, the contract must say:
- Who maintains the site after the move (the customer, or Marcos under a care plan that has ended).
- Whether GPL theme and plugin code can be taken. GPL code may be passed on; check each licence in its header.
- Kits and licences (Marccent kits, any paid plugin): these need explicit terms. Do not hand them over without them.
- Whether the export is free or has a fee. Decision for Marcos.

---

## 9. Checklist for each site move

- [ ] Inventory row exists for the site (section 5).
- [ ] Path chosen: A or B. For B, the pre-move steps 1 to 4 (6.4) passed on a copy first.
- [ ] Database backup taken and stored off the server.
- [ ] Target host checked against section 6.2 (PHP, memory, upload size, database version).
- [ ] Package built (section 7); `checksums.txt` verified.
- [ ] Contract terms in section 8 agreed in writing.
- [ ] TTL set to 300 seconds at least 24 hours before the DNS change.
- [ ] Cutover done by the customer or Marcos; `dig` check passes.
- [ ] Site checks pass on the new host (SITE-BUILD.md section 14 on the live URL).
- [ ] Old server kept for 14 days after the cutover, then removed by Marcos's OK.

---

## 10. Acceptance test (required before any real move)

1. Choose one real site that is not a client's live site, or a copy of one.
2. Run the export (section 7) on it, on path B if the site uses R2.
3. Restore the package on a test host (the target shared cPanel or a local test site). Do not restore on a live site.
4. Check: the home page loads; a post, a form and an image on each page type work; `search-replace` dry-run count for the CDN domain is 0.
5. Write the date, the site, the path, and each check's result in the site's row in SITES.md.

No move goes ahead until this passes once.

---

## 11. Hand-off

- **To Marcos:** every open decision in section 12, and the host and backup storage choices.
- **To Code (marccent-theme or the tools repo):** the `site export` script (section 7) and `site new` (section 5), after Marcos's decisions in 12. Each is a task file under `docs/tasks/`.
- **To QA:** the acceptance test result (section 10) and the restore test result (section 1.3).

---

## 12. Open decisions and conflicts

### Conflicts found (stated plainly)

- **C1. Hosting plan says the opposite of this direction.** `docs/plans/hosting-options.md` recommends option B (managed multi-site, $115 a month) and says "Do not choose option C now". This process is built on option C (VPS). Both cannot stand. Give to: Marcos. Recommendation: confirm C in writing, then update section 6 and 7 of hosting-options.md in a new docs PR. Until then B is the recommendation on file.
- **C2. Minor WordPress core updates.** The planning note says minor updates are automatic. `docs/roles/devops.md` section 8 says core updates go to staging first and `wp core update` is never run on production directly. Both cannot hold for production. Give to: Marcos. Recommendation: keep devops.md section 8 as written. Auto-update of minor core only if Marcos accepts the risk, in writing.
- **C3. Host is not written in SITES.md.** `docs/SITE-BUILD.md` section 13 says the host must be written in the site's row before a build starts. The VPS design is Marcos's direction, but no row says so. Give to: Marcos. Recommendation: write the host in SITES.md once he confirms it.

### Decisions for Marcos

| Question | Options | Recommendation |
|---|---|---|
| Path A or path B for media | A: local uploads (simpler). B: R2 with a return-to-local script before any move | B, as the planning note says Marcos chose. Keep A as the fallback. Give to: Marcos |
| Hosting provider for the VPS | Not chosen. The design needs a provider and a region | Choose one, then write it in SITES.md. Give to: Marcos |
| Backup storage off the server | Not chosen | Choose one, and a second provider if the VPS is the only copy. Give to: Marcos |
| Inventory format | `sites.json` or the SITES.md table | `sites.json`, read by scripts, with SITES.md linking to it. Give to: Marcos |
| Is `site export` and `site new` frozen? | They are devops tooling, not theme features. The freeze (PRODUCT-LINE.md section 3) names theme features | Not frozen, because they do not change the theme. Marcos to confirm. Give to: Marcos |
| Repo for the scripts | marccent-theme `tools/`, or a new repo | A new repo, so the theme stays small. Give to: Marcos |
| Export fee and maintenance after the move | Free or fee; who maintains | Decide per contract (section 8). Give to: Marcos |

### Not verified (to confirm)

- Cloudflare IP range list (linked in section 1.2; not read).
- WP-CLI flags named in 6.3 and 6.4 on the server's version.
- Offload plugin name, R2 bucket layout and CDN domain: not known yet.
- cPanel minimums in 6.2.
- All sizing numbers in section 2 (estimates only).

### Sources

- Planning note from the project chat, 2026-12-09 (estimates and the path decision, as relayed by the coordinator).
- `docs/roles/devops.md` sections 3, 4, 8 and 13; `docs/SITE-BUILD.md` section 13; `docs/plans/hosting-options.md` section 7.
