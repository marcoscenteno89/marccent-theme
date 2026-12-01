# Role: Launch and operations (stub)

Status: **stub**. Scope is set from the site launch plan. The procedure is not written yet. Docs only; sites are frozen until 1.0 (PRODUCT-LINE.md section 3).

Purpose (planned): get a finished site live safely, and keep it running: domain, hosting, email, analytics, backups, uptime, and the steps a person must do by hand.

## Scope, to be covered

- Domain and DNS: registrar, nameservers, DNS records, and keeping the client's existing mail records (MX) when the site moves.
- TLS and HTTPS: a valid certificate, HSTS, and the HTTP to HTTPS redirect (SEO's check, [seo.md](seo.md), section 2.5).
- Hosting: one server or managed host per site, decided by Marcos. Open decision in the site-launch plan.
- The WordPress install and the Marccent plugins, from a script or a checklist, with the same versions on every site.
- Transactional email for forms (sending, not mailbox hosting).
- Analytics and Search Console verification (one TXT record per domain).
- Nightly backups with a tested restore, and where the copies are kept.
- An uptime check and a 500 alert.
- Launch-day steps: backup first, then the change, then the verify run (the URL map, redirects, sitemap, robots, 404 page).
- Steps only a person can do, listed as "Marcos does this": registrar change, account verifications, client access.

## Hands to the next role

- SEO: the verified Search Console property and the sitemap submission date.
- Marcos: the list of steps that need his account or approval.

## Not yet decided

- Hosting, registrar and email provider (the site-launch plan lists them as open).

Status of this stub: waiting for the hosting decision and the full guideline.
