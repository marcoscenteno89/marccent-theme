# WordPress adapter: rules for building WordPress themes and plugins

**Summary:** This is the rulebook for the WordPress adapter (Marccent Blocks, Marccent Content, marccent-wp). It sets out what WordPress requires and recommends, cites the official sources, and says how each rule applies to Marccent. It is docs only. Code changes go to Code through a task in `docs/tasks/`.

Status: guideline (docs only). Researched 2026-12-08 from the official WordPress handbooks. Sites are inactive until Marcos asks for work on one (PRODUCT-LINE.md section 3). Read this before changing any WordPress code. Rules in PRODUCT-LINE.md win over this file where they differ (section 6 below lists the conflicts).

Scope: the three WordPress projects.

| Project | What it is | Plugin or theme |
|---|---|---|
| marccent-blocks | The core WordPress plugin: styles, runtime, blocks | Plugin |
| marccent-content | Field groups, post types, Loop, schema | Plugin (depends on marccent-blocks) |
| marccent-wp | The page frame: templates, header and footer parts, `theme.json` | Block theme |

---

## 1. Sources (the authority for every rule below)

Use only these. A rule without a source here is not a WordPress rule; it is a Marccent rule.

- Theme Handbook, global settings and `theme.json`: https://developer.wordpress.org/themes/global-settings-and-styles/introduction-to-theme-json/
- Theme Handbook, including CSS and JavaScript: https://developer.wordpress.org/themes/basics/including-css-javascript/
- Plugin Handbook, security (escaping): https://developer.wordpress.org/apis/security/escaping/
- Plugin Handbook, security (validation): https://developer.wordpress.org/apis/security/data-validation/
- Plugin Handbook, nonces: https://developer.wordpress.org/apis/security/nonces/
- Plugin Handbook, common vulnerabilities: https://developer.wordpress.org/apis/security/common-vulnerabilities/
- Plugin Handbook, internationalization: https://developer.wordpress.org/plugins/internationalization/how-to-internationalize-your-plugin/
- Plugin Handbook, best practices: https://developer.wordpress.org/plugins/plugin-basics/best-practices/
- Block Editor Handbook, `block.json`: https://developer.wordpress.org/block-editor/getting-started/fundamentals/block-json/
- Block Editor Handbook, block metadata reference: https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/
- Coding standards, JavaScript: https://developer.wordpress.org/coding-standards/wordpress-coding-standards/javascript/
- Coding standards, PHP: https://developer.wordpress.org/coding-standards/wordpress-coding-standards/php/
- Coding standards, CSS: https://developer.wordpress.org/coding-standards/wordpress-coding-standards/css/
- Plugin directory guidelines (apply only if a plugin is submitted to WordPress.org): https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/
- Plugin Check (the official checker): https://wordpress.org/plugins/plugin-check/

