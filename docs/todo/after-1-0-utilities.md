# After 1.0: utilities as groups, scroll animations, and two of each per site

Status: not started. Every item waits until the freeze ends (1.0.0 released, PRODUCT-LINE.md section 3). Hub wrote this
on 2026-12-02 from Marcos's request. Each item below is a GitHub issue labeled `after 1.0` (see the issue links in the
PR that added this file). Work them core first (AGENTS.md, top): A, B and C are in marccent-theme; D is in marccent-theme
too, because the site template lives in `docs/site-template/` (PRODUCT-LINE.md, #241 note).

## The idea, in plain words

A site design is a set of utilities that go together: its buttons, its hovers, its scroll animations, its fonts. Today
the hovers are one file (`styles/hovers.css`, about 40 `.hover-*` classes). Marcos wants each utility to work two ways:

1. **Standalone:** one class on one element does one thing (`.hover-grow` on a card). This already works and must keep working.
2. **Grouped:** a design picks one of each group, and the group is one setting, like a font. A site can switch the whole
   group in the settings without touching the markup.

## A. Split the hovers into groups (theme)

- Sort the `.hover-*` classes in `styles/hovers.css` into named groups (for example: "lift", "outline", "fill", "spin").
  Write the list in `docs/PRODUCT-LINE.md` section 12 and in the file's header comment.
- Each class keeps working alone. No class may depend on another group's class to work.
- The group becomes the `choices` of the settings that offer hovers today. In `markup/settings.json`, Card, Menu and Orbit
  list hover classes (checked by Hub, 2026-12-02); the same list must be used for each setting, so they match.
- Add one case per group to `markup/cases.json` so Chrome can check each group on the cases page.
- Hub decision needed before Code starts: the exact group names and which classes each holds. Until then, Code does not
  rename or move any class.

## B. Scroll animations as a new utility family (theme)

- New family: its own stylesheet (for example `styles/scroll.css`), a class prefix (proposed `scroll-`, to confirm),
  a list in `markup/settings.json` `choices`, and a line in PRODUCT-LINE.md section 12. This follows the rule for a new
  kind of utility (section 12).
- Behavior: an element animates in when it scrolls into view. It needs JS (an IntersectionObserver in `core/`), started
  by its class, the same way `core/pointer.js` starts the pointer hovers.
- Reduced motion: when the visitor prefers reduced motion, the element shows at once with no animation.
  Use the shared helper in `core/motion.js`.
- Groups, as in A: each group is one set of scroll animations (for example "fade", "slide", "zoom").
- Decision needed before Code starts: the prefix (`scroll-` proposed) and the first set of groups.

## C. A settings switch for each group (theme and the editor)

- Each group (hovers, scroll animations, and the other utilities that group) gets one setting, the way fonts are switched
  in the editor today. Choosing a group sets its classes on the components that take it. A site can change it in the
  settings, and the markup stays the same.
- The group setting uses the settings system (`markup/settings.json`, `markup/common-settings.json`), with its `choices` from A and B.
- The adapters only offer the setting and write the class (PRODUCT-LINE.md rule 6). No adapter copies a group's CSS.

## D. Every site ships two of each: basic and cta (docs, site template)

- Rule for the site template: a new site starts with two of each kind, a **basic** mode and a **cta** mode. The kinds are
  buttons, hovers, scroll animations, and the other utility groups from A to C.
- Meaning (Marcos, 2026-12-02): the basic mode is the default look. The cta mode is the one that draws more attention
  than the default (for a call to action). Within each kind, the site has many choices available; these two are the
  defaults it starts with (reading A, confirmed by Marcos).
- Naming, decided 2026-12-10 (Marcos, "yes basic cta"): the two defaults are named `basic` and `cta`. Not `primary` and `secondary`, which already name the palette colours. The template uses these names.
- Write this in `docs/site-template/` (the template's README and `content-rules.md`) and in `docs/SITES.md`, so every
  adapter and site reads it.
- It changes nothing in the code. The template and the settings it writes follow from C.
- Done when: the template's README lists the two-of-each rule, each kind has a basic and a cta value, and
  `npm run conformance` still passes.

## Order

1. Freeze ends (1.0.0 released).
2. A (group the hovers, with the Hub decision on names) and B (scroll family, with the Hub decision on the prefix).
3. C (the settings switch) after A and B.
4. D (the template rule) after C.
5. Adapters (blocks, content, wp) only after the theme work above is released (PRODUCT-LINE.md section 4.4).
