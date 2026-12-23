# Devops process: every Cloudflare service we use, and its setup

Status: process (docs only, 2026-12-09). Marcos's list of what we use. Nothing here is set up yet. Tiers and limits are **(to confirm)** against the Cloudflare pricing page on the day of setup; a free tier can change.

Design this follows: [hosting-and-site-move.md](hosting-and-site-move.md) and [server-setup-and-new-site.md](server-setup-and-new-site.md). Cloudflare sits in front of every site (proxy), and the origin accepts only Cloudflare traffic.

**Give to: Marcos** for: the Cloudflare account and billing, the API tokens (created by Marcos, stored by Marcos), and the registrar nameserver change.

---

## 0. Services at a glance

| # | Service | What it is for here | Tier (to confirm) | Needed for |
|---|---|---|---|---|
| 1 | DNS | Records for every domain (A, AAAA, CNAME, TXT, MX unchanged) | Free | Every site |
| 2 | Proxy (orange cloud) and CDN | Hides the origin IP; caches static files | Free | Every site |
| 3 | SSL/TLS, Full (strict) | Encrypts Cloudflare to origin, checks the origin certificate | Free | Every site |
| 4 | Origin CA certificates | Certificate the origin server presents to Cloudflare | Free | Every site (replaces Let's Encrypt, see C4) |
| 5 | Always Use HTTPS and HSTS | Redirects and HSTS header | Free | Every site (SEO role 2.5) |
| 6 | WAF managed rules | Blocks common attacks | Free basic set; paid sets to confirm | Every site |
| 7 | Rate limiting rule | Limits repeated `wp-login.php` and `xmlrpc.php` requests | One rule on free (to confirm) | Every site |
| 8 | Cache rules | Bypass cache for `/wp-admin/*` and logged-in users | Free | Every site |
| 9 | Turnstile | Spam check on forms, no CAPTCHA puzzle | Free (to confirm) | Forms (issue #54) |
| 10 | Web Analytics | Cookie-free page views, after consent only | Free (to confirm) | Only if the site uses it (SITE-BUILD section 12) |
| 11 | R2 object storage | Media offload for path B; backup copies | Free tier limits (to confirm) | Path B sites; off-server backups (open decision) |
| 12 | Email Routing | Forwards mail sent to a site address to a real inbox. It does not send mail | Free (to confirm) | Only if a site uses forwarding |
| 13 | API tokens | Scripts edit DNS and R2 without the account password | Free | `site new`, `site export` |

Not used (say so, so nobody sets them up by accident): Cloudflare Access (no admin login is exposed through it yet), Workers, Pages, Stream, Images. Any of these is a new decision for Marcos.

---

## 1. Account and zone

Step 1.1. Create the Cloudflare account. Marcos does this, with two-factor sign-in on. (Dashboard step.)

Step 1.2. Add the domain as a zone: dashboard, **Add a domain**, enter `<domain>`, choose the Free plan. (Dashboard step.)

Step 1.3. At the registrar, Marcos or the client changes the nameservers to the two Cloudflare nameservers shown on the zone's overview page. Record the old nameservers in the site's row first (devops.md section 3, step 1). (Registrar step, not a command.)

Step 1.4. Check the nameservers have moved (public resolver):

```bash
dig @1.1.1.1 +short NS "<domain>"
```

It must show `*.ns.cloudflare.com` names.

---

## 2. DNS (service 1)

For each site, these records (values from the server's `sites.json` row):

- `A` record: name `@`, value `$SERVER_IP` (the Kamatera address), proxy **on** (orange cloud).
- `A` record: name `www`, value `$SERVER_IP`, proxy **on**, only if the site uses `www` (SEO role decides).
- `MX`, `SPF`, `DKIM`, `DMARC` records: never removed or changed by a site launch (devops.md sections 4 and 6). Look them up before any change:

```bash
dig @1.1.1.1 +short MX "<domain>"
```

Check that the proxy is on for the site record (the answer is a Cloudflare address, not the origin):

```bash
dig @1.1.1.1 +short "<domain>" A
```

Set a record with the API (service 13). One record, one command:

```bash
curl -s -X POST "https://api.cloudflare.com/client/v4/zones/$CF_ZONE_ID/dns_records" -H "Authorization: Bearer $CF_TOKEN" -H "Content-Type: application/json" --data '{"type":"A","name":"<domain>","content":"'"$SERVER_IP"'","ttl":1,"proxied":true}'
```

`ttl: 1` means automatic when proxied. For a DNS change that needs a rollback, Marcos sets TTL 300 at least 24 hours before (devops.md section 3, step 1); the proxied record ignores that value.

---

## 3. SSL/TLS, Full (strict) (service 3)

Step 3.1. Dashboard: **SSL/TLS**, **Overview**, choose **Full (strict)**. Set it for every zone.

Step 3.2. Dashboard: **SSL/TLS**, **Edge Certificates**: leave **Universal SSL** on (Cloudflare's edge certificate). Turn **Always Use HTTPS** on (service 5).

Check the mode from outside (the origin must present a valid certificate for the domain):

```bash
curl -sI "https://<domain>/" | head -1
```

Expected: `HTTP/2 200`.

---

## 4. Origin CA certificates (service 4)

Step 4.1. Dashboard: **SSL/TLS**, **Origin Server**, **Create Certificate**. Key type RSA (2048). Hostnames: `<domain>` and `*.<domain>` (to confirm the wildcard is needed; list the exact names otherwise). Validity: choose the longest offered (to confirm the maximum).

Step 4.2. Copy the certificate and the private key into the server, per server-setup-and-new-site.md step 16. The private key is shown only once. Marcos stores a copy in the password manager.

Check the certificate on the server (the subject must be the domain):

```bash
openssl x509 -in /srv/wp/caddy/certs/origin.pem -noout -subject -enddate
```

One certificate file per domain is the simple route. A shared cert for many domains is possible (to confirm the Origin CA limits per account). Record which cert serves which domain in `sites.json`.

---

## 5. Always Use HTTPS and HSTS (service 5)

Step 5.1. Dashboard: **SSL/TLS**, **Edge Certificates**, **Always Use HTTPS**: On.

Step 5.2. Same page, **HTTP Strict Transport Security (HSTS)**: enable only after the site works on HTTPS for at least a week (SEO role 2.5). Note the start date in the site's row. Do not enable `includeSubDomains` or preload without Marcos's written OK.

Check (HSTS header present on the live site):

```bash
curl -sI "https://<domain>/" | grep -i strict-transport-security
```

---

## 6. WAF managed rules (service 6)

Step 6.1. Dashboard: **Security**, **WAF**, **Managed rules**: turn on the free managed ruleset for the zone. Paid rulesets: not bought without Marcos (to confirm what the plan includes).

Step 6.2. Review after the first week: **Security**, **Events**. Any false block of a real visitor goes to the Developer as a task, not a rule change in the dashboard.

---

## 7. Rate limiting for login (service 7)

Step 7.1. Dashboard: **Security**, **WAF**, **Rate limiting rules**, **Create rule**. Name: `wp-login`. Expression: URI path equals `/wp-login.php`. Count: 10 requests per 1 minute per IP. Action: Block for 10 minutes. (Free plan allows one rule; to confirm.)

Step 7.2. Test from a machine outside the office: run the request below 12 times, then expect a block on the last few:

```bash
for i in $(seq 1 12); do curl -s -o /dev/null -w "%{http_code}\n" "https://<domain>/wp-login.php"; done
```

---

## 8. Cache rules (service 8)

Step 8.1. Dashboard: **Caching**, **Cache Rules**, **Create rule**. Name: `bypass-admin`. Expression: URI path starts with `/wp-admin` OR cookie contains `wordpress_logged_in_`. Action: Bypass cache.

Step 8.2. Check the page is not cached for admin:

```bash
curl -sI "https://<domain>/wp-admin/" | grep -i cf-cache-status
```

Expected: `DYNAMIC` or `BYPASS`, not `HIT`.

---

## 9. Turnstile (service 9)

Step 9.1. Dashboard: **Turnstile**, **Add widget**. Hostname: `<domain>`. Mode: Managed. Copy the site key (public) and the secret key (private).

Step 9.2. Site key goes into the form's theme setting (Developer's task; the form's spam check is issue #54). The secret key goes into the server's `.env` for that site only, never in a repo or a chat.

Check the secret key works (uses a test token, to confirm the test keys):

```bash
curl -s -X POST "https://challenges.cloudflare.com/turnstile/v0/siteverify" -d "secret=$TURNSTILE_SECRET" -d "response=XXXX.DUMMY.TOKEN.XXXX"
```

Expected: JSON with `"success": false` and an error code. A `"success": true` with a dummy token means the wrong key is in use.

---

## 10. Web Analytics (service 10)

Step 10.1. Only after the consent decision (SITE-BUILD section 12). Dashboard: **Web Analytics**, **Add a site**, hostname `<domain>`. Copy the snippet only when consent is in place.

Step 10.2. Check on launch day that the tool shows a page view after consent (devops.md section 12). Until then, the snippet is not on the site.

---

## 11. R2 object storage (service 11)

Used for path B (media offload) and, if chosen, for off-server backups. Storage provider for backups is Marcos's open decision; R2 is a candidate, not chosen.

Step 11.1. Dashboard: **R2 Object Storage**, **Create bucket**. One bucket per purpose, not one per site: `wp-media` for path B, `wp-backups` for backups (to confirm naming). Location: automatic.

Step 11.2. **Manage R2 API Tokens**, **Create API token**. Permission: Object Read and Write, only on the one bucket. Save the access key and secret in the server `.env` (not in a chat).

Check the bucket answers with the token (rclone or the AWS CLI; to confirm which tool is installed):

```bash
rclone lsd r2:wp-media
```

Path B sync back to local (server-setup step, hosting-and-site-move 6.4): `rclone sync r2:wp-media/<site>/ /srv/wp/sites/<domain>/html/wp-content/uploads/`.

---

## 12. Email Routing (service 12)

Only if a site needs an address that forwards mail to Marcos or the client.

Step 12.1. Dashboard: the zone, **Email**, **Email Routing**, **Enable**. Cloudflare adds MX records for its routing. **This changes the MX records.** Devops.md section 4 says MX is never changed in a launch; this needs the client's written OK first, and the old MX values recorded.

Step 12.2. Add the destination address and verify it through the email Cloudflare sends.

Email Routing does not send mail. Transactional sending for forms is a separate provider (Marcos's open decision, devops.md section 6).

---

## 13. API tokens (service 13)

Step 13.1. Dashboard: **My Profile**, **API Tokens**, **Create Token**, **Custom token**. Permissions only as needed:
- Zone, DNS, Edit, for the zones in use.
- Zone, Zone Settings, Read (to check settings).
- Account, R2, Edit, only if path B or R2 backups are used.

Step 13.2. Restrict **Zone Resources** to the named zones, not "all zones". Set an expiry date (to confirm the maximum on the plan), and write the date in the password manager.

Check the token works:

```bash
curl -s -H "Authorization: Bearer $CF_TOKEN" "https://api.cloudflare.com/client/v4/user/tokens/verify"
```

Expected: JSON with `"status": "active"`.

Store the token in `/srv/wp/shared/cloudflare.env` with mode 600, owned by deploy. Never in a repo.

---

## 14. Checklist per new domain

- [ ] Zone added, nameservers changed at the registrar, `dig NS` shows Cloudflare (1.4)
- [ ] DNS A record proxied (2)
- [ ] MX, SPF, DKIM, DMARC unchanged (2)
- [ ] SSL/TLS Full (strict) (3)
- [ ] Origin CA certificate installed and its subject matches (4)
- [ ] Always Use HTTPS on; HSTS only after a week (5)
- [ ] WAF managed rules on (6)
- [ ] Login rate limit rule, tested (7)
- [ ] Admin cache bypass, tested (8)
- [ ] Turnstile keys, if forms use it (9)
- [ ] Web Analytics only after consent (10)
- [ ] R2 bucket and token, if path B or backups (11)
- [ ] Token expiry recorded (13)

---

## 15. Hand-off

- **To Marcos:** the account, billing, token creation, and the registrar nameserver change (Marcos or the client).
- **To Code (later):** the `site new` script's DNS step (2) and the token file (13), after Marcos's decisions in `devops/hosting-and-site-move.md` section 12.
