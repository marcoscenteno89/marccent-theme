# New-site template

Guidelines for building a new site's content on Marccent, taken from how rc-imp was built. It says how content is
organized and built, not what it says: each site writes its own copy and uses its own photos.

The step-by-step process (a new site, or a clone of one already on the web: infrastructure, content folder, import,
settings, QA, commit) is in [BUILD.md](../processes/site-template-build.md).

## Rules

The rules (settings in the database, content as code, the Loop for anything that repeats, one source per fact,
Marccent's blocks, contrast) are in RULES.md (in the wp repo, docs/RULES.md) at the root of the repo, with the Marccent-wide ones.

## A site's content folder

(WordPress only) This section is for the WordPress adapter.

(WordPress only) The commands and code in this block are the WordPress adapter's.
```
sites/<site>/content/
  business.json   the business → Site content (the Business groups, types.json's)
  types.json      fields and field groups (post types only if needed) → Marccent Content's spec
  *.js            the data: services, cities, projects/photos… one file per kind of thing
  media.json      uploads: file → { id, url }
  alts.json       file → alt text
  embeds.json     HTML that can't be blocks yet: RULES.md B6's exceptions (none, ideally)
  site.css        the site's own look (hover effects, alignment) → its Additional CSS
  spec.js         builds each page as blocks [ name, attrs, inner ] and writes build/meta.json
  import.php      wp eval-file: options, types, pages, posts, terms, meta, menu, header/footer
  build/          generated (gitignored): content.json, meta.json
```

## Fields and field groups (types.json)

(WordPress only) This section is for the WordPress adapter.

(WordPress only) Model whatever repeats so the Loop can list it, with as few post types as possible:

- (WordPress only) **Field groups** (as ACF): a named set of fields put on post types (`"page"`), on one page by slug
  (`"page:gallery"`) or on the site (`"options"`, edited under Settings → Site content). With `"repeat": true` it's
  a list of rows: a gallery's photos, offices, team members, reviews. One group's field anywhere: `{{ office.phone }}`.
- (WordPress only) **Fields on pages**: values a page carries for the cards that list it (e.g. a service page's `card` text and
  `icon`). Service cards are a Loop over the pages under Services.
- (WordPress only) **Post types**: only for items that need their own page. Cities are the site's `city` type (Fields → Post types); their details
  are a **City details** field group on it (`region`, `state`, `state_code`, `county`, and
  `nearby`: a relation to other cities), so they're edited in wp-admin and Loops can filter and follow them.

(WordPress only) The commands and code in this block are the WordPress adapter's.
```json
"city_details": { "label": "City details", "on": [ "city" ], "fields": {
  "region": { "type": "select", "options": [ "eastern-idaho", "…" ] }, "state_code": {},
  "nearby": { "type": "relation", "to": "city", "multiple": true } } }
```

(WordPress only) The commands and code in this block are the WordPress adapter's.
```json
"groups": {
  "photos": { "label": "Photos", "repeat": true, "on": [ "page:gallery" ],
    "fields": { "image": { "type": "image" }, "caption": {}, "service": { "type": "select", "options": [ "…" ] },
                "featured": { "label": "Also shown on", "help": "home, a service slug…" } } },
  "office": { "label": "Office", "on": [ "options" ], "fields": { "phone": {}, "lat": { "type": "number" }, "long": { "type": "number" } } }
}
```

(WordPress only) import.php writes the rows from the data files (`update_post_meta( $page, 'photos', $rows )`, or the
`mcc_<group>` option for the site's). When `types.json` changes it saves it and reruns itself, since fields and
groups only register on the next load.

## The Loop

(WordPress only) This section is for the WordPress adapter.

(WordPress only) The commands and code in this block are the WordPress adapter's.
```js
const loop  = ( attrs, item ) => B( 'marccent/loop', { orderBy: 'menu_order', order: 'asc', ...attrs }, item );
const field = ( key, attrs = {} ) => B( 'marccent/field', { key, ...attrs } );

// A card per service page (posts).
loop( { postType: 'page', parent: 'services', perPage: 4, cols: 4 }, [
	card( [ icon( '{{icon}}', '{{title}}' ), h( 3, '{{title}}' ), p( '{{card}}' ), button( '{{title}}', '{{link}}' ) ] ),
] );

// One service's photos (rows of the gallery page's Photos group).
loop( { source: 'photos', from: 'gallery', where: 'service=flatwork', perPage: 48, cols: 3, empty: 'Photos coming soon.' }, [
	field( 'image' ), field( 'caption', { className: 'fs-sm' } ),
] );

// The photos a page features.
loop( { source: 'photos', from: 'gallery', where: 'featured~home', perPage: 4, cols: 4 }, [ field( 'image' ) ] );

// A button per city of a region (City details' Region). content-start: the buttons keep their height in a tall card.
loop( { postType: 'city', where: 'region=eastern-idaho', perPage: 50, cols: 2, gap: 'gap-sm content-start', excludeCurrent: false }, [
	button( '{{title}}, {{state_code}}', '{{link}}', 'location-dot', 'light' ),
] );

// A city's nearby cities (its relation), in the order they were picked.
loop( { postType: 'city', relation: 'this.nearby', orderBy: 'post__in', cols: 3 }, [ button( 'Concrete in {{title}}', '{{link}}' ) ] );
```

- (WordPress only) Rows: `source` (the group), `from` (a page's path, `options` for the site's, empty for the page being viewed),
  `where` (`field=value`, `field~value` for a comma-separated list, several joined by `&`), `perPage`, `offset`,
  `cols`, `gap`, `empty`. Rows keep their saved order.
- (WordPress only) Posts: `postType`, `perPage`, `orderBy`, `order`, `taxonomy` + `terms`, `parent`, `where` (on its fields),
  `relation` (`this.<field>`: the posts the current one points to, with `orderBy: 'post__in'` to keep their order;
  `<field>`: the posts pointing to it), `offset`, `excludeCurrent` (on by default: a service page's "other
  services" leaves itself out), `cols`, `gap`, `empty`.
- (WordPress only) Values (`{{ key }}` in any block's text or attributes, or `field( key )`): in a row, its fields (`caption`,
  `image`, `image:medium`, `image:alt`); for a post, `title`, `excerpt`, `content`, `link`, `date`, `image`,
  `image_alt`, `terms:<taxonomy>`, its fields; anywhere, `group.field`. Formats after a bar:
  `{{ price | currency }}`, `number`, `date`, `upper`, `lower`, `words:<n>`, `raw`.
- (WordPress only) Words around a token are fine: `h( 3, '{{title}} in Pocatello' )`.
- (WordPress only) A list inside a sentence is an inline loop, not a Loop block: `p( 'We serve {{ each:city?region=eastern-idaho | separator=", " }}{{ title }}{{ /each }}.' )`;
  the separator only between items, `{{ else }}` when there are none, `{{ count:city }}` for how many. Never type a
  list of cities or services into copy by hand. (Not in meta that search reads raw, such as a page's FAQ answers.)
- (WordPress only) An image field's alt text is the attachment's own: import.php writes the alts onto the attachments.

## Pages a local-business site has

| Page | URL | Sections (in order) |
|---|---|---|
| (WordPress only) Home | `/` | hero, intro + at a glance, service cards *(Loop)*, why/how we build, where we work *(Loop of cities)*, how it works, recent projects *(Loop of featured photos)*, FAQ |
| (WordPress only) Services | `/services/` | hero, "which service do you need" table, a section per service, what every job includes, FAQ, service areas |
| (WordPress only) A service | `/services/<slug>/` | hero, at a glance + where, types, how it's built + spec table, steps, recent work *(Loop of featured photos)*, FAQ, other services *(Loop)* |
| (WordPress only) A city | `/<areas>/<slug>/` | hero, at a glance, what we do there, services *(Loop)*, local conditions, areas + permits, FAQ, nearby cities |
| (WordPress only) Service Areas | `/<areas>/` | a page: hero, each region (Site content → Regions) with its cities as cards *(nested Loops)*, FAQ, call to action |
| (WordPress only) Gallery | `/gallery/` | intro, a section per service with its photos *(Loop of the Photos rows)* |
| Privacy | `/privacy-policy/` | meta only |
| (marccent-wp only) Header | every page | `marccent/navbar`: the Primary menu, call button, what visitors may change of the theme (Appearance → Marccent theme) |
| (WordPress only) Footer | every page | why us, quote (the Map block, contact cards, form), services and areas link columns *(Loops)*, bottom bar with the profiles *(Loop of the Profiles rows)* |

(WordPress only) The main menu is built by import.php: Services and its pages, Service Areas and its regions (anchors on that page), Gallery.

(WordPress only) **Social links are data.** The business's profiles (Facebook, Instagram, Google…) are **Site content → Profiles** rows
(name, icon, link), and the footer shows them with a Loop of Button blocks (`source: 'profiles', from: 'options'`;
the button's icon `fa-brands fa-{{ icon }}`). Never type social links into a block or a page: a new network or a
changed address is one row in Site content. There's no Social menu and no Social links block.

## Building blocks

(WordPress only) This section is for the WordPress adapter.

(WordPress only) Write pages with small helpers in spec.js (`section`, `grid`, `stack`, `card`, `icon`, `button`, `h`, `p`, `list`,
`table`, `img`, `crumbs`, `facts`, `hero`, `faqBlock`) so every page has the same structure. A helper only puts
blocks together; it never writes HTML (RULES.md B6):

- (WordPress only) Sections alternate surfaces (`surface: 'bg'` / none); the hero is `bg-secondary`. No `bg-gradient`.
- Cards in a grid line up row by row: give them the same blocks and `rows: N` (rc-imp's `alignCards` does it).
- Every inner page starts with breadcrumbs.
- Every icon gets a label (`<what the card is about> icon`); every image a descriptive alt.
- (marccent-wp only) Start sections from the theme's patterns (inserter → Patterns → Marccent: hero, services, why us, gallery, FAQ,
  call to action, contact, locations; `wp-content/themes/marccent-wp/tools/patterns.js`), and copy a card's look
  onto the others with Copy style / Paste style (the block's ⋮ menu).
- (WordPress only) Show and hide with settings, not copies: a block's Visibility (logged in, a date range, screen sizes) and Show if
  (a field's value: `phone!=`).

## Look and feel (every site)

- (marccent-wp only) **The theme is set under Appearance → Marccent theme** (Marccent WP), its own page, never from a page's editor:
  design style, palette and the site's own palettes, light or dark, glass, the default hover, the dark and light
  colors, CSS variables, how long a visitor's own choice lasts, with a live preview of the site. It warns when a
  color fails contrast; nothing changes until Save. import.php only seeds it (`$theme += array( … )`).
- (marccent-wp only) **Colors from the brand, as the palette.** Primary and secondary are set once (Appearance → Marccent theme, seeded by import.php)
  and used as `var(--primary)` / `var(--secondary)`; no color typed into a block or CSS rule.
- **Left-aligned.** Headings, text and buttons start on the left (Marccent centers a button in its cell: site.css
  - (marccent-wp only) The Marccent theme centers a button in its cell; the site's site.css undoes it.
  undoes it). Center only a short band that is one line and one button.
- **Links on a colored band** take the band's text color; a button on it is `light` or `dark`, whichever passes.
- (WordPress only) **A site's own look lives in `sites/<site>/content/site.css`**, saved as its Additional CSS by import.php:
  hover effects, alignment, small touches. Never edit a Marccent plugin or theme for one site; a change every site
  wants goes into Marccent itself. Every effect has a `prefers-reduced-motion` fallback.
- (WordPress only) **Its own hover effects.** Each site picks hovers that suit it (in site.css, or a block's Hover setting), so no two
  sites feel the same.
- **Checked by looking.** After a visual change: screenshots at phone and desktop widths, the hover states, and
  `bin/contrast <site>`.
  - (WordPress only) `bin/contrast <site>` is the WordPress adapters' contrast check.
- **Accessibility, AA everywhere.** Contrast (RULES.md B9), a visible focus ring, every field labelled, every icon and
  image described, nothing that only works on hover, nothing that moves when reduced motion is asked for.

## Search, answer engines, AI (SEO/AEO/GEO)

- The lead paragraph answers what, who and where in one go; the H1 names the service and the place.
- (WordPress only) **SEO is Rank Math's** (installed and set up by `bin/seed`, `bin/rank-math.php`): titles and descriptions, Open
  Graph, sitemaps, `robots.txt`, `llms.txt`, redirects with the 404 monitor, IndexNow. Its **Schema and Local SEO
  modules stay off**: the JSON-LD is Marccent Content's, built from the business (its group's schema mapping) and the pages, the one place for it.
- (WordPress only) Every page has its own title (≤ 65 characters) and description (≤ 160), written by import.php as Rank Math's
  `rank_math_title` / `rank_math_description`, and its FAQ (`questions`, output as FAQPage schema by Marccent Content).
  spec.js warns when a title or description is too long. The business summary heads `llms.txt`
  (`llms_extra_content`).
- Every city page has real local facts (ground, weather, neighborhoods, permits, its own questions), so no two read
  alike.
- Pages link to each other: services ↔ cities, nearby cities, other services.
- (WordPress only) Opening hours go in Site content → Business, the days that differ in Closed days (schema, `[business_hours]`,
  `[open_now]`); several offices are Locations rows, never copies of the business.
- (WordPress only) Moving an old site: every old URL gets a redirect (Rank Math → Redirections), and its 404 Monitor is checked the
  weeks after.
- (WordPress only) IndexNow is Rank Math's Instant Indexing, turned on when the site goes live (off locally: it would announce
  `.localhost` addresses); Google reads the sitemap.

## Tracking and consent

- (marccent-wp only) Tracking codes go in Appearance → Marccent theme → Tracking and cookies (every site, with or without Marccent
  Local), never in a template.
- (WordPress only) Turn on the cookie banner (Consent Mode v2) whenever there's Analytics, Ads or a pixel; tick "Hold the tracking
  codes" for anything that isn't Google's. Put a `#cookie-settings` link in the footer.

## Business rules to confirm with each client

- No street address unless they want it: the city only.
- No years-in-business or other claims that can't be checked.
- Brand colors pass WCAG contrast wherever they're used (RULES.md B9; `bin/contrast <site>`), shifting a shade if needed.
  - (WordPress only) `bin/contrast <site>` is the WordPress adapters' contrast check.

## Keeping the settings in git

(WordPress only) This section is for the WordPress adapter.

(WordPress only) Turn on JSON sync (Tools → Marccent export) or set `MARCCENT_JSON_DIR`: each save writes the settings' parts as JSON
files; commit them with the site, and import a pulled change from the same screen.

## Build and import

(WordPress only) This section is for the WordPress adapter.

(WordPress only) The commands and code in this block are the WordPress adapter's.
```sh
cd wp-content/plugins/marccent-blocks
MARCCENT_SPEC=$PWD/../../../sites/<site>/content/spec.js \
MARCCENT_OUT=$PWD/../../../sites/<site>/content/build/content.json npm run serialize
cd ../../.. && bin/seed <service>
```

(WordPress only) Serialize fails on invalid block markup. Then check the site, `/llms.txt`, `/robots.txt`, the sitemap and the JSON-LD
on a city page.