Not yet read in full for this version (check before relying on them): the Theme Review Team requirements (https://make.wordpress.org/themes/handbook/review/required/), the Theme Handbook accessibility pages, and the WordPress performance pages. Task: when a rule from them is needed, read the page and add the rule here with its link.

---

## 2. The rules

Each rule: what to do, why, how to check. "Must" is required by WordPress or by Marccent. "Should" is WordPress best practice.

### 2.1 Security (must)

**2.1.1 Escape at output, as late as possible.** Escape every value when it is printed, not before. Use the function for the place it goes:

| Place | Function |
|---|---|
| HTML text | `esc_html()` |
| HTML attribute | `esc_attr()` |
| URL (href, src) | `esc_url()` (saved URL: `esc_url_raw()`) |
| JavaScript string in output | `esc_js()` (prefer `wp_json_encode()` into a data attribute) |
| Textarea | `esc_textarea()` |
| HTML that must keep some tags | `wp_kses_post()` or `wp_kses()` with an allow list |

Why: a variable can change between being escaped early and being printed; late escaping is also easier to review (Escaping Data page).
Check: every `echo` or `print` in PHP has one of the functions above in the same expression.

**2.1.2 Validate and sanitize input before use.** Read input with `$_GET`, `$_POST`, `$_REQUEST`, `$_COOKIE` only through a sanitizer or validator. Use a safelist with strict types (`===`, `in_array( $x, $list, true )`), not a blocklist. Sanitizers named on the validation page: `sanitize_key()`, `sanitize_title()`, `sanitize_html_class()`. Validators named there: `is_email()`, `term_exists()`, `in_array()` strict. (`sanitize_text_field()`, `absint()` and `wp_unslash()` are common WordPress functions but are NOT on the cited pages; check their reference page before relying on them.)
Check: each request read in the PHP has a sanitizer or validator on the same line or the line before.

**2.1.3 Use the database API, never raw SQL with input.** Use `WP_Query`, `get_posts()`, the options API, the meta API. For custom SQL use `$wpdb->prepare()`.
Why: SQL injection (Common Vulnerabilities page).

**2.1.4 Nonces protect forms and admin actions against CSRF.** Create with `wp_nonce_field()` (forms), `wp_nonce_url()` (links), `wp_create_nonce()` (other). Verify with `check_admin_referer()` (admin), `check_ajax_referer()` (AJAX), `wp_verify_nonce()` (other). Use a specific action string.
Rule: a nonce is NOT an access check. It must be paired with 2.1.5. Nonces do not stop replay.

**2.1.5 Check capabilities on every action that changes data.** `current_user_can( 'manage_options' )` (or the narrower capability) before saving, deleting or changing a setting. Never rely on the nonce or on a hidden form field for permission.
Check: every REST route and admin handler has a `permission_callback` or a `current_user_can()` call.

**2.1.6 Prefix every global name.** Functions, classes, global variables, options, transients and custom post types get a unique prefix of at least four letters (five recommended). Do not use `wp_` or double underscores. Hook names are not in the handbook's required list.
Marccent: `marccent_` (five letters) is compliant. Use it for every new name.

**2.1.7 Block direct file access.** Put `if ( ! defined( 'ABSPATH' ) ) { exit; }` at the top of every PHP file that has code outside a function or class, including the main plugin file.

### 2.2 Enqueueing and loading assets (must)

**2.2.1 Enqueue; never hard-code.** Load styles and scripts with `wp_enqueue_style( $handle, $src, $deps, $ver, $media )` and `wp_enqueue_script( $handle, $src, $deps, $ver, $args )`, hooked to `wp_enqueue_scripts` (front end) or `enqueue_block_editor_assets` (editor). Do not write `<link>` or `<script>` tags by hand in templates.

**2.2.2 Script options go in `$args`.** Since WordPress 6.3 pass `'in_footer' => true` and `'strategy' => 'defer'` (or `'async'`) in the `$args` array, not as a bare boolean.

**2.2.3 Block assets come from `block.json`.** Use `editorScript`, `style`, `viewScript`, `render` as file paths in `block.json`, and register with `register_block_type( __DIR__ . '/build/<block>' )`. The block's `render.php` writes the front-end markup. Use `viewScript` (front end only) for behavior, `editorScript` (editor only) for the Inspector.

**2.2.4 Use the handle of an existing library.** Use WordPress's bundled libraries (React, `@wordpress/*` packages) by their script handle or the `wp-*` dependency list; do not bundle a second copy.

**2.2.5 Inline styles.** `wp_add_inline_style()` and `wp_add_inline_script()` are the WordPress way to add CSS or JS that depends on a handle. They are allowed by WordPress. Marccent does not allow them for the look or behavior of a page (see section 4, conflict C2).

### 2.3 Block themes and theme.json (must for marccent-wp)

**2.3.1 `theme.json` at the theme root.** Set `"version"` to an integer. The intro page (fetched 2026-12-08) says the current API version is 2 and that an omitted key is read as version 1. Re-check that number on the page before any theme.json change, because the API version can move. Add `"$schema"` for editor hints. Keep the file's settings to the theme's design tokens.

**2.3.2 Templates and parts.** Block templates live in `templates/`, template parts in `parts/`. The header and footer are template parts.

**2.3.3 Styles.** Global styles and per-block styles go in `theme.json` where the handbook has a setting for them. Use `styles.blocks` for a block's default look, and block style variations for a choice the editor makes. Do not add a stylesheet that duplicates a `theme.json` setting.

### 2.4 Blocks (must for marccent-blocks)

**2.4.1 One `block.json` per block.** `apiVersion` should be the latest the handbook lists (the handbook says to use the latest unless you have a reason not to). Set `name` with a namespace (`marccent/<block>`), `title`, `category`, and the asset fields in 2.2.3.

**2.4.2 Dynamic blocks render on the server.** A block whose output depends on settings, or on data that changes, uses `render` (a PHP template). A static block saves its markup in the post. Marccent's rule (the server writes every block's markup) is a dynamic block; see section 4, conflict C1.

