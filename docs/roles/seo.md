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
4. Naming follows Yoast (section 5); the wp plugin in the stack is Rank Math. Yoast measures the title in **pixels**, not characters, and turns its indicator red when the title is too long ([Yoast, how to improve the title width](https://yoast.com/how-to-improve-the-title-width/)). The Yoast page gives no pixel number. Marcos decided (2026-12-01): the title check is a character count of 60 or fewer. It is the team's limit, not Yoast's pixel limit; Yoast gives no pixel number.

### 2.4 Meta description

1. One per page, unique, one or two sentences that say what the visitor gets.
2. Yoast's description limit is **320 characters**, from its 2017 article ([Yoast, Google's snippets and the length of your meta description](https://yoast.com/meta-description/)). That article is dated: its own update note says Google shortened descriptions in May 2018. Marcos decided (2026-12-01): the description check is 160 characters or fewer (section 7).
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
- [ ] Each page has a unique title, subject first, within the check (60 characters, Marcos's decision of 2026-12-01; Yoast measures pixels, section 2.3)
- [ ] Each page has a unique meta description, within the check (160 characters, Marcos's decision of 2026-12-01; Yoast's 2017 limit is 320, section 2.4)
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

## 5. Settings map: Yoast names, Rank Math in wp

Yoast SEO is the naming model: the names and behaviour we copy are Yoast's, so a site owner who knows Yoast finds the same things. **The SEO plugin already in the wp stack is Rank Math, not Yoast** (per the coordinator's check of `wp/wp-content/plugins/seo-by-rank-math/rank-math.php` and `wp/bin/seed`, lines 63 to 66, which install and activate it on every site; not verified from this workspace, because the `wp` repo is out of scope here). So for the WordPress-only rows, the question is whether wp uses Rank Math, which is already there, rather than Yoast or a rebuild.

Neither Yoast nor our template is a dependency: the template must work for html, django and wp. Where a row says "WP only", the setting exists for WordPress; the other adapters need their own version of the same job.

Sources: Yoast's help pages, and Rank Math's knowledge base (links in each row). Where a page does not say a thing, the row says "not confirmed" and nothing is built on a guess.

| Our name (Yoast's model) | Yoast, where it lives | Rank Math, where it lives (wp's plugin) | Our field or setting | Needed by | WP only? | Issue |
|---|---|---|---|---|---|---|
| Site basics | Settings > General > Site basics: website name, tagline, title separator ([Yoast](https://yoast.com/help/yoast-seo-settings-site-basics/)) | Titles & Meta > Homepage: Homepage Title and Homepage Meta Description ([Rank Math](https://rankmath.com/kb/homepage-meta-title-and-description/)) | Site name, tagline, title separator in site settings | all | no | (site settings, existing) |
| SEO title and meta description | Search appearance templates with `%%variables%%` ([Yoast](https://yoast.com/help/how-to-modify-default-snippet-templates-in-yoast-seo/)) | Titles & Meta: Global, Post Types, Taxonomies, Homepage. Per-post title and description in the snippet editor. Schema uses `%seo_title%` and `%seo_description%` ([Rank Math](https://rankmath.com/kb/different-meta-title-and-description)) | `seo_title`, `meta_description` fields per page | content (fields), wp, html, django | the variable syntax is WP only | #247 |
| Canonical URL | Per-content control, not confirmed on the Yoast pages read | Not stated on the Rank Math pages read | `canonical` field per page | content, wp | the control: WP only | #248 |
| Noindex | Per content type and per archive (Settings > Archives). Per-post control not confirmed ([Yoast](https://yoast.com/help/configuration-guide-for-yoast-seo/)) | Not stated on the Rank Math pages read | `noindex` field per page | content, wp | the control: WP only | #248 |
| XML sitemaps | Settings > Site features: "XML sitemaps" toggle; `/sitemap_index.xml`; 1,000 URLs per sitemap; noindex pages left out ([Yoast](https://yoast.com/features/xml-sitemaps/)) | `/sitemap_index.xml` and `local-sitemap.xml`; Google's limit is 50,000 URLs per sitemap; Rank Math recommends 200 links per sitemap ([Rank Math](https://rankmath.com/kb/configure-sitemaps/)). Enabled by default and noindex exclusion not stated on the page read | A generated sitemap of canonical, indexable URLs | wp (Rank Math, or core as a fallback), html and django each their own | yes | (none; check first) |
| Breadcrumbs | Settings > Advanced > Breadcrumbs ([Yoast](https://yoast.com/help/yoast-seo-settings-breadcrumbs/)) | General Settings > Breadcrumbs, off by default, no PRO tag ([Rank Math](https://rankmath.com/kb/general-settings/)) | A breadcrumb trail from the page's parents | wp (needs theme support), others their own | yes | (none yet) |
| Schema | Settings > Advanced > Schema: "Enable Schema Framework" ([Yoast](https://yoast.com/help/yoast-seo-settings-schema/)) | Schema module; its Blocks settings need it enabled. Free or Pro not stated on the page read ([Rank Math](https://rankmath.com/kb/general-settings/)) | JSON-LD from each field group's schema (marccent-content `inc/schema.php`, #84) | content | the framework: WP only | #84 (existing) |
| Social and Open Graph | Social media appearance (Premium per the Yoast templates page) | Social Meta section in Titles & Meta; not read in detail | `og:` fields per page | blocks, content (SITE-BUILD.md section 7 lists it as after 1.0) | the controls: WP only | #75 (existing) |
| Redirects | No redirect manager found on Yoast's pages | Redirections module: 301, 302, 307; match types Exact, Contains, Start With, End With, Regex; 410 and 451 maintenance codes. Free: add, status, 404 monitor. **Bulk CSV import is PRO** ([Rank Math](https://rankmath.com/kb/setting-up-redirections/)) | A redirect list: old address, new address, status 301 | wp, and Site DevOps for every output | the list format is ours; the wp side is WP only | #250 |
| robots.txt | Tools > File Editor > "Create robots.txt file". Yoast writes `User-agent: *`, an empty `Disallow:`, and a `Sitemap:` line ([Yoast](https://yoast.com/help/how-to-edit-robots-txt-through-yoast-seo/)) | General Settings > Edit Robots.txt. Free users get the default settings; PRO has a fuller editor ([Rank Math](https://rankmath.com/kb/general-settings/)) | A robots.txt from the site's settings: allow the site, link the sitemap | wp, and each output its own file | yes | (check first) |
| Special pages (404, search) | Advanced > Special pages ([Yoast](https://yoast.com/help/yoast-seo-settings-special-pages/)) | 404 Monitor, in the Redirections module | A real 404 page and a search results template (SITE-BUILD.md section 9) | all | no | (existing in SITE-BUILD.md section 9) |

**Decision for Marcos: should wp use Rank Math as it is, or rebuild these rows?** Two options, neither chosen:

- **A) wp uses Rank Math** for the WP-only rows. It is already in the stack. Our fields feed Rank Math where its templates allow. One cost to decide: the bulk CSV redirect import is PRO, so option A needs a Pro decision for the redirect list (#250), or the list is entered by hand.
- **B) wp rebuilds them** with our fields and our output. No plugin dependency, but more work, and it must match the names above by test.

I recommend A for the WP-only rows, because Rank Math is already installed on every wp site, so a rebuild would duplicate it. The shared rows (site basics, field names, the redirect list format, sitemap rules) stay ours in every case, because they must work for html and django too. This is a rule-level question, so Marcos decides.

## 6. What marccent-theme and its adapters can do for this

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

## 7. Open points for Marcos

1. **Length values.** Decided (Marcos, 2026-12-01): title 60 characters, description 160 characters. Recorded in sections 2.3 and 2.4 and in the checklist.
2. **wp and Rank Math** (section 5): use Rank Math, already in the stack, for the WP-only rows (A), or rebuild them (B). Pro decision for the redirect CSV import, if A.


This file and [SITE-BUILD.md](../SITE-BUILD.md) both cover search. Section 7 of SITE-BUILD.md is the short version. The length values live in this file only (sections 2.3 and 2.4, decided 2026-12-01). SITE-BUILD.md does not state them. The overlap with PR #231 is settled: its security, analytics, hosting and launch sections are in SITE-BUILD.md, sections 11 to 14 (see [README.md](README.md)).

## Tools

The tools this role uses. The full table with cost and status is [TOOLS.md](TOOLS.md).

| Tool | What the SEO role uses it for | Cost | Status |
|---|---|---|---|
| Rank Math | The SEO plugin in the wp stack: titles, descriptions, canonical, noindex, sitemaps, redirects. Use it for the wp rows of section 5 | Free core. Pro price for the redirect CSV import: to confirm | In use on the wp stack. Pro decision open (section 7) |
| Google Search Console | Verify the property (DNS TXT record), submit the sitemap, read queries, pages and Core Web Vitals, check indexing at 1, 4 and 12 weeks | Free | Documented; in use per site at launch |
| PageSpeed Insights | Mobile and desktop speed on key pages, monthly | Free | Documented |
| Google Search Central documentation | Rules for titles, sitemaps and structured data (see Sources) | Free | Reference |
| Yoast SEO | Not used. Its names and help pages are the naming model in section 5 only | Free and paid tiers | Not used (see TOOLS.md, open point) |

Rules for this role's tools:
- Use the Rank Math names in wp. Do not install Yoast on a site (Marcos, 2026-12-01: Rank Math is the plugin).
- Length limits come from section 3 of this file: title 60 characters, description 160 characters.
