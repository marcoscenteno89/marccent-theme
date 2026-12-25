# Building a site: new or cloned

The steps to put a site on the Marccent stack, from nothing or from a site already on the web. Every site follows the
same eight steps; only step 4 differs between the two paths. The rules for the content itself (Loops for repeated
things, one source per fact, SEO/AEO) are in [content-rules.md](../site-template/content-rules.md) and RULES.md (in the wp repo, docs/RULES.md); this file is the process.

The reference site is **rc-imp** (`sites/rc-imp/content`): when in doubt, do what it does.

```
1. Name it          → the site key, the domain, the client's facts
(WordPress only) 2. Infrastructure   → database, .env, docker-compose.yml, Caddyfile, bin/seed, email (Brevo)
3. Content folder   → each adapter's content folder: its path, files and styling (the step lists them)
4a. New site        → the discovery questions, then write
4b. Clone           → inventory, capture, extract, media, rebuild, redirects
(WordPress only) 5. Build and import → npm run serialize, bin/seed
(WordPress only) 6. Settings         → Site content (Business, hours, Locations…), Marccent theme (tracking, consent), forms, JSON sync
7. QA               → the checklist, every item, every time
(WordPress only) 8. Commit           → content as code, settings as JSON
```

(WordPress only) Commands run from the wp repo's root unless a step says otherwise. Everything runs on Docker
Desktop's engine, Caddy on port 80.

---

## 1. Name it

Fill this in before touching anything; every later step uses it.

| What | Rule | Example |
|---|---|---|
| Site key | lowercase, letters, numbers and dashes; the DB name, DB user, WP admin user, compose service and container name | `acme-roofing` |
| Env prefix | the key in capitals, dashes as underscores | `ACME_ROOFING` |
| Local address | `http://<key>.localhost` | `http://acme-roofing.localhost` |
| Live domain | the client's | `acmeroofing.com` |
| Path | **new** or **clone** (and for a clone: is the source WordPress we can log into?) | clone, not WordPress |

Confirm with the client (also in README.md, "Business rules"): show a street address or only the city; any claim
(years in business, "best in…") they can prove; brand colors; who edits the site afterwards.

**A clone only of a site the client owns or has the rights to.** Their words and photos, rewritten where needed; never
another business's.

## 2. Infrastructure

(WordPress only) This section is for the WordPress adapter.

### 2.1 Database

(WordPress only) On the MySQL server (`DB_HOST` in `.env`), as an administrator:

(WordPress only) The commands and code in this block are the WordPress adapter's.
```sql
CREATE DATABASE `acme-roofing` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'acme-roofing'@'%' IDENTIFIED BY '<a long random password>';
GRANT ALL PRIVILEGES ON `acme-roofing`.* TO 'acme-roofing'@'%';
FLUSH PRIVILEGES;
```

### 2.2 `.env` and `.env.example`

(WordPress only) `.env` (not in git), three lines:

(WordPress only) The commands and code in this block are the WordPress adapter's.
```
ACME_ROOFING_DB_PASSWORD=<the password above>
ACME_ROOFING_ADMIN_PASSWORD=<the WP admin password>
ACME_ROOFING_BREVO_KEY=<the site's Brevo API key, 2.6; empty until it has one>
```

(WordPress only) `.env.example` (in git): the same three names, empty, under "Per-site MySQL users".

(WordPress only) No `PROXY_PORT`: Caddy is on port 80.

(WordPress only) **Bitwarden** (optional, the free plan): generate the passwords there and save them as the source of truth, `.env`
being only a copy. One folder per client (`acme-roofing`) holding:

- (WordPress only) `acme-roofing — database`: user `acme-roofing`, the DB password, the host.
- (WordPress only) `acme-roofing — WordPress admin`: user `acme-roofing`, the admin password, the site's address (and the live one
  later), so the browser extension fills it in.
- (WordPress only) `acme-roofing — keys`: a secure note with the Brevo key, the Sentry DSN, Turnstile and Maps keys as each is made.
- (WordPress only) `acme-roofing — client`: the domain registrar, DNS (Cloudflare) and Google Business Profile logins or who holds them.