**2.4.3 Deprecations.** When a block's saved markup changes, add a `deprecated` entry for the old form so existing posts still open. Marccent Blocks already does this (`deprecated.js`); keep the rule.

### 2.5 Internationalization (must for any text a user sees)

**2.5.1 Text domain.** Set `Text Domain:` in the plugin or theme header to the slug, in lowercase with dashes. Pass the text domain as a literal string in every call.
**2.5.2 Translation functions.** `__()`, `_e()`, `_x()`, `_n()`. In HTML attributes use `esc_attr__()`, `esc_attr_e()`; in HTML text use `esc_html__()`, `esc_html_e()`.
**2.5.3 Translator comments.** Put `/* translators: ... */` directly before a call with a placeholder.
**2.5.4 Loading.** Since WordPress 4.6, WordPress.org plugins load translations automatically; `load_plugin_textdomain()` is needed only for files outside WordPress.org.

### 2.6 Coding standards (should; required by the WordPress.org review)

**2.6.1 PHP.** Follow the WordPress PHP standard (`https://developer.wordpress.org/coding-standards/wordpress-coding-standards/php/`). Not read in full for this version: before a PHP style change, open the page and copy its rule here. Known from the standard's usual form: tabs, spaces inside parentheses, `array()` syntax. Do not change existing PHP style in a PR that has another goal.
**2.6.2 JavaScript.** Tabs; single quotes; semicolons always; braces on every block; `const` by default, `let` when reassigned, no `var`; `===` only; camelCase names. Lines under 80 characters, never over 100. A JSHint config (`.jshintrc`) is the checker in the handbook.
**2.6.3 CSS.** Follow the WordPress CSS standard (link in section 1). Lowercase properties, one selector per line in lists, consistent indentation.
**2.6.4 Documentation.** Each PHP function and class has a docblock (inline documentation standards, see section 1).

### 2.7 Performance (should; not sourced from the cited WordPress pages, Marccent practice)

- Load a script or style only on the pages that use it. Marccent Blocks already does this (its README: "Each page loads only what it uses").
- Use `defer` or `async` (2.2.2) for scripts that do not block rendering.
- Give every image `width` and `height` attributes (also in Developer role step 5).

### 2.8 Accessibility (should; not sourced from the cited WordPress pages; the WCAG rule in TESTING.md is the real gate)

- Use semantic HTML and the theme's components (they already carry ARIA where needed).
- Test with axe and the keyboard (TESTING.md). Do not remove the focus outline without a visible replacement.

### 2.9 Review and release (must if a plugin or theme is submitted to WordPress.org)

