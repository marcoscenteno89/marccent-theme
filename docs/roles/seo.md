# Role: SEO

Status: guideline (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). Use this to plan and check work.

Purpose: make each page findable by search engines for the topic it is about, without tricks, and keep it that way after launch or a remake.

Standards this follows, all from the primary source:
- [Google Search Central, SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google, title links](https://developers.google.com/search/docs/appearance/title-link) and [snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- [Google, general structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [sitemaps.org protocol](https://www.sitemaps.org/protocol.html)
- [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309) and [Google's robots.txt reference](https://developers.google.com/search/reference/robots_txt)
- [Google, consolidate duplicate URLs (canonical)](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Core Web Vitals thresholds, web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)

Related: [SITE-BUILD.md](../SITE-BUILD.md) section 7 (search and sharing) is the short checklist. This file is the role and the full procedure. Developer's steps are in [developer.md](developer.md).

## 1. Inputs

| Input | From | Must contain |
|---|---|---|
| Business and offer | Marcos | What the site sells or says, in one paragraph; the service area if local |
| Page list | Developer or the remake plan | Every URL, with its page purpose |
| Old site data (remake only) | Marcos or the client | Search Console export (top queries and pages, last 12 months), the URL crawl, inbound link report if available |
| Content | Content writer | Final text, headings, image alt text |

If the business's own search terms are unknown, SEO asks Marcos. SEO does not guess search volumes. A volume number is used only if it came from a tool the team has access to, and the source is written next to it.

## 2. Procedure

### 2.1 One topic per page

1. For each page, write one sentence: the topic and the person who searches for it.
2. Check the search results for that query by hand. Read the top 10. Note whether they are product pages, guides, or local listings. The page must match that type (search intent). If the results are local listings, the page is a local page.
3. If two pages would answer the same query, merge them or make one clearly about a different thing. Do not make two pages with the same title.

### 2.2 URLs

1. Lowercase, hyphens between words, short, and describes the page (`/services/wordpress-care-plans/`, not `/p?id=34`).
2. One URL per page. The page's canonical tag points to its own URL.
3. Pick one host form (with or without `www`). Redirect the other with a 301.
4. Every page is linked from at least one other page. A page with no link to it is an orphan: link it from the navigation, a list, or a related page.
5. Do not change a live URL without a 301 (see the remake procedure in developer.md, section 2, step 3).

### 2.3 Title

1. One title per page, unique across the site.
2. The page's subject comes first, then the business name, once: `WordPress care plans for small shops | Marccent`.
3. Describe the page. Google may rewrite the title link; it does not use a title that is stuffed with keywords or does not match the page.
4. Our check (PROPOSED in SITE-BUILD.md section 3, not agreed and not a Google rule): 60 characters or fewer, so it does not truncate in most results.

### 2.4 Meta description

1. One per page, unique, one or two sentences that say what the visitor gets.
2. Our check (PROPOSED in SITE-BUILD.md section 3, not agreed): 160 characters or fewer.
3. Google may show a different snippet taken from the page. Write the description anyway, because it is used when the page text does not answer the query well.

### 2.5 Indexing controls

1. `robots.txt`: allow the pages the site wants found; do not block CSS or JavaScript that the page needs to render; list the sitemap URL. Robots only controls crawling. It is not a way to hide a page from search results.
2. `noindex` (a meta tag or header): only on pages meant to be hidden (thank-you pages, drafts, internal search results). Before launch, search the site's HTML for `noindex` and check each one.
3. Status codes: a missing page returns 404, not 200 with a "not found" message (a soft 404). A moved page returns a 301.
4. HTTPS on every URL. HTTP redirects to HTTPS with a 301.

### 2.6 Sitemap

1. One `sitemap.xml` at the site root, listing only the canonical URLs that return 200 and are meant to be indexed.
2. Limits (sitemaps.org): 50,000 URLs and 50 MB uncompressed per file. Use a sitemap index for more.
3. `lastmod` is the real date the page last changed. Do not set it to today for every page.
4. Submit the sitemap in Google Search Console and check it for errors after each launch.

### 2.7 Content

1. The page answers the topic in the first screen: what it is, who it is for, what to do next.
2. Headings describe the content (one `h1` that names the topic; `h2` for the parts). Do not use headings for styling.
3. Internal links use the words of the target page, not "click here".
4. Make the page the same on mobile and desktop. Google indexes the mobile version (mobile-first indexing, [Google](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)). Nothing important may be hidden on mobile.
5. If the site has a second language, use `hreflang` on each page for both versions ([Google, localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)). Do not use it for a single-language site.

### 2.8 Images

1. A descriptive file name, with words separated by hyphens.
2. Alt text describes the image's purpose in the page. Decoration gets an empty alt.
3. Compressed, the size the layout shows, with width and height set (also a Core Web Vitals point; developer.md, step 5).

### 2.9 Structured data (JSON-LD)

1. Add structured data only for what the page shows. Markup for content the visitor cannot see is a policy violation ([Google, general guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)).
2. Home page: `Organization` (or `LocalBusiness` for a local business) with the name, URL, logo, and contact points that match the visible page.
3. Service, product, article and FAQ pages: the type that matches the page. Check Google's supported types before using one. A type Google does not show rich results for is still valid, but do not expect a result.
4. Every price, date and address in the markup matches the visible text.
5. Test each page type with the [Rich Results Test](https://search.google.com/test/rich-results). Record the result.

### 2.10 Performance (shared with the Developer)

1. Check the key pages with PageSpeed Insights (mobile and desktop) and in Search Console's Core Web Vitals report.
2. Targets at the 75th percentile: LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1.
3. Hand a failing page to the Developer with the metric, the page and the cause.

### 2.11 Measure after launch

1. Verify the site in Search Console (a DNS TXT record, one per domain).
2. Submit the sitemap on the day of launch.
3. Check the Pages report (indexing) weekly for the first 12 weeks. Fix each error it lists. "Discovered, not indexed" and "Crawled, not indexed" are reasons to check content quality and internal links, not to resubmit.
4. For a remake: compare the top 50 pages' clicks and impressions with the old data at 30, 60 and 90 days. A drop on a page means its redirect, title or content changed. Find which, then fix.

## 3. Checklist

- [ ] Each page has one topic and one intended searcher, written in one sentence
- [ ] Search results for each page's query were read by hand; the page type matches them
- [ ] No two pages target the same query
- [ ] URLs: lowercase, hyphens, descriptive, one per page; canonical is the page itself
- [ ] One host form; the other redirects with a 301; HTTP redirects to HTTPS
- [ ] Every page is linked from at least one other page
- [ ] Each page has a unique title, subject first, 60 characters or fewer (PROPOSED check)
- [ ] Each page has a unique meta description, 160 characters or fewer (PROPOSED check)
- [ ] One h1 per page, with the topic; headings in order
- [ ] `robots.txt` allows the pages, does not block CSS or JS, lists the sitemap
- [ ] `noindex` appears only on pages meant to be hidden
- [ ] Missing pages return 404; moved pages return 301; no soft 404
- [ ] `sitemap.xml` lists canonical 200 URLs only; `lastmod` is real
- [ ] Mobile shows the same content as desktop
- [ ] Images have descriptive file names and alt text; sizes set
- [ ] Structured data matches visible content; Rich Results Test passed for each type used
- [ ] Core Web Vitals on the key pages meet the thresholds, or each miss has a ticket or fix
- [ ] After launch: Search Console verified, sitemap submitted, Pages report checked at 1, 4, 12 weeks

## 4. What it hands to the next role

- **To the Developer:** the title, description and heading for each page (for the build), the schema type for each page, and the redirect list for a remake.
- **To the Content writer:** the topic and the search intent for each page, and the words the searchers use (from Search Console or the hand check), so the copy uses them.
- **To the Marketing role:** the pages that rank, the pages that do not, and the local listing data (name, address, phone), so the profiles match the site.

## 5. What marccent-theme and its adapters can do for this

Each row is a need. Before relying on one, check it in the code or the `npm run cases` page. If it is missing, open a ticket.

| Need | Status (to confirm) | Where it would be built |
|---|---|---|
| Title and meta description per page, set from the fields | To confirm | marccent-content (fields), marccent-wp (output) |
| Structured data from the fields, checked with the Rich Results Test | Tracked (#84) | marccent-content |
| Social image per page | Tracked (#75, after 1.0) | marccent-content, marccent-wp |
| Canonical tag and `noindex` as a field per page | To confirm | marccent-content |
| `sitemap.xml` and `robots.txt` generated from the site | To confirm; if the adapter does not, a ticket | marccent-wp |
| Redirect manager (301 rules from a list) | Not tracked | marccent-wp (idea) |
| `hreflang` as a field per page | Not tracked | marccent-content (after 1.0 unless a site needs it now) |
| Heading check (one h1, order) in the theme's checks | Not tracked | marccent-theme (idea) |

The table is a snapshot from 2026-11-30. When an issue closes, update its row here.

## 6. Open point

This file and [SITE-BUILD.md](../SITE-BUILD.md) both cover search. Section 7 of SITE-BUILD.md is the short version. The PROPOSED length values above are the ones in SITE-BUILD.md section 3 (title 60 or fewer, description 160 or fewer), so the two files agree. The overlap with PR #231 is settled: its sections were merged into SITE-BUILD.md (see [README.md](README.md)).