(WordPress only) From WSL, with the `bw` CLI unlocked: `bw get password "acme-roofing — database"`.

### 2.3 `docker-compose.yml`

(WordPress only) A service per site, copied from `rc-imp`, the key in four places:

(WordPress only) The commands and code in this block are the WordPress adapter's.
```yaml
  acme-roofing:
    <<: *wordpress
    container_name: acme-roofing
    volumes:
      - *themes
      - *plugins
      - *htaccess
      - ./sites/acme-roofing/uploads:/var/www/html/wp-content/uploads
    environment:
      <<: *wp-env
      WORDPRESS_DB_NAME: acme-roofing
      WORDPRESS_DB_USER: acme-roofing
      WORDPRESS_DB_PASSWORD: ${ACME_ROOFING_DB_PASSWORD}
      BREVO_API_KEY: ${ACME_ROOFING_BREVO_KEY}
      MAIL_FROM: website@acmeroofing.com
      MAIL_FROM_NAME: Acme Roofing
```

(WordPress only) Add the address to the list in the file's header comment.

### 2.4 `Caddyfile`

(WordPress only) The commands and code in this block are the WordPress adapter's.
```
http://acme-roofing.localhost {
	reverse_proxy acme-roofing:80
}
```

### 2.5 Start it and install WordPress

(WordPress only) The commands and code in this block are the WordPress adapter's.
```sh
docker compose up -d acme-roofing
docker compose up -d --force-recreate proxy     # Caddy reads the new route
bin/seed acme-roofing "Acme Roofing"
```

(WordPress only) `bin/seed` installs WordPress (admin user = the key, password = `<PREFIX>_ADMIN_PASSWORD`), activates the Marccent theme
and the three plugins, sets pretty permalinks, and imports the content once it's built (step 5). Safe to run again.

(WordPress only) Check: `http://acme-roofing.localhost` shows the empty Marccent site, `/wp-admin/` logs in.

### 2.6 Email (Brevo)

