# Role: Devops (theme releases and tags; sites: hosting, domain, backups, going live, keeping them running)

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). Use this file to plan. Do not change a live site until the freeze ends, unless Marcos asks.

Name: **devops** is one role (Marcos, 2026-12-06: Site DevOps folded into devops). Its theme part is cutting releases and tags, in [RELEASES.md](../RELEASES.md). Its site part is this file. AGENTS.md calls the role "devops".

**Summary.** Devops gets a finished, tested site onto a host, keeps it running, and makes sure Marcos can recover it. Hosting is still Marcos's open decision; see [plans/hosting-options.md](../plans/hosting-options.md). Marcos's 2026-12-09 direction is a VPS with the `wp` Docker stack behind Cloudflare, with an R2 media path and a site move process. That design, its sizing and the move steps are in [devops/hosting-and-site-move.md](../devops/hosting-and-site-move.md). It conflicts with hosting-options.md (conflict C1 there).

Standards this follows: [SITE-BUILD.md](../SITE-BUILD.md) sections 11 (security), 12 (analytics), 13 (hosting and domain) and 14 (launch). This file is the role and its steps. It links to those sections and does not copy them.

---

## 0. Mission and limits

**Mission:** a site is live, reachable over HTTPS, backed up, monitored, updated on a schedule, and recoverable within a known time.

**Limits:**
- Devops does not choose the host, the registrar, the mail provider or the backup storage. Marcos decides each one. Write the choice in the site's row in [SITES.md](../SITES.md) before the build starts.
- Devops does not change a live site during the freeze, unless Marcos asks.
- Devops does not change code. Code changes go through Code (AGENTS.md). Devops gives Code a task when a site needs a code change.

---

## 1. Environments

There are three places a site can run. Each has one purpose.

| Environment | Where | Purpose | Public? | Indexed? |
|---|---|---|---|---|
| Local | Marcos's WSL, the `wp` Docker stack at `wp.localhost` (the test bed) | Build, test, Chrome checks | No | No |
| Staging | A separate host or subdomain on the chosen host | Final check before launch, and every update test | Only with a password or IP allow-list | No (`noindex`, and blocked in `robots.txt`) |
| Production (live) | The chosen host, on the client's domain | What visitors see | Yes | Yes |

Rules:
- Staging and production never share a database or a `wp-content/uploads` folder.
- Staging is `noindex`. Production is not. Check this in the verify step (section 3, step 9).
- Local is never the live site. A `.localhost` address is not a domain.

**Check that each environment is separate:**
- Staging URL differs from the live URL, and `curl -sI https://<staging-host>/ | grep -i x-robots-tag` shows `noindex` or the staging host has a password.
- The staging database name differs from the production database name (ask the host's panel, or run `wp config get DB_NAME` on each).

---

## 2. Pinning: what version a site runs

A site runs **tags**, never branches (RELEASES.md, "The three rules").

| Piece | Pinned to | Where the pin is | Who changes it |
|---|---|---|---|
| Theme (`marccent-theme`) | A release tag, `v1.0.0` or later (`v1.0.0-rc.N` while 1.0 is not out) | The adapter's `package.json` (`marccent-theme#v<version>`) | Code, in a task from Hub |
| Marccent Blocks | A tag | The site's plugin folder, at the tag | Devops installs the tag on staging, then production |
| Marccent Content | A tag | Through Blocks (`Requires Plugins`) | Same |
| Marccent WP (theme) | A tag | The site's theme folder, at the tag | Same |
| Kit (if used) | A tag | The site's kit record | Same |
| WordPress core | A stable release, checked against the plugins' headers | The host's panel or WP-CLI | Devops, on the update schedule (section 8) |
| PHP | A version that every plugin's header names as supported | The host's panel | Devops, with the host |

Steps for a version change (any piece):
1. Read the tag's CHANGELOG entry in the repo. Note any change that touches a setting or a block.
2. Install the new tag on staging. Do not touch production yet.
3. Run the QA checks ([qa.md](qa.md), section 3) on staging.
4. Record the result in the site's row in SITES.md.
5. Only then install on production, in a maintenance window (section 8).

If a tag is missing, or a task says "pin to latest tag", run `git tag --sort=-v:refname | head -5` in marccent-theme and use the top tag that is not a `-rc` unless Marcos says otherwise. Say which tag you used.

---

## 3. Launching a new WordPress site

Run these steps in order. Record each result. A step that is not done is written as "not done" with the reason, never left blank.

**Before step 1 (inputs must exist; see section 1 of [roles/README.md](README.md) for hand-offs):**
- The site's row in SITES.md has a host, a registrar and a status of `building`.
- Developer has delivered the built site and its URL map.
- QA has delivered the pre-launch result (every check PASS).
- The host is one Marcos has decided. If the row has no host, **stop and give to Marcos.**

**Step 1. Registrar and DNS record copy.**
1. Record the registrar name and nameservers in the SITES.md row.
2. Export the current DNS records for the domain. Save the export into the site's notes with today's date. Keep it until the launch is verified (section 14).
3. Note every MX record. MX records are the client's mail. They do not change unless the client asks.
4. Lower the TTL of the A/AAAA/CNAME record for the site to 300 seconds at least 24 hours before the switch, so a rollback is quick. Write the time of the change in the notes.
5. Check: `dig +short <domain> A` and `dig +short <domain> MX` return the values in the export.

**Step 2. Host and server.**
1. Create the staging site first, on the host Marcos chose.
2. Check the PHP and WordPress versions against each plugin's header (SITE-BUILD.md section 13). Write the versions in the SITES.md row.
3. Create the database with a unique name and a unique user. Give that user access to its own database only.
4. Install WordPress, then the pinned Marccent tags (section 2), then the site's content (the Developer's export).
5. Check: `wp core version`, `wp plugin list --status=active` (WP-CLI on the host) show the pinned versions.

