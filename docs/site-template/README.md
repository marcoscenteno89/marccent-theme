# Site template: the rules for building a site

Moved here from `wp/new-site-template` (task 023, issue #241), so that every adapter and every site reads the same rules.

The files are copied as written. The only changes are these:

1. A line that starts with a mark applies to some adapters only:
   - `(WordPress only)`: a rule that all three WordPress adapters need (Marccent Content, Marccent Blocks, and marccent-wp).
   - `(marccent-wp only)`: a rule that only the marccent-wp theme needs (its settings in Appearance → Marccent theme, and its patterns).
   Lines without a mark apply to every adapter and every site.
2. Links that pointed to a file outside this folder now point to the moved file, or say where the file is (see "Not moved"). The personal path in the intro of `docs/processes/site-template-build.md` is now "the wp repo's root".

| File | Topic | Applies to |
|---|---|---|
| [BUILD.md](../processes/site-template-build.md) (moved to docs/processes/ on 2026-12-09; the stub was removed 2026-12-24) | The steps to build a site: new, or a clone of one already on the web. Section 3 (the content folder) is for every adapter, with each adapter's path listed in it; its WordPress details are marked. Sections 2, 4b.4 to 4b.6, 5, 6 and 8 are WordPress-only; the marked items in the intro's step list, 4a, 4b.3, 4b.5, 7, Monitoring and "When it goes live" are too. | Every adapter for the process; the marked parts for the WordPress adapters (and marccent-wp where marked) |
| [content-rules.md](content-rules.md) | The rules for the content: the content folder, fields and the Loop, pages, the look and feel, search, tracking and consent, the business rules. Renamed from the template's `README.md`, which would clash with this index. | Every site; the marked parts for the WordPress adapters |

## Every adapter's content folder

`docs/processes/site-template-build.md` step 3 ("Content folder") lists, for each adapter, the path it reads, its files, and where the site's own styling is kept. The WordPress layout (`sites/<key>/content`, with `spec.js`, `business.json`, `types.json` and `import.php`) is marked `(WordPress only)`; the other adapters are listed there with their own path or "none" (issue #259).

## Not moved

- `RULES.md` (the Marccent-wide rules; these files cite its B6 and B9), in the wp repo at `docs/RULES.md`. The template's files link to it. It is not in this PR: it is a separate rule file, and moving it is a separate change.
- The template's own folder, `wp/new-site-template`, stays where it is. This PR does not change the wp repo; the wp repo's template is a dependent (see the PR body).

## Two of each kind: basic and cta (decided 2026-12-10, after 1.0)

Every new site starts with two of each kind: a **basic** mode (the default look) and a **cta** mode (the one that draws more attention). The names are `basic` and `cta`, not `primary` and `secondary`, which already name the palette colours (Marcos, 2026-12-10: "yes basic cta"). This is after 1.0 work: nothing here changes the template until 1.0 is released. The full list is in `docs/todo/after-1-0-utilities.md`, section D, and the decision is in `docs/PRODUCT-LINE.md`, section 9.