- Plugin directory: GPL-compatible license; code mostly readable (no minified-only code without source); no tracking without consent; no code loaded from third-party systems at runtime; no spam in readme; the version number goes up with each release; use WordPress's bundled libraries (2.2.4).
- Check the code with **Plugin Check** before a release (the plugin at https://wordpress.org/plugins/plugin-check/). The WP-CLI form is `wp plugin check <slug>`; this is not verified on a live site yet, so run it once and record its output before relying on it. A failing check is a blocker for WordPress.org submission.
- Marccent is not submitted to WordPress.org (sites are private). The directory rules are the target standard, not a gate, until Marcos decides otherwise. Ask before changing that.

### 2.10 Testing (should; the Marccent rule in TESTING.md is a must)

- PHP: run the markup tests in marccent-blocks (`npm run test:markup`) and the posts test (`npm run test:blocks`).
- Editor and front end: Playwright (TESTING.md). Chrome checks the cases page (WORKING.md).
- Plugin Check (2.9) before each release.

---

## 3. How these rules map onto Marccent's architecture

**3.1 marccent-theme is the core.** It is vanilla JS only, has no React, and ships `dist/` (PRODUCT-LINE.md section 4, rule 11). WordPress has no rule against a theme's own vanilla JS; it does require 2.2 (enqueue) and 2.6.2 (JS standards). The theme's `dist/` is what marccent-blocks loads.

**3.2 marccent-blocks is the core WordPress plugin.** It is the one place WordPress gets the theme (its README). It registers the theme's styles and runtime once (`marccent` handle) and the blocks with `block.json` (2.2.3, 2.4.1). Marccent Content and marccent-wp depend on it through `Requires Plugins` instead of bundling a copy. This fits rule 2.2.4 (use a bundled or shared handle rather than a second copy).

**3.3 marccent-content** is a plugin. It follows the same rules for prefixes (2.1.6), capabilities (2.1.5), nonces (2.1.4) and escaping (2.1.1).

**3.4 marccent-wp is a block theme.** It is the page frame only: `theme.json` (2.3.1), templates and parts (2.3.2). Styles come from marccent-blocks, not from the theme's own stylesheet (see conflict C3).

**3.5 Vanilla JS only.** A block's editor code uses React because the WordPress block editor is React (`@wordpress/element`), not because Marccent does. That is allowed: section 4, rule 11 says adapters may use React, and a React wrapper lives in the adapter. The theme's behavior stays in vanilla `core/`.

**3.6 No site.css.** Marccent's rule (PRODUCT-LINE.md section 4, rule 1) forbids own CSS and JS for a page's look or behavior. WordPress needs a few files that are not "look or behavior" (block `style`/`editorScript` from 2.2.3). See conflict C2.

---

## 4. Where the rules conflict with Marccent decisions

Each conflict names the rule and the fact. Marcos decides which one wins. Until he does, the Marccent rule holds and the conflict is listed in the PR that adds this file.

**C1. Static vs dynamic blocks (2.4.2): wording only, no rule break.**
WordPress: a dynamic block renders in PHP at view time; a static block saves its markup in the post. Marccent: the server writes every block's markup at view time, and a post stores only settings. That is the dynamic model. Recorded so no one applies the static model (saving markup in the post) by mistake.

**C2. Inline styles and own JS (2.2.5, 2.2.3) vs PRODUCT-LINE.md section 4, rule 1. A real conflict.**
Rule 1 bans `wp_add_inline_style` for a page's look and any plugin `assets/*.js`. WordPress's `block.json` needs `editorScript`, `style` and `viewScript` files for a block to work in the editor and on the front end.
Fact: marccent-blocks loads its block scripts and styles through `block.json` from the theme's build output. Those are the theme's own built files, not a site's own code, so they should fit. The rule does not say so, and as written it reads as a ban.
Decision needed (Marcos): does the rule allow block `editorScript`, `style` and `viewScript` files built from the theme's sources? Recommendation: yes, and restate rule 1 as "no own look or behavior; the theme's build output is allowed".

**C3. marccent-wp's own stylesheet (possible, not confirmed).**
A WordPress block theme needs a `style.css` with the theme header (name, version). Marccent's marccent-wp has no look of its own (its README). Whether a header-only `style.css` is required or only customary is not confirmed from the cited pages (the Theme Review requirements page was not read). Recommendation: keep a header-only `style.css` with no rules, and check the Theme Review requirements before a theme release.

**C4. Theme vanilla-only (PRODUCT-LINE.md section 4, rule 11) vs the block editor being React.**
Not a break: the rule covers marccent-theme, and adapters may use React. Recorded so the theme never gets an editor React bundle.

**C5. Plugin directory rules (section 2.9) vs Marccent's private distribution.**
The directory rules (for example, 18 guidelines, rule 17: respect trademarks and project names) apply only if a plugin is submitted. Marccent does not submit. Decision needed: do we follow the directory rules as the standard anyway? Recommendation: yes, because the same code may be sold or handed to clients later.

**C6. Prefix length.** Marccent's `marccent_` prefix satisfies the four-letter minimum. No conflict.

**C7. JS style.** WordPress's JS standard is tabs and single quotes. Marccent's JS style is not written down in the docs read so far. Decision needed: adopt the WordPress JS standard for the WP adapter's JS (the blocks plugin and the theme's `dist` source), or keep Marccent's own style. Recommendation: adopt the WordPress standard for PHP and for the adapter's own JS, and keep the theme's JS as it is until a separate decision.

---

## 5. Checklist for a WordPress change (for Code and for review)

- [ ] Every printed value is escaped with 2.1.1's function.
- [ ] Every request value is sanitized or validated (2.1.2).
- [ ] Every changing action checks `current_user_can()` and a nonce (2.1.4, 2.1.5).
- [ ] Every new name has the `marccent_` prefix (2.1.6).
- [ ] Every PHP file with code outside functions has the `ABSPATH` guard (2.1.7).
- [ ] Assets are enqueued or registered in `block.json`, never hard-coded (2.2).
- [ ] Every user-facing string uses a translation function with the text domain (2.5).
- [ ] `npm run test:markup`, `npm run test:blocks` and Plugin Check pass (2.10).
- [ ] No conflict C1 to C7 is broken without Marcos's decision (section 4).
