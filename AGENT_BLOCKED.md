# #1320: no code change in this round

The spec piece of #1320 is complete and committed (71ad4ec, 7263e1d5). It is red on purpose: the issue says
"red until the fix pieces land" and "do not merge the spec until every fix piece is merged and it is green".
The check FAILED on the queue run because the fixes are separate pieces, not part of this issue.

Checked: `npx playwright test tests/e2e/touch-targets.spec.mjs --trace off --project=phone` on 7263e1d5
gives 131 passed, 30 failed, 0 skipped (161 tests). The 30 failing cases, measured by this spec:
button no icon; cardButton filled link; menu links and dropdown; menu mega dropdown; sidebar brand and links;
toast stack; tooltip on top; popover below; sliderPager compact; dataTable searchable; field required email;
form name and email; linkPreview; orbit (9 cases); pagination page 2 of 5; rating five stars; rating link per star;
stepForm two steps; tagInput suggestions; consent policy link; solarSystem; calendar before it runs; animations.

Fixing those controls means CSS changes in several components of marccent-theme. Each is a fix piece that the issue
names, so none is done here (working rule: do what was asked, file the rest as issues).
