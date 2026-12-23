# Task 002: Generate HubL module fragments from markup/reference.json
Status: blocked
Repo: marccent-hubspot
Issue: none
Branch base: master
Give to: Code in marccent-hubspot
Blocked by: none (blocked by the marccent-theme 1.0 release and task 001 of this repo)
Needs Marcos: H1 and H3 in docs/adapters/hubspot.md section 5

## Goal
Write a build script that turns each component in marccent-theme's markup/reference.json into one HubL module fragment. The script generates the modules. No module is written by hand.

## Files
- Create: scripts/gen-modules.mjs in marccent-hubspot.
- Create: modules/ (generated output, one folder per component).

## Exact steps
1. Read the tag of marccent-theme named in package.json (the pinned tag). Download its markup/reference.json from that tag only. Never read master.
2. Read docs/adapters/hubspot.md section 3 (the mapping table).
3. Write scripts/gen-modules.mjs. For each top-level key in reference.json:
   a. Take the HTML string.
   b. Replace each setting value with `{{ module.<name> }}`, using the names in markup/settings.json for that component.
   c. Write modules/<key>/module.html with the result. Keep every class name exactly as in the reference.
4. Do not edit the generated HTML by hand. Changes go through the script.
5. Commit the script and the generated output. Push and open a PR.

## Checks
- `node scripts/gen-modules.mjs` prints one line per component and exits 0.
- `grep -c "{{ module\." modules/*/module.html` shows a count above 0 for every component that has settings.
- `grep -l "<script" modules/*/module.html` prints nothing (no scripts in module fragments).

## Done when
Every key in the pinned reference.json has a generated module folder. The PR body lists the output of the checks above.

## Notes
This task depends on the HubL fragment rule being verified in task 001. If task 001 shows a different module file name, use the verified name and say so in the PR.
