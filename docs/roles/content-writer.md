# Role: Content writer

Status: guideline (docs only). Sites are inactive until Marcos asks for work on one (PRODUCT-LINE.md section 3). Use this to plan and check work; do not build a site from it unless Marcos asks.

**In short:** the content writer turns the offer and the SEO topic of each page into the words a visitor reads, the alt text, the form texts and the case studies, and hands them over as one content sheet per site. The writer never invents a fact, a number, a client or a review.

Purpose: write the words of each page so the visitor understands the offer and can act on it, and so search engines find the page for its topic. The writer does not choose topics (SEO does, [seo.md](seo.md) section 2.1) and does not choose looks (the designer does, [designer.md](designer.md)).

Standards this follows, all from the primary source (links were not opened in the session that wrote this file; check them when a rule is first applied):
- [W3C WAI, Images tutorial, decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) for alt text
- [WCAG 2.2, 2.4.4 Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
- [WCAG 2.2, 3.1.5 Reading Level](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html) (AAA; used here as a target, not a claim of conformance)
- [plainlanguage.gov](https://www.plainlanguage.gov/) for plain words
- [Google Search Central, creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search Central, title links](https://developers.google.com/search/docs/appearance/title-link) and [snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- [Rank Math, titles and meta descriptions](https://rankmath.com/kb/different-meta-title-and-description) (the SEO plugin in the wp stack; see seo.md section 5)

Related: [seo.md](seo.md) (topics, titles, descriptions, headings), [developer.md](developer.md) (the build and the entry of fields), [qa.md](qa.md) (text checks), [SITE-BUILD.md](../SITE-BUILD.md) sections 5, 6, 7 and 8 (consent, forms, search, content).

## 1. Inputs

| Input | From | Must contain |
|---|---|---|
| Business and offer | Marcos or the client | What is sold, to whom, in one paragraph; prices if public; the service area if local; what makes the business different, in the client's own words |
| Facts to state | Marcos or the client | Each number, year, award, certification, client count, years in business, with its source. A fact with no source is not written |
| Permissions | Client | Written OK to use a client's name, logo, photo or quote. Without it, the text says "a local shop" or nothing |
| Page list and topics | SEO ([seo.md](seo.md) sections 2.1 and 4) | One topic and one intended searcher per page, the page type, and the URL |
| Search terms | SEO, from Search Console or the hand check of the top 10 | The words searchers use, to match in headings and copy |
| Design limits | Designer ([designer.md](designer.md)) | Which components the page uses; the layout's space for each block |
| Old site text (remake only) | Client or the old site | A copy of the old text, for the facts, the names and the redirect list. Old text is not copied as is |

If an input is missing, the writer writes the question on the site's notes file with `Give to: Marcos` and moves on to the parts that do not need it (AGENTS.md, "Progress: never stall on Marcos"). A guessed fact is never used as a placeholder that looks final.

## 2. Procedure for a new site

Run the steps in order. Each step ends with a result in the site's notes folder (a file per step, named by the step number, for example `content/01-audience.md`). Record the check you ran and what it showed.

### Step 1. Research the niche and the audience

1. Write one sentence: "This site sells [offer] to [who], who want [result]."
2. Search the web for the offer in the client's area and in the language of the site. Open the top 10 results. For each, note: the page type (service page, local listing, blog, shop), the headline, the words used for the offer, and what they promise.
3. Write three to five **visitor questions** the audience asks before buying. Take them from the search suggestions, forums and reviews of similar businesses. Write the question in the visitor's words.
4. Write a **word list**: the words the audience uses for the offer (the common word, the trade word, the local word) and the words to avoid (jargon, empty words such as "solutions" or "best-in-class" with no proof).
5. List the **claims the site can prove** and the **claims it cannot** yet. A claim with no proof is put in the second list and is not used in the copy.
6. Save the result as `content/01-audience.md`.

Check: the file has the sentence from item 1, at least three visitor questions, a word list with at least five entries, and both claim lists. If a claim list is empty, say so in the file.

### Step 2. Sitemap with SEO

1. Take the page list from SEO. Each page has one row: URL, page type, topic, intended searcher, primary call to action, and the page it links from.
2. Add no page the SEO list does not have. A page the writer thinks is missing goes to SEO as a question, not into the sitemap.
3. Every page links from at least one other page (seo.md section 2.2, item 4).
4. Save as `content/02-sitemap.md`.

Check: every row has a URL that follows seo.md section 2.2 (lowercase, hyphens, descriptive), and no two rows share a topic.

### Step 3. Page brief for each page

Write one brief per page, using the template in section 9.1. A brief is written before any copy, so the copy has a target.

Check: each brief has a topic that matches its SEO row, one primary call to action, and a list of required facts with their sources.

### Step 4. Copy for each page type

Write the copy using the rules in sections 3 to 8 and the page-type rules below. Write the copy into the content sheet (section 10), one row per field.

**Home page.** The first screen answers: what the business is, who it is for, and what to do next. One headline (the h1 names the topic, seo.md section 2.7), one line of support text, one primary call to action, then three to five short blocks that answer the visitor questions from step 1. End with proof (a client, a number with its source, or a review with permission) and the call to action again.

**Service page (one per service).** The headline is the service name in the audience's words. Then: what it is in one paragraph, what is included (a list, with the items the business really does), who it is for, how it works in numbered steps, the price or "request a quote" with its reason, two or three questions and answers, and the call to action. Do not use a service page for a service the business does not sell.

**About page.** The business's name, where it works, how long, and who does the work. Real names with permission. No invented history: a year, a place or a claim is written only from the client's input.

**Contact page.** The phone, the email, the address and the hours, in the formats in section 6. The form's label, the reason for each field, the privacy line (section 7) and the thank-you text.

**Thank-you page.** What happens next, in one or two sentences, with the time it takes if known. One link back to the home page. It is set not to be indexed (seo.md section 2.5, item 2): the developer sets this; the writer states the page is a thank-you page in the brief.

**404 page.** Says the page is not here, in one sentence, and offers two links: the home page and the contact page. No apology loop and no jokes that hide the problem.

**Search results page.** One line that states the search and the count, and the search box. Nothing else is written for it.

**Blog post and guide.** Section 11.

**Case study.** Section 12.

**Local page (one per town or area, only with real local content).** A page about a place is written only when the business works there. It holds: the place name, the services there, a real local fact (a job done there, a local office) with its source. Pages that only swap the town name in the same text are not written: they are duplicate content (seo.md section 2.1, item 3).

**Legal pages (privacy, terms).** Written from the client's real practice. The writer does not copy another site's legal text. The privacy text is checked by Marcos or the client's own legal adviser before it goes live. Give to: Marcos.

### Step 5. Tone guide for the site

Write one tone guide per site, in `content/03-tone.md`, with these parts:

1. **Voice in three adjectives** (for example "direct, warm, exact"). Each adjective has one example of a sentence that shows it, and one of a sentence that breaks it.
2. **Person.** "You" for the visitor; "we" for the business. Use the same form on every page.
3. **Sentences.** Target: an average of 15 words or fewer per sentence, and no sentence over 25 words (our check, proposal of this team, not a standard; Marcos OK needed before a test enforces it). Use the readability check in section 13.
4. **Words.** The word list from step 1. Words the site never uses. Spelling of brand and product names.
5. **Numbers and dates.** The formats in section 6.
6. **Claims.** Only the claims in the "can prove" list from step 1, each with its source on the sheet.

Check: the tone guide has all six parts, and at least one example sentence per adjective.

### Step 6. Calls to action

Each page has one primary call to action. A second, softer one is allowed only as a link at the end of the page ("See our prices").

Rules:
- The label starts with a verb and names what happens next: "Request a quote", "Book a visit", "Call 555-0100" (the number is the client's real number, in the format of section 6), "Download the checklist". Not "Submit", "Click here", "Learn more" with no object.
- The label is the same on every page for the same action. One action, one label.
- A call-to-action button that goes to a form says what the form does, in the label or in the next line: "Request a quote: we reply within one working day" (only if the business does reply in that time).

### Step 7. Microcopy

Microcopy is every short text that a visitor reads while doing something: labels, placeholders, errors, buttons, notices and the thank-you line.

Rules for forms (also SITE-BUILD.md section 6):
1. Every field has a visible label. A placeholder is never the only label (it disappears when typing).
2. The label is the question the visitor answers: "Your email", not "Email field".
3. Mark optional fields as "(optional)". Mark required fields with the same mark on every form.
4. An error message says what to fix in the field, in plain words: "Enter an email address like name@example.com", not "Invalid input". One message per field.
5. The consent line says what is collected and why, and links to the privacy page: "We use your name and email only to reply to your request. Read our privacy policy." Write the line from the real practice, after the client confirms it.
6. The submit button uses the call-to-action rule of step 6.
7. The thank-you line follows the thank-you rule above.

Rules for the cookie or consent banner, when a site uses one (SITE-BUILD.md section 5): one sentence on what the cookies are for, two buttons with equal weight ("Accept" and "Decline" or "Only necessary"), and a link to the cookie list. The writer does not decide to use a banner; it is decided by the developer and the consent rules.

### Step 8. Alt text for every image

Rules (W3C decision tree, linked above):
1. Every image in the content sheet has a row with its alt text, or with the word `decorative`.
2. **Informative image:** alt text says what the image shows, in its purpose on the page. "Two technicians fixing a roof vent on a house in Denver" (not "image of technicians").
3. **Decorative image** (no information): alt text is empty. The sheet says `decorative`; the developer sets an empty alt.
4. **Image with text in it:** the alt text repeats the text.
5. **Logos:** the alt text is the company's name, with "logo" only if the page needs it.
6. **Length:** 125 characters or fewer (our check, proposal of this team, not a standard). Count with the command in section 13.
7. Do not start with "image of", "photo of" or "picture of". Do not repeat the page's surrounding text word for word.
8. The file name is the writer's suggestion only; the SEO rule is in seo.md section 2.8.

Check: a list of every image in the sheet, each with its alt text or `decorative`. No image is left without a row.

### Step 9. Review and hand-off

Section 14 has the checklist. The writer does the review in this order, and writes the result into `content/09-review.md`:

1. Read each page aloud once, or with the readability check (section 13). Mark any sentence the visitor would stop at.
2. Check every fact against its source on the sheet. A fact with no source is removed or marked `Give to: Marcos`.
3. Check every link: the link text says where it goes.
4. Check the word list and tone guide are followed.
5. Hand over: see section 15.

## 3. Plain words

- Short words first. "Use" not "utilize". "Help" not "facilitate". "Start" not "commence".
- One idea per sentence. Split a sentence that has a "however" and a "therefore" in it.
- Active voice: "We fix the roof" not "The roof is fixed by us". Passive is allowed only when the doer does not matter.
- No jargon unless the audience uses it (the word list decides). A trade word is explained once, in the page's first use.
- No empty words with no proof: "best", "leading", "innovative", "solutions", "world-class", "trusted" are removed unless a source backs them on the sheet.
- Check with the readability check in section 13. Target for the visitor: a reading level a 12-year-old can follow. This is a target of this team (our check), not a claim of conformance.

## 4. Headings

- One h1 per page, which names the topic (seo.md section 2.7). Use the search terms from SEO in it, once, in plain words.
- h2 for the main parts, h3 for the parts of a part. No heading used for style.
- A heading describes the text under it: "How long a roof repair takes" not "Our process".
- Do not skip levels. A question as a heading is allowed when it is the visitor question from step 1.

## 5. Links

- The link text says where it goes, in its own words: "Read our roof repair prices" not "Click here" and not "Learn more" alone (WCAG 2.4.4).
- A link to another page of the site uses the target page's own words.
- An external link is marked on the sheet with its address and the reason; it opens in the same tab unless the developer has a reason to change that.

## 6. Numbers, dates, prices and addresses

Use the format the theme's components expect (issues #23 and #24). Write the value on the sheet in the format in the table; the developer enters it as shown.

| Kind | Sheet value | Example |
|---|---|---|
| Price | Number with currency code, no thousands separator in the sheet | `1250` and currency `USD` |
| Date | ISO format `YYYY-MM-DD` | `2026-12-08` |
| Phone | Digits with country code, shown as the client writes it | `+1 303 555 0100` |
| Email | The address, lowercase | `hello@example.com` |
| Address | One line per part: street, city, region, postal code | as on the business's registration |
| Hours | Day, then time range in 24-hour format | `Mon-Fri 08:00-17:00` |
| Percentage | Number with a percent sign | `35%` |

A price or a date shown on the page must match the structured data (seo.md section 2.9). The writer writes both values on the sheet.

## 7. Privacy, consent and sensitive claims

- Say what is collected and why, on the form, in one line (section 2, Step 7).
- Do not write a claim about the law, a guarantee or a certification that the client has not shown proof of.
- No fake reviews, no invented client names, no invented numbers. A review is used only with the reviewer's written OK and the date. A rating shown with a number needs its source.
- No medical, legal or financial promise. If the business is in such a field, Marcos decides the wording (Give to: Marcos).

## 8. Calls to action and conversions: what not to do

- No pop-up in the copy. The writer does not write pop-up text; that is a component decision (the theme's, not the site's).
- No countdown or "only 2 left" unless the client shows the true count and its source.
- No text that tricks the visitor into a click.

## 9. Templates

### 9.1 Page brief

Copy this block into `content/brief-<page-slug>.md` and fill every line. A line with no answer says `none` and is not left blank.

```
Page: <title of the page, as the visitor sees it>
URL: </exact-url-from-sitemap>
Page type: home | service | about | contact | thank-you | 404 | search | blog | case study | local | legal
Topic (from SEO): <one sentence>
Intended searcher (from SEO): <one sentence>
Search terms to use (from SEO): <term 1>, <term 2>
Visitor questions this page answers (from step 1): <q1>, <q2>, <q3>
Primary call to action: <label, from step 6> -> <where it goes>
Secondary link: <label> -> <where it goes>, or none
Facts this page states: <fact> | source: <where it came from>
Images: <file name> | alt: <text or decorative>
Components the designer chose: <list, from the cases page>
Title (60 characters or fewer): <text>   (count: see section 13)
Description (160 characters or fewer): <text>   (count: see section 13)
Notes for SEO or the developer: <text or none>
```

### 9.2 Content sheet row

The content sheet is one table per site, in `content/sheet-<site-slug>.md`. One row per field value. Columns:

| Page | Field | Value | Format | Source | Status |
|---|---|---|---|---|---|

- **Page**: the URL from the sitemap.
- **Field**: the field name the developer enters (for example `headline`, `intro`, `phone`, `alt:hero`).
- **Value**: the text, exactly as to be entered, with the formats of section 6.
- **Format**: `text`, `rich text`, `number`, `date`, `url`, `email`, `image`, `alt text`.
- **Source**: a link, a file name, or `client input, <date>`. A fact value with no source says `none` and is not used.
- **Status**: `draft`, `reviewed`, `approved by client`, or `blocked (Give to: Marcos)`.

### 9.3 Alt text row

Part of the content sheet. One row per image.

| Image file | Used on | Alt text | Decorative? |
|---|---|---|---|
| `hero-roof-crew.jpg` | `/services/roof-repair/` | `Two technicians fixing a roof vent on a house in Denver` | no |
| `divider-wave.svg` | home | (empty) | yes |

## 10. Entering content into WordPress

The content sheet is the writer's output. The entry into WordPress is done with marccent-content (the wp plugin for fields, post types and loops; `marccent-content/README.md`):

1. A site's fields are **field groups** (Fields > Field groups). Their names come from the sheet's Field column. A text the page shows once is a field of a page or of the site (site content, edited under Site content). A repeating text (services, offices, team, questions) is a repeating group: one row per item. A thing with its own URL and its own search meta (a service page, a case study, a post) is a **post type**; the sheet's Page column names it.
2. Each field's type matches its Format column: text, several lines, rich text, number, URL, email, date, image, choice from a list, location.
3. Rules set on a field (required, unique) are written on the sheet in the Notes column of the brief, so the developer sets them.
4. Sources that come from another site (a reviews API, for example) are set by the developer under **Fields > Sources**. The writer does not add a source. A source pulls only when someone presses **Pull now**; an item the team typed by hand is kept.
5. A kit (`marccent-kits`) can carry field groups, post types and sample rows. A kit is imported with Tools > Marccent export. The writer does not write kit files; if a site's copy needs a kit, the writer asks Give to: Code in marccent-kits through the developer.
6. The developer types the values into WordPress, or imports them. **Who types into wp-admin is an open decision (section 16).** Until Marcos decides, the developer enters the values and the writer checks the entered page against the sheet (QA, step 9 of section 2).

## 11. Blog posts and guides

**Blog plan.** One file per site, `content/blog-plan.md`:
- A list of topics, each with the SEO topic and the intended searcher (seo.md section 2.1). No two posts on one query.
- A cadence set by the client (for example one post per month). The writer does not set one for the client.
- Each planned post has: the title (60 characters or fewer), the description (160 characters or fewer), the author (a real person with permission to be named), and the date it is due.

**Post structure.** Introduction (the problem in the visitor's words, in two or three sentences); the answer in the first screen; the steps or parts with h2s; one example with a real number or a real case; a list of questions answered; one call to action at the end; the author line.

**Length.** No target number of words is set by this file. A post is as long as the answer needs. Our check: a post with fewer than 300 words is reviewed by the SEO role to see whether it answers the topic.

## 12. Case studies

Only with the client's written OK. One file per case, `content/case-<slug>.md`:

```
Client: <name, or "a local <kind of business>" if no permission to name>
Permission to name and publish: yes, <date>, <how it was given> | no
Starting problem: <one sentence, the client's words>
What was done: <three to five short points, real work only>
Result: <number and unit, with the date it was measured and the source>
Quote from the client (if any, with permission): "<quote>", <name and role>
Photos: <file names, with alt text in section 9.3 form>
Call to action: <label> -> <where>
```

A result with no measurement is written as "The client reports <result>", never as a fact.

## 13. Checks the writer runs

Each check is a command or a page to look at. The result is written in the review file (step 9).

**Title and description length (Rank Math limits, decided by Marcos 2026-12-01):**
- Title: 60 characters or fewer.
- Description: 160 characters or fewer.

Count with `wc -m`, which counts characters, not bytes. Example, in a shell:

```
printf '%s' 'WordPress care plans for small shops | Marccent' | wc -m
```

The number printed must be 60 or less for a title. Write the command and the number in the review file. Yoast measures pixels, not characters, and is not used here (seo.md section 2.3); the limits above are the team's character limits.

**Alt text length:** the same command, 125 characters or fewer (our check).

**Readability:** a check of the sentences: the average words per sentence, and the number of sentences over 25 words. A tool such as a readability checker may be used when it is available to the team; the tool name and version go into the review file. If no tool is used, the writer counts by hand on three sample paragraphs and writes that it did so.

**Links:** every link on the page has text that names its target (section 5). Check by reading the sheet's link column.

**Facts:** every fact in the sheet has a source. Check by reading the Source column: a row with `none` in a fact field is a finding.

## 14. Checklist

Copy into `content/09-review.md` and tick each line with the result.

- [ ] Step 1: audience file has the one-sentence summary, three or more visitor questions, a word list, and both claim lists
- [ ] Step 2: every sitemap row follows seo.md section 2.2 and has one topic
- [ ] Every page has a brief (section 9.1) with one primary call to action
- [ ] Every page type in the sitemap has copy written by the rule for its type (section 2, step 4)
- [ ] One h1 per page; headings in order (section 4)
- [ ] Every fact has a source on the sheet; no fact with source `none`
- [ ] Every price, date and phone is in the format of section 6, and matches the visible text
- [ ] Every link text says where it goes (section 5)
- [ ] Every image has an alt text row or `decorative` (section 9.3); each alt is 125 characters or fewer
- [ ] Every title is 60 characters or fewer; every description is 160 characters or fewer (section 13); the counts are written
- [ ] Every form field has a visible label; every error message says what to fix; the consent line is written (section 2, step 7)
- [ ] Every testimonial, client name and photo has written permission with its date
- [ ] No claim is in the copy that is in the "cannot prove" list
- [ ] Readability check run and its result written (section 13)
- [ ] Spanish version: see section 17; its status is written even when it says "not in scope"

## 15. Hand-off to the next roles

The hand-off is a file in the site's notes folder, not a chat message (roles/README.md). It holds the content sheet, the briefs, the alt text rows, and the review file.

- **To the SEO role:** the final title and description of each page, with their counts; the headings; the list of pages whose copy changed after SEO's brief.
- **To the Designer:** the copy length per block of each page, so the layout has room for it; the calls to action; any page whose copy does not fit the chosen components.
- **To the Developer:** the content sheet, in the field and format columns, with every value ready to enter; the alt text rows; the form texts; the list of field rules.
- **To QA:** the list of text items to check on the page (the headings, the form labels, the error messages, the thank-you text), so QA can compare the entered page with the sheet.
- **To Marcos:** every `Give to: Marcos` line, one list, once per round.

A change to copy after the hand-off goes back through the sheet first. The developer enters only what the sheet says.

## 16. Open points for Marcos

1. **Who types the content into wp-admin.** Options: (a) the developer enters every value from the sheet (recommended: one person sees every value once, and the sheet is the record); (b) the writer enters the values with its own login, which adds a role to the site's users and a step to the feature check. Give to: Marcos. Decision needed before the first site.
2. **Readability and sentence targets (section 3, section 5 item 3, section 13).** The 15-word average, the 25-word limit and the 125-character alt limit are proposals of this team (our check). They need Marcos's OK before a test enforces them.
3. **Spanish version.** Section 17 describes the process. Its timing and whether a site is bilingual from launch is Marcos's decision (the business plan holds it). Give to: Marcos.
4. **Legal text.** Privacy and terms are written from the client's practice and checked by the client's own adviser. Marcos decides whether the business checks this itself. Give to: Marcos.

## 17. Spanish version (process only; timing is Marcos's decision)

The process, once a site is bilingual:
1. The English copy is final and approved (section 14) before translation starts. A change to English after translation is marked on the sheet as a change to both.
2. Each language is a separate content sheet, `content/sheet-<site-slug>-es.md`. The same page list, the same field names, and the same order of rows.
3. Translation is written by a writer who reads Spanish as the audience does, not word for word. The same checks (sections 3 to 13) run in Spanish. The word list is written again for Spanish.
4. Each Spanish page has its own title (60 characters or fewer) and description (160 characters or fewer), not a translation of the English length.
5. Each page's `hreflang` for both versions is set by the developer (seo.md section 2.7, item 5). The writer lists the pairs on the sheet.
6. A second person who reads Spanish as a native speaker reviews the Spanish sheet. Give to: Marcos for who that is, until the team has one.

## 18. What this role does not do

- It does not choose the topic of a page (SEO), the look (designer), the build or the entry into WordPress (developer, with the decision in section 16), the tests (QA), or the server (devops).
- It does not write code, CSS, or a copied component. A copy that needs a new block or a setting is a `ticket` or `feature` issue in marccent-theme, never a workaround in the text.
- It does not publish. Publishing a page is the developer's step after QA.

## Tools

The tools this role uses. The full table with cost and status is [TOOLS.md](TOOLS.md).

| Tool | What the writer uses it for | Cost | Status |
|---|---|---|---|
| WordPress block editor | Entering the copy, headings and alt text (section 10) | Free (part of WordPress) | In use on the wp stack |
| Rank Math | The title and description fields, with the limits in this file (section 13) | Free core | In use on the wp stack |
| `wc -m` (shell) | Counts characters for the title, description and alt text checks. Counts characters, not bytes | Free (standard on Linux and WSL) | In use |
| Google Search Console | The search terms people use, from SEO's list (section 1) | Free | Used by SEO; the writer reads the list |

Rules for this role's tools:
- Use the length commands in section 13 and write the number in the review file.