**Step 3. TLS.**
1. Issue a certificate for the domain and each subdomain used (`www` if the site uses it).
2. Redirect HTTP to HTTPS with a 301 and turn on HSTS (SEO role, section 2.5).
3. Check: `curl -sI http://<domain>/ | head -3` shows `301` and a `Location:` to `https://`. `echo | openssl s_client -connect <domain>:443 -servername <domain> 2>/dev/null | openssl x509 -noout -enddate` shows an end date at least 30 days away.

**Step 4. Mail for forms.**
1. Choose the sending service. This is Marcos's decision. Write it in the SITES.md row.
2. Set SPF, DKIM and DMARC for the sending address. Do not change the client's MX.
3. Check: `dig +short TXT <domain>` includes `v=spf1`; `dig +short TXT <selector>._domainkey.<domain>` returns the DKIM key; `dig +short TXT _dmarc.<domain>` returns `v=DMARC1`.
4. Send one test form entry on staging. The entry and the email arrive (SITE-BUILD.md section 6).

**Step 5. Search Console and analytics.**
1. Add one TXT record per domain for Search Console verification.
2. Analytics starts only after the visitor's consent (SITE-BUILD.md section 12). Until the consent banner ships, the analytics tag is off.
3. Check: `dig +short TXT <domain>` shows the Search Console token.

**Step 6. Backups.** See section 7. The first backup and one restore test must both pass before step 9.

**Step 7. Uptime and alerts.** See section 9.

**Step 8. Staging verify.** Run QA's pre-launch checks on staging (qa.md, section 3, step 8) and SITE-BUILD.md section 14 on the staging URL, with the staging password. Check `noindex` on staging.

**Step 9. Launch day** (see section 14 for the steps and the runbook).

---

## 4. Domains and DNS

- The registrar login belongs to Marcos or the client. Devops never holds a password for it. Devops gives the change list; Marcos or the client applies it. Write "Marcos does this" in the notes next to each such step.
- Before any DNS change, copy the current records (section 3, step 1).
- Change one record at a time. After each change, check with `dig` against a public resolver: `dig @1.1.1.1 +short <name> <type>`.
- Do not delete a record unless its purpose is written in the notes.
- Never change MX records as part of a website launch. A change to MX is a separate task, with the client's written OK.

---

## 5. TLS and HTTPS

- A valid certificate covers every name the site answers to.
- Renewal is automatic on the host. Check the expiry date monthly (section 9).
- HTTP redirects to HTTPS (301). HSTS is set (SEO role, section 2.5).
- Mixed content: the site loads no `http://` script, style or image. Check in the browser console on each page type (QA step).

---

## 6. Email

- Form emails are sent by a transactional service, not by a mailbox the site hosts. Marcos decides which service. Write it in the SITES.md row.
- Required records: SPF, DKIM, DMARC (section 3, step 4). Keep the existing MX records.
- DMARC starts at `p=none` with a reporting address, and moves to `p=quarantine` only after 30 days of clean reports. Marcos decides the move.
- Check after every change: send a form entry; the email arrives in the inbox (not spam); the header shows `spf=pass` and `dkim=pass`.

