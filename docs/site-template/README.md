# Site template: the rules for building a site

Moved here from `wp/new-site-template` (task 023, issue #241), so that every adapter and every site reads the same rules.

The files are copied as written. The only changes are these:

1. A line that starts with `(marccent-wp only)` marks a rule that applies to the WordPress adapter alone (marccent-wp, with Marccent Blocks and Marccent Content). Lines without the mark apply to every adapter and every site.
2. Links that pointed at a file that is not in this folder now point to the moved file, or say where the file is (see "Not moved").

| File | Topic | Applies to |
|---|---|---|
| [BUILD.md](BUILD.md) | The steps to build a site: new, or a clone of one already on the web. Sections 2, 3, 4b.4 to 4b.6, 5, 6 and 8 are WordPress-only; the marked items in the intro's step list, 4a, 4b.3, 4b.5, 7, Monitoring and "When it goes live" are too. | Every adapter for the process; marccent-wp for the marked parts |
| [content-rules.md](content-rules.md) | The rules for the content: the content folder, fields and the Loop, pages, the look and feel, search, tracking and consent, the business rules. Renamed from the template's `README.md`, which would clash with this index. | Every site; the marked parts for marccent-wp only |

## Not moved

- `RULES.md` (the Marccent-wide rules; these files cite its B6 and B9), in the wp repo at `docs/RULES.md`. The template's files link to it. It is not in this PR: it is a separate rule file, and moving it is a separate change.
- The template's own folder, `wp/new-site-template`, stays where it is. This PR does not change the wp repo; the wp repo's template is a dependent (see the PR body).
