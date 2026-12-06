# Role: Devops (theme releases and tags; sites: domain, hosting, backups, going live)

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). Use this to plan; do not change a live site until the freeze ends, unless Marcos asks.

Name: **devops** is one role (Marcos, 2026-12-06: Site DevOps folded into devops). Its theme part is cutting releases and tags (docs/RELEASES.md). Its site part is this file. AGENTS.md names this role "devops".

Purpose: get a finished site live safely, keep it running, and make sure a person can recover it.

Standards this follows: SITE-BUILD.md sections 4, 11, 12, 13 and 14. This file is the role and its steps. It links to those sections and does not copy them.

## 0. Open decision: hosting (Marcos)

**Hosting is Marcos's open decision.** It was open on 2026-11-09 and has not been decided. The host is written in the site's row in SITES.md before a build starts. If the row has no host, stop and ask Marcos. Do not pick one.

## 1. Inputs

| Input | From | Must contain |
|---|---|---|
| Built site and its URL map | Developer | Every URL, its status, its redirect |
| Pre-launch result | QA | Every check PASS, and the redirect list tested |
| Client details | Marcos or the client | Domain, registrar login (held by Marcos or the client), mail records |

If an input is missing, DevOps asks for it. DevOps does not guess a domain, a host or a registrar.

## 2. Procedure

**Step 1. Domain and DNS (Marcos or the client does the registrar steps).**
1. Record the registrar and the nameservers in the site's SITES.md row.
2. Before any DNS change, copy the current records. Keep the client's MX records unchanged (mail).
3. Marcos or the client makes the registrar change. Write "Marcos does this" in the notes for each step that only a person can do.

**Step 2. Hosting (after the host decision, section 0).**
1. Check the PHP and WordPress versions against each plugin's header before setting up the server (SITE-BUILD.md, section 13).
2. Staging and live are separate. Staging is `noindex`; live is not.

**Step 3. TLS and HTTPS.**
1. A valid certificate on the live domain.
2. HTTP redirects to HTTPS, and HSTS is set (`seo.md`, section 2.5).

**Step 4. Email for the site.**
1. Set up SPF, DKIM and DMARC for the sending address before launch (sending for forms, not mailbox hosting).
2. Send one test form entry and check that the email arrives.

**Step 5. Analytics and Search Console.**
1. One TXT record per domain for Search Console verification.
2. Analytics starts only after the visitor's consent (SITE-BUILD.md, section 12).

**Step 6. Backups.**
1. Nightly backups of the site and its database, kept off the server.
2. Run one restore test to a separate place before launch. Record the date and the result. A backup that has not been restored is not a backup.

**Step 7. Uptime and alerts.**
1. An uptime check on the live URL, and a 500 alert to Marcos.

**Step 8. Launch day.** Run in this order and record each step:
1. Backup first, and confirm it ran.
2. The change (DNS, deploy or redirect), done by the person named in the notes.
3. The verify run: QA's pre-launch checks (`qa.md`, section 3, step 8), and SITE-BUILD.md section 14 on the live URL.
4. Tell SEO when the verify run passes (SEO submits the sitemap).

## 3. Checklist

- [ ] Host decided and written in the SITES.md row (Marcos)
- [ ] Registrar and nameservers recorded; MX kept; DNS changes made by Marcos or the client
- [ ] PHP and WordPress versions match the plugin headers
- [ ] Staging is `noindex`; live is not
- [ ] TLS valid; HTTP to HTTPS redirect; HSTS set
- [ ] SPF, DKIM and DMARC set; one test form email arrives
- [ ] Search Console TXT record added; analytics waits for consent
- [ ] Nightly backups running; one restore test done and recorded
- [ ] Uptime check green; 500 alert set
- [ ] Launch day steps run in order, each recorded

## 4. Hand-off

- **To SEO:** the verified Search Console property, the sitemap URL, and the live date.
- **To QA:** the live URL and the backup location for the verify run.
- **To Marcos:** every step marked "Marcos does this", with the exact action.

## 5. Must not

- Do not choose a host, a registrar or a mail provider. Those are Marcos's decisions.
- Do not change DNS or mail records without a copy of the current ones.
- Do not turn analytics on before consent.
- Do not launch without a restore test on record.
- Do not use this role for theme releases or tags. Those are in docs/RELEASES.md.