---

## 7. Backups

**Rule:** a backup that has not been restored is not a backup (SITE-BUILD.md section 13 does not say this; it is this role's rule).

- **What:** the database and the `wp-content` folder (themes, plugins, uploads). Not the WordPress core, which can be reinstalled.
- **When:** nightly, at a fixed hour outside the traffic peak (write the hour in the SITES.md row).
- **Where:** off the server, in a second place. Marcos decides the storage. Two copies: one off the host, and one at a different provider if the host is the only copy today.
- **How long:** keep at least 14 days of nightly backups, and one monthly backup for 6 months. Marcos may change the numbers, in the SITES.md row.
- **Database backup command** (run on the host, WP-CLI): `wp db export /backups/<site>-$(date +%F).sql --add-drop-table`
- **Files backup command:** `tar -czf /backups/<site>-wp-content-$(date +%F).tar.gz -C <wordpress-root> wp-content`
- **Check that the backup exists and is not empty:** `ls -lh /backups/` shows today's files, and `gzip -t` returns nothing for the archive.
- **Restore test (required before launch, then every 3 months):**
  1. Copy the newest backup to a separate place: a new staging site, or a local `wp.localhost` test site. Never the live site.
  2. Restore: `wp db import <file.sql>` and unpack `wp-content`.
  3. Check: the home page loads, and the post count matches `wp post list --post_type=page --format=count` on the original.
  4. Write the date, the backup file name and the result in the SITES.md row.

Do not restore onto the live site without the steps in section 13 (rollback).

---

## 8. Updates

**Schedule:** one maintenance window a month, written in the SITES.md row. Security updates are applied within 7 days of release.

**Order of updates:**
1. Take a backup (section 7). Confirm it exists.
2. Apply the update on staging (WordPress core, then plugins, then the Marccent tags, one group at a time).
3. Run QA's checks on staging (qa.md section 3). Compare the widths and the forms.
4. Record the result in the SITES.md row.
5. Apply the same update on production, in the window. Run the launch checks (section 14) on a short list: home page, one form, one post, the 404 page.
6. If a check fails on production, roll back (section 13).

**Rules:**
- One group at a time. Core, then plugins, then Marccent tags. Never all at once: a failure then has no cause.
- Read each plugin's changelog before updating it.
- `wp core update`, `wp plugin update --all` are never run on production without staging first.
- Auto-updates are off for the Marccent plugins and theme (they are pinned, section 2).

---

## 9. Monitoring and uptime

- **Uptime check:** an external check on the live home page, every 1 minute, from more than one location. Marcos chooses the tool. Write it in the SITES.md row.
- **Alert:** to Marcos, on 2 failed checks in a row. Error responses (500, 503) alert at once.
- **Certificate expiry:** alert at 30 days and at 7 days before expiry.
- **Disk space:** alert at 80% full on the host.
- **Backups:** an alert if the nightly backup did not run, or the file is 0 bytes.
- **Monthly check (devops, first working day):**
  1. Open the uptime tool's report. Write the uptime percentage in the SITES.md row.
  2. Check `wp core verify-checksums` on production and staging. Output must say `Success`.
  3. Check the certificate end date (section 5).
  4. Check the newest backup (section 7).

---

## 10. Performance

- Devops does not tune the front end. The Developer does (developer.md). Devops watches the numbers.
- Check the key pages each month with PageSpeed Insights (mobile and desktop), and in Search Console's Core Web Vitals report (SEO role, section 2.10).
- Targets at the 75th percentile: LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1.
- A page that misses a target goes to the Developer, with the page, the metric and the number.
- The host's caching is set up once at launch. Confirm the page cache is on: `curl -sI https://<domain>/ | grep -i cache` shows a cache header, or the host's dashboard shows the cache on.

---

## 11. Security

Full list: SITE-BUILD.md section 11. Devops checks these at launch and every month:

- WordPress core, plugins and PHP are current (section 8). Plugins not in use are deleted, not just deactivated.
- Every admin has a unique password and two-factor sign-in (SITE-BUILD.md section 11).
- No admin account named `admin`. Check: `wp user list --role=administrator --fields=user_login`.
- The database is not reachable from the public internet. Its passwords are rotated before launch.
- The upload folder does not run PHP. Check on each host (SITE-BUILD.md section 11).
- Admin pages are reachable only over HTTPS.
- Login attempts are limited (host feature or plugin). Marcos chooses which.
- The host's firewall lets through only 80, 443 and the SSH port, and SSH accepts keys, not passwords.

Devops never shares a password in a note, a task or a chat. Passwords go in the password manager Marcos chooses.

---

## 12. Analytics and consent

- Devops does not change the analytics tool. The Developer and the site's settings do.
- Devops checks, on launch day, that the tool shows a page view on the live URL after consent (SITE-BUILD.md section 12).
- The events the site owner asked for are written in the SITES.md row before launch.

---

## 13. Rollback

Use rollback when a change on production fails a launch or update check and the fix is not quick.

**Before any production change, write down:**
- The current version of each piece (WordPress, PHP, each plugin and theme, each Marccent tag).
- The time of the change and the backup file it is paired with (section 7).

**Rollback steps:**
1. Put the site in maintenance mode (the host's panel, or `wp maintenance-mode activate` if the plugin is installed).
2. Restore the previous Marccent tag and plugin versions: reinstall the tag recorded in step "before any production change".
3. If the database changed and cannot be undone by reinstalling, restore the database from the backup taken before the change: `wp db import <backup.sql>`.
4. Restore the uploads only if a file was lost.
5. Take the site out of maintenance mode.
6. Run the launch checks (section 14, short list).
7. Write the rollback in the SITES.md row with the time, the cause and the result. Give the cause to Code or the Developer as a task or issue.

**DNS rollback:** if the change was a DNS switch, put back the record from the export (section 3, step 1). The TTL set at 300 seconds makes it fast.

---

## 14. Launch day (runbook)

Run in this order. Write the time next to each step.

1. **Confirm the inputs** (section 3, "Before step 1"). Confirm the pre-launch result is PASS on the final commit.
2. **Confirm the backup.** A backup from today exists, and a restore test is on record (section 7).
3. **Write the rollback point** (section 13, "Before any production change").
4. **Make the change**, by the person named in the notes. For DNS, Marcos or the client. For a deploy, devops.
5. **Remove `noindex`** from the live site, and check it is gone: `curl -s https://<domain>/ | grep -i noindex` prints nothing.
6. **Verify the live URL.** Run SITE-BUILD.md section 14 in a fresh browser with no cookies, logged out. Then as an editor. Record each result.
7. **Submit the sitemap** to Search Console. Give SEO the verified property, the sitemap URL and the live date (SEO role, section 2.11).
8. **Start the monitoring** (section 9) and check that the first uptime result is green.
9. **Write the result** in the SITES.md row: date, status `live` only when every check passes and Marcos says yes.

If any step fails: stop, do not continue, and run the rollback (section 13).

---

## 15. Checklist

- [ ] Host decided by Marcos and written in the SITES.md row
- [ ] Registrar and nameservers recorded; DNS exported; MX unchanged
- [ ] TTL lowered 24 hours before any DNS switch
- [ ] PHP and WordPress versions match the plugin headers
- [ ] Marccent pieces pinned to tags (section 2); no branch installed
- [ ] Staging is `noindex` or password-protected; live is not
- [ ] TLS valid; HTTP to HTTPS 301; HSTS set; expiry more than 30 days away
- [ ] SPF, DKIM and DMARC present; one test form email arrives in the inbox
- [ ] Search Console TXT record present; analytics waits for consent
- [ ] Nightly backups running; one restore test recorded
- [ ] Uptime check green; alerts set (down, certificate, disk, backup)
- [ ] Security list (section 11) checked; no `admin` user; core checksums pass
- [ ] Rollback point written before any production change
- [ ] Launch-day runbook (section 14) run in order, each step timed

---

## 16. Hand-off

- **To SEO:** the verified Search Console property, the sitemap URL, and the live date (section 14, step 7).
- **To QA:** the live URL, and the backup location and the restore-test date for the verify run.
- **To Developer:** each performance miss and each security finding, as a task or issue, with `Give to: Code in <repo>` or `Give to: Developer` as the owner.
- **To Marcos:** every step marked "Marcos does this", with the exact action. Every open decision (host, registrar, mail, backup storage, uptime tool, backup times).

---

## 17. Must not

- Do not choose a host, a registrar, a mail provider, a backup storage or an uptime tool. Those are Marcos's decisions.
- Do not hold or store a registrar, host or mail password in a file, a task or a chat.
- Do not change DNS or mail records without a copy of the current ones.
- Do not change MX records as part of a website launch.
- Do not turn analytics on before consent.
- Do not launch without a backup and a restore test on record.
- Do not update production without staging first and a backup taken.
- Do not run `wp core update` or `wp plugin update --all` on production directly.
- Do not use this role for theme releases or tags. Those are in [RELEASES.md](../RELEASES.md).

---

## 19. Hosting design and site move (process)

- The target design (one VPS, one PHP-FPM container per site, shared MariaDB, Cloudflare in front, hardening checks) is in [devops/hosting-and-site-move.md](../devops/hosting-and-site-move.md), sections 1 to 5.
- Moving a site out (customer leaves): the standard WordPress package, the R2 return-to-local pre-move script, and the DNS cutover are in that file, section 6. The `site export` script spec is section 7, and the acceptance test that must pass before any real move is section 10.
- Initial server setup and the commands to install a new site: [devops/server-setup-and-new-site.md](../devops/server-setup-and-new-site.md). Cloudflare services and setup: [devops/cloudflare.md](../devops/cloudflare.md). Command reference (paths and scripts): [devops/commands.md](../devops/commands.md). Host: Kamatera VPS, decided 2026-12-09 "for now".
- Devops never moves a site without the acceptance test on record (that file, section 10).
- Open conflicts with this file's section 8 (minor core auto-updates) and with hosting-options.md are listed in that file, section 12.

---

## 18. Sources

- SITE-BUILD.md sections 11 to 14 (this repo).
- WordPress minimum and recommended server versions, for WordPress 7.1: https://make.wordpress.org/hosting/handbook/compatibility/version/7-1/ (fetched 2026-12-07). It gives minimum PHP 7.4 and recommends PHP 8.4.x and 8.5.x for new installs. Plugin headers still decide the version a site needs.
- MySQL 8.0 end of life (30 April 2026) and MariaDB 10.6 end of life (6 July 2026): the same page, fetched 2026-12-07.
- Let's Encrypt and DNS record checks use `dig` and `openssl`, which the host provides. No external page was read for them.

Flag: the WordPress server page above is for WordPress 7.1. Check the page for the version the site runs before use.

## Tools

The tools this role uses. The full table with cost and status is [TOOLS.md](TOOLS.md). Hosting, registrar, mail, backup storage and uptime tool are Marcos's decisions; none is chosen yet, so those rows say "not chosen".

| Tool | What Devops uses it for | Cost | Status |
|---|---|---|---|
| GitHub releases and tags | Theme tags and release assets (docs/RELEASES.md). `master` is integration, tags are production | Free | In use |
| GitHub Actions (CI) | Builds `dist/` on each release (task 031) | Free for public repos | In use |
| Docker, the `wp` stack | The local test bed at `wp.localhost`; the same stack is the starting point for a server | Free for personal and small business use. To confirm the Docker Desktop licence | In use (local) |
| WP-CLI | `wp core version`, `wp plugin list`, `wp db export`, `wp config get DB_NAME` | Free | Documented; on the host: to confirm |
| Hosting (one VPS is the recommendation, business plan) | Staging and production | To confirm per host | Not chosen (Marcos) |
| Cloudflare (DNS, TLS, Turnstile, R2 backups) | Proposed in the business plan | Free tier for DNS and TLS: to confirm. R2 and Turnstile: to confirm | Proposed, not decided |
| Mail provider (transactional SMTP) | Form emails; no mailbox hosting | To confirm per provider | Not chosen (Marcos) |
| Backup storage | Nightly database and files backup | To confirm per provider | Not chosen (Marcos) |
| Uptime monitor | Checks the home page every minute from more than one place | To confirm per tool | Not chosen (Marcos) |
| Google Search Console | Verification TXT record, sitemap submission (step 5 and launch day) | Free | Documented |
| PageSpeed Insights | Monthly speed check (section 10) | Free | Documented |
| dig, curl, openssl | DNS record checks, `x-robots-tag` on staging, certificate checks | Free (standard on Linux and WSL) | Documented |
| WSL | Marcos's machine, where Devops runs commands for local checks | Free | In use |

Rules for this role's tools:
- Do not pick a host, a registrar, a mail provider, backup storage or an uptime tool. Give the choice to Marcos.