(WordPress only) Forms send with `wp_mail()`, and the container has no mail server, so every site sends through **Brevo** (free:
300 emails a day). One Brevo account (Marccent's) for every site, **one API key per site**: a leaked or handed-off
site's key is revoked without touching the others, and Brevo's log shows which site sent what. The 300 a day is
shared by every site on the account; a client who outgrows it (newsletters, a busy form) gets their own Brevo
account and only their key changes.

(WordPress only) Or, without touching `.env` or wp-config: paste the key and the "Send from" address in **Appearance → Marccent
settings → Email (Brevo)**; Marccent Blocks hands them to WP Mail SMTP (a key in wp-config wins). Either way, the plugin
has to be installed (step 1).

(WordPress only) **Once, for all sites** (skip if already done):

1. (WordPress only) The **WP Mail SMTP** plugin in the shared plugins folder: `docker compose exec -u www-data rc-imp wp plugin install wp-mail-smtp`.
2. (WordPress only) In `docker-compose.yml`, under `x-wordpress` → `WORDPRESS_CONFIG_EXTRA`, so a site with a key sends through Brevo
   and the key never reaches the database or its exports:

(WordPress only)    ```php
   if (getenv('BREVO_API_KEY')) {
     define('WPMS_ON', true);
     define('WPMS_MAILER', 'sendinblue');
     define('WPMS_SENDINBLUE_API_KEY', getenv('BREVO_API_KEY'));
     define('WPMS_MAIL_FROM', getenv('MAIL_FROM'));
     define('WPMS_MAIL_FROM_FORCE', true);
     define('WPMS_MAIL_FROM_NAME', getenv('MAIL_FROM_NAME'));
     define('WPMS_MAIL_FROM_NAME_FORCE', true);
   }
   ```

(WordPress only) **Per site:**

1. (WordPress only) Brevo → Senders, Domains & Dedicated IPs → **Domains**: add the client's domain and put the records Brevo gives
   (DKIM, the Brevo code, DMARC) in its DNS; add Brevo to the SPF record (`include:spf.brevo.com`), never a second
   SPF record. Until the domain is theirs or its DNS is reachable, send from a verified Marccent address.
2. (WordPress only) Brevo → SMTP & API → **API keys**: generate one named after the site key (`acme-roofing`); it's shown once, so save it
   in the site's Bitwarden keys note right away.
3. (WordPress only) The key into `.env` (`ACME_ROOFING_BREVO_KEY`), `MAIL_FROM` / `MAIL_FROM_NAME` in the site's service (2.3), then:

(WordPress only)    ```sh
   docker compose up -d acme-roofing                # reads the new env
   docker compose exec -u www-data acme-roofing wp plugin activate wp-mail-smtp
   ```

4. (WordPress only) WP Mail SMTP → Tools → **Email Test**: it arrives, from the right address, not in spam.

(WordPress only) `MAIL_FROM` is an address on the client's domain (`website@`, `no-reply@`), never Gmail: Brevo only sends from
authenticated domains or verified senders. Replies still go to the visitor (the form sets Reply-To).

## 3. Content folder

Every adapter says here where a site's content goes. For each one: the folder or file it reads, which files are required and which are optional, and where the site's own styling is kept. An adapter with no content folder is listed with "none".

**Styling, for every adapter.** A site's look comes from the theme: its colors, type and spacing are the theme's tokens and settings, and its layout is the theme's classes and components. The site's own styling is not in the adapter's code, not in a stylesheet the site adds, and not in a copied component. A look the theme can't make is a marccent-theme issue labeled `ticket` and with the project's label, and the site waits for it. (WordPress only) The WordPress adapters keep a site's own CSS in `sites/<key>/content/site.css`, see below.

Adapters:

- **marccent-blocks, Marccent Content and marccent-wp** (WordPress): (WordPress only) the content folder is `sites/<key>/content/` in the wp repo, with the files in the table below. The four files the template says every site has: `spec.js` (Marccent Blocks' serializer reads it, step 5), `business.json`, `types.json` and `import.php`. The others in the table are optional for a site that doesn't use their data: `services.js`, `cities.js`, `gallery.js`, `media.json`, `alts.json`, `embeds.json`. `site.css` is the site's own look, if it has one, saved as its Additional CSS by `import.php`.
- **marccent-patterns**: none. Its `patterns/` folder is the look-only patterns every output builds from; a site has no content folder.
- **marccent-kits**: none for a site. A kit is one folder in the marccent-kits repo, `kits/<name>/`, with `kit.cjs` and `content.json` (`template/` is the starting point). It is built to `dist/<name>.json`, the file imported with Tools → Marccent export (WordPress only). Which parts of a kit are required is not stated in marccent-theme's `docs/KITS.md`.
- **marccent-html** (plain HTML, the marccent-html repo): one file, `lib/content.js`, holds all of a site's copy; its pages import their part. Required: `lib/content.js`. Optional: none. There is no `sites/<key>/` folder.

(WordPress only) The rest of this section is for the WordPress adapters.

(WordPress only) Every site's content is code in `sites/<key>/content/` (in git); its uploads in `sites/<key>/uploads/` (not in git).
(WordPress only) Start by copying rc-imp's folder and emptying it of rc-imp:

(WordPress only) The commands and code in this block are the WordPress adapter's.
```sh
cp -r sites/rc-imp/content sites/acme-roofing/content
rm -rf sites/acme-roofing/content/build
```

| (WordPress only) File | What it holds | Edit |
|---|---|---|
| (WordPress only) `business.json` | the business groups' values (Site content → Business, Services, Regions, Call bar…; the groups are `types.json`'s) | replace every value |
| (WordPress only) `types.json` | field groups and post types (Marccent Content: the City and Entry types, the Business groups with their schema mapping and Opening hours) | keep only the groups and types this site needs |
| (WordPress only) `spec.js` | every page as blocks, each page's title, description and FAQ, the header and footer | rewrite the pages; keep the helpers |
| (WordPress only) `services.js`, `cities.js` | the services and service areas, as data (one object each) | replace, or delete with the code that uses them |
| (WordPress only) `gallery.js` | the gallery's photos (file, caption, service) | replace or delete |
| (WordPress only) `media.json` | the uploaded files, by path: `{ "2026/11/roof.webp": { "id", "url", "width", "height" } }` | regenerate (4b.4) |
| (WordPress only) `alts.json` | each image's description, by file name | write one per image |
| (WordPress only) `embeds.json` | HTML that isn't a block (a map iframe) | replace |
| (WordPress only) `import.php` | puts it all on the site | change only what the site's data needs |

(WordPress only) Rules that don't change from site to site (README.md has the reasons):

- (WordPress only) Repeated things are **Loops**: a repeating field group (`types.json`, rows on one page) when the items don't need a
  page each; a post type only when they do.
- (WordPress only) A fact is written once (the phone in `business.json`, read everywhere).
- (marccent-wp only) Sections start from the theme's patterns' structure (hero, services, why us, gallery, FAQ, CTA, contact, locations).

## 4a. A new site

Get these from the client, in this order, into the files above. Nothing is invented: a missing answer is a question
back to the client, not a placeholder that ships.

1. (WordPress only) **The business** (`business.json`): legal and common names, what it is in a phrase ("Roofing contractor"), the
   schema.org type, phone, email, city, state, service area in one line, profiles (Google, Facebook…), specialties.
2. (WordPress only) **Services** (`services.js`): each one's name, a one-line summary, what it covers, and for its own page: who it's
   for, the process, materials or options, price range if they share one, 4–6 real questions customers ask.
3. (WordPress only) **Areas** (`cities.js`), only if they serve several towns: each town's name, county, state, lat/lng, and two or three
   local facts (neighborhoods, ground, weather, permits) so no two pages read alike.
4. **Proof**: photos of real jobs (with what and where each one is), reviews they can quote, licenses, insurance.
5. **Hours** and the days that differ; **locations** if there's more than one place customers visit.
6. **Brand**: logo, the two colors (darkened if needed to pass contrast), a design style.
7. **Tracking**: Google Tag Manager or Analytics IDs, Ads, Meta pixel; whether they serve EU/UK visitors (consent).
8. **Forms**: what a quote request asks, where entries are emailed, any CRM webhook.

Then the pages (README.md, "Pages a local-business site has"): home, services and one per service, service areas and
one per town, gallery, about, contact, privacy policy.

## 4b. Cloning a site from the web

Rebuild it on the stack; never copy its markup (an Elementor, Wix or Squarespace page's HTML) into blocks. What carries
over is its words, its pictures, its facts and its addresses.

Keep everything captured from the old site in `sites/<key>/uploads/_source/` (not in git, not served as content).

### 4b.1 Inventory: every address

1. Read the old site's `/sitemap.xml` (or `/sitemap_index.xml`, `/wp-sitemap.xml`); if it has none, crawl it from the
   home page, following its own links.
2. Add the addresses search engines know: Google `site:olddomain.com`, and Search Console's pages report if the client
   gives access.
3. Write `_source/urls.csv`, one row per old address:

   ```
   old_url,status,title,new_url,action
   /roof-repair.html,200,Roof Repair | Acme,/services/roof-repair/,rebuild
   /blog/2019/hail,200,Hail damage,/services/storm-damage/,merge
   /old-promo,200,Spring promo,,gone
   ```

   `action`: **rebuild** (a page of its own), **merge** (its content goes into another page), **gone** (410).

### 4b.2 Capture each page

For each old address, into `_source/pages/<slug>/`:

- `page.html`: the page as served (`curl -sL <url>`).
- `page.png`: a full-page screenshot (Playwright), to compare the rebuild against.
- `text.md`: its words, in reading order: headings, paragraphs, lists, button labels, its title and meta description.

### 4b.3 Extract the facts

From the captures into the content files (4a's list is the checklist):

- (WordPress only) Name, phone, email, address or city, hours → `business.json` (Site content → Business).
- (WordPress only) Services and their descriptions → `services.js`; towns → `cities.js`.
- (WordPress only) Questions and answers already on the site → each page's FAQ in `spec.js`.
- (WordPress only) Reviews and testimonials → a repeating field group (quote, name, town, rating), never typed into a page.
- (WordPress only) Forms: their fields and where they send → the Form block's fields, its email or webhook.
- (marccent-wp only) Tracking IDs (GTM-…, G-…, AW-…, the pixel's ID) from the old pages' source → Appearance → Marccent theme → Tracking and cookies.
- (WordPress only) Embeds (a map, a video) → `embeds.json` or the matching block.

Rewrite as you go: fix spelling, cut filler, make the first paragraph of each page answer what, who and where.
Keep every fact the old page had unless the client says it's wrong.

### 4b.4 Media

(WordPress only) This section is for the WordPress adapter.

1. (WordPress only) Download every image the pages use, at its largest size (the original, not a thumbnail: drop `-300x200`,
   `?w=`, `/resize/` parts of the address), into `_source/media/`.
2. (WordPress only) Skip stock photos the client has no license for, and logos of other businesses.
3. (WordPress only) Convert to WebP at most 2000 px wide; name each file for what it shows (`metal-roof-boise.webp`).
4. (WordPress only) Put them in the site's media library:

(WordPress only)    ```sh
   bin/seed acme-roofing                                    # only if not run yet
   # wp media import, beside the container (bin/seed's way), the files mounted at /media:
   c=$(docker compose ps -q acme-roofing)
   docker run --rm -i --user 33:33 --volumes-from $c --network container:$c \
     --env-file <(docker inspect --format '{{range .Config.Env}}{{println .}}{{end}}' $c | grep '^WORDPRESS_' | grep -v CONFIG_EXTRA) \
     -v $PWD/sites/acme-roofing/uploads/_source/media:/media wordpress:cli \
     wp media import '/media/*.webp' --porcelain
   ```

5. (WordPress only) Write `media.json` from the library (path → id, url, width, height) and an `alts.json` line per image: what it
   shows and where, never "image" or the file name.

(WordPress only) **A WordPress source we can log into** can skip 4b.2 to 4b.4's downloading: a database dump and the uploads folder
(`wp db export`, the `wp-content/uploads` folder) give every page's text and every original image. Import the uploads,
then rebuild the pages in `spec.js` as above; don't keep the old theme's or page builder's markup.

### 4b.5 Rebuild the pages

(WordPress only) In `spec.js`, page by page, from `text.md` and the screenshot:

- Same page, same address where the old one was good (`/services/roof-repair/`); a better address where it wasn't,
  with a redirect (4b.6).
- (WordPress only) Its sections from the patterns' structure: hero, then what it says, then proof, then questions, then a call to
  action.
- (WordPress only) Repeated items (services, reviews, photos, team, offices) as Loops over pages or field-group rows.
- Each page's title (≤ 65 characters) and description (≤ 160): the old ones, improved, never dropped.

### 4b.6 Redirects

(WordPress only) This section is for the WordPress adapter.

(WordPress only) Every row of `urls.csv` whose old address isn't the new one gets a redirect, before launch:

- (WordPress only) **rebuild** or **merge** → 301 to its new address; whole old folders with a wildcard (`/blog/*` → `/news/*`).
- (WordPress only) **gone** → 410.

(WordPress only) Enter them in Rank Math → Redirections (it imports a CSV of old and new addresses in one go). Check
each old address answers 301 to the right page or 410: no old address may end on a 404.

## 5. Build and import

(WordPress only) This section is for the WordPress adapter.

(WordPress only) The commands and code in this block are the WordPress adapter's.
```sh
cd wp-content/plugins/marccent-blocks
MARCCENT_SPEC=$PWD/../../../sites/acme-roofing/content/spec.js \
MARCCENT_OUT=$PWD/../../../sites/acme-roofing/content/build/content.json npm run serialize
cd ../../..
bin/seed acme-roofing
```

(WordPress only) The serializer fails on any block the editor would call invalid; fix the spec until it passes. It also warns about
titles and descriptions that are too long.

(WordPress only) Content changes go into `sites/<key>/content` and are imported again; an edit made only in wp-admin is overwritten
by the next import. Settings (step 6) are the opposite: they live in the database.

## 6. Settings (in wp-admin)

(WordPress only) This section is for the WordPress adapter.

| (WordPress only) Where | What |
|---|---|
| (WordPress only) Site content | Business (details, hours), Closed days, Locations; the Maps key is Appearance → Marccent settings |
| (WordPress only) Rank Math | set up by `bin/seed`; check Titles & Meta (the separator, the brand) and that Schema and Local SEO stay off |
| (marccent-wp only) Appearance → Marccent theme → Tracking and cookies: Tracking codes | the client's tags, in the right place (head, after body, before body end) |
| (marccent-wp only) Appearance → Marccent theme → Tracking and cookies: Cookie consent | on whenever there's Analytics, Ads or a pixel; "Hold the tracking codes" for non-Google tags |
| (WordPress only) Settings → Marccent forms | Turnstile keys (spam protection) |
| (WordPress only) WP Mail SMTP | shows "constants" for every setting (from 2.6); Tools → Email Test arrives |
| (WordPress only) Each Form block | where entries are emailed; the webhook if they use a CRM |
| (WordPress only) Fields → Field groups | only if the site needs more than `types.json` gave it |
| (WordPress only) Tools → Marccent export | turn on JSON sync, then download an export |
| (WordPress only) Appearance → Editor | logo, site icon |
| (WordPress only) Appearance → Menus | the Primary menu as the client wants it (import.php seeds it) |
| (marccent-wp only) Appearance → Marccent theme | the design style and palette, light or dark, the default hover, what visitors may change; `bin/contrast` after |

(WordPress only) Footer: a `#cookie-settings` link when consent is on, and the privacy policy.

## 7. QA checklist

Every item, on every site, before it's called done:

**Pages**
- [ ] (WordPress only) Every address in `/sitemap_index.xml` (Rank Math's) answers 200, with no PHP warnings, no `{{ }}` left, no "Nothing here yet."
      where something should be.
- [ ] (WordPress only) Every page opens in the editor with no invalid block.
- [ ] (WordPress only) Phone, email and city are the same everywhere (they come from Site content → Business, shown with `{{ business.phone }}` tokens).
- [ ] Phone (390 px), tablet and desktop widths: nothing overflows, menus open, buttons reachable.

**Search and answer engines**
- [ ] Every page has its own title (≤ 65) and description (≤ 160) and one H1.
- [ ] (WordPress only) One `application/ld+json` per page, Marccent Content's (Rank Math's Schema module off); one title, description and canonical.
- [ ] JSON-LD passes Google's Rich Results Test (business, services, FAQ, breadcrumbs, hours).
- [ ] (WordPress only) `/llms.txt` and `/robots.txt` read right; the sitemap lists only real pages.
- [ ] Every image has a real alt; no image over 300 KB.
- [ ] (WordPress only) `bin/contrast <site>` passes on every page (exit 0), and `bin/contrast --dark <site>` too when visitors can
      switch modes; text over photos and gradients checked by eye.
- [ ] (WordPress only) No `core/html` block or hand-built markup except RULES.md B6's named exceptions; repeated items are Loops.

**Clone only**
- [ ] Every old address in `urls.csv` answers 301 to its page or 410; none 404.
- [ ] Nothing the old site said is lost (each `text.md` checked against its new page).
- [ ] (WordPress only) Rank Math's 404 Monitor is empty after clicking through the old site's menus.

**Working parts**
- [ ] (WordPress only) Each form sends: the entry is under Forms → Entries, the email arrives, the webhook fires.
- [ ] (WordPress only) Email lands in the inbox, not spam, from `MAIL_FROM`; Brevo's log shows it; mail-tester.com scores 9+.
- [ ] (WordPress only) The consent banner shows once; Accept and No thanks both stick; tags wait for consent.
- [ ] (WordPress only) `[open_now]` and the hours are right for today.

## 8. Commit

(WordPress only) This section is for the WordPress adapter.

(WordPress only) The commands and code in this block are the WordPress adapter's.
```sh
git add docker-compose.yml Caddyfile .env.example sites/acme-roofing/content
git commit -m "acme-roofing: <new site | cloned from olddomain.com>"
```

(WordPress only) Not in git: `.env`, `sites/<key>/uploads` (media, `_source`), `sites/<key>/content/build`. With JSON sync on, the
settings' files are in `sites/<key>/uploads/marccent-json/` (or `MARCCENT_JSON_DIR`); keep the latest Marccent export
with the client's files too.

## Monitoring

A live site is watched, not checked by hand. Free tiers cover a small agency; the alerts go to the Marccent email and
the phone apps.

**Once, for the server:**

| Tool | What it catches | Setup |
|---|---|---|
| UptimeRobot (free: 50 monitors, 5 min) | a site down, an HTTPS certificate about to expire | an HTTP monitor per site + an SSL monitor; a public status page for clients |
| Sentry (free: 5k errors a month) | PHP fatals, warnings, JavaScript errors, with the page and stack trace | one Sentry project per site; its GitHub integration opens issues |
| The VPS's own graphs and alerts (Hetzner, DigitalOcean) | CPU, memory, disk filling up | alert at 80 % disk; a full disk is what takes small servers down |
| Backups (R2 or B2) + a heartbeat | the nightly database and uploads dump not running | the backup script pings an UptimeRobot heartbeat monitor when it ends |

**Per site, before go-live:**

1. (WordPress only) `WORDPRESS_DEBUG` off for the live service (errors go to Sentry and the log, never on the page).
2. (WordPress only) The **WP Sentry Integration** plugin, its DSN from the environment like the Brevo key (`<KEY>_SENTRY_DSN` in
   `.env`, `WP_SENTRY_PHP_DSN` / `WP_SENTRY_BROWSER_DSN` defined in `WORDPRESS_CONFIG_EXTRA`, `WP_SENTRY_ENV` set
   to `production`), or the DSN in **Appearance → Marccent settings → Errors (Sentry)**, which Marccent Blocks hands to
   the plugin (the environment type as `WP_SENTRY_ENV`).
3. UptimeRobot: the home page and one page that hits the database (a city or service page), keyword check on the
   business name so a blank or error page counts as down.
4. (WordPress only) Failed email: WP Mail SMTP's email log on (failures only), Brevo's bounce log checked weekly.
5. (WordPress only) Search Console: email alerts on (coverage errors, manual actions, security issues); Rank Math's 404 Monitor
   checked weekly the first month.
6. (WordPress only) Site Health (Tools → Site Health) with no critical items.

**When an alert fires:** it becomes a GitHub issue labelled with the site key (Sentry does it; uptime and the rest
by hand), so every incident has a record and a fix commit (`Fixes #n`).

## When it goes live

- [ ] (WordPress only) Bitwarden (if used): the live address on the WordPress admin entry, the client's logins complete.
- [ ] Monitoring (above): UptimeRobot monitors green, a test error reaches Sentry, debug off, Search Console alerts on.
- [ ] (WordPress only) Brevo shows the domain authenticated (DKIM, DMARC, SPF includes Brevo); `MAIL_FROM` on that domain; a test
      email from the live site arrives.
- [ ] (WordPress only) The domain's DNS, HTTPS, and the site's address changed from `<key>.localhost` (`wp search-replace`).
- [ ] (WordPress only) Settings → Reading: search engines allowed; Rank Math → Dashboard → Instant Indexing turned on (IndexNow).
- [ ] (WordPress only) Google Search Console and Bing Webmaster Tools verified (a verification tag in Tracking codes), sitemap submitted.
- [ ] Google Business Profile: same name, phone and address as Site content → Business, the site's address on it.
- [ ] A clone: the old host keeps serving until DNS has moved; the 404 log checked daily for the first two weeks.
