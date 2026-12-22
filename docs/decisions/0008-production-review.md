# 0008 · A shorter path from experience to code

2026-12-22 · Phase 09 · Production review

## Starting point

The [first release build](https://github.com/evrimtugay3/portfolio/actions/runs/51120585418)
used revision [7d0d84c](https://github.com/evrimtugay3/portfolio/tree/7d0d84c92f556c64592791e0fdb07a59e45f22d1).
An operator deployed the checked static files through the existing ingress.
All 32 localized HTTPS documents matched the package. Eleven journeys passed
in five Playwright profiles. Recovery was exercised in disposable Nginx
containers. A live rollback remains untested.

## Recruiter review

The first screen established role, location and tenure. The description
could fit many enterprise developers. The primary action led to personal
work before a reader saw a professional decision.

Lead with citizen portals, payments and large datasets. Keep the résumé and
projects accessible from the same screen. Describe an earlier full-stack
role separately from contributions grouped by problem. Give both one-page
PDFs a permanent localized URL and working project links. Leave unverified
titles, employer metrics and private contact details out of public copy.

## Full-stack review

The original payment case distinguished implementation from recommendation
but made the reader search a GitHub profile for the test. Link to the
relevant line of the payment and access tests and to the guarded SQL write
in the scheduling case. Pin examples to the tested revision. The Inkstone
link identifies the public web project specifically.

If the browser could run scripts but the React bundle failed to load, the
simulation could show controls with no behavior. Render all three outcomes
until React mounts. [A network failure test](../../tests/e2e/release-fallback.spec.ts)
blocks the module, reads the outcomes and checks interaction after recovery.

## Architecture review

The request path diagram described a proposal even after Caddy and Nginx
were live. Update the diagram and distinguish local fault injection, the
first HTTPS release and the remaining upgrade risk. Link the article to the
repository, runtime test and build.

The original package check read part of the robots file. One stale HTML
file could still point a crawler at a preview origin. The
[release validator](../../scripts/validate-release-seo.mjs) compares the
configured origin and indexing policy with every localized head, reciprocal
language links, the sitemap and the shared error page. A mismatch stops
packaging. See the [negative tests](../../tests/unit/release-seo.test.ts).

## Interaction and visual review

Keep the illustrated design. Move cases ahead of the two projects and use
small illustrations alongside the reading link on narrow displays. Give the
title link the full card hit area. Lists keep second-level headings while
home cards use third-level headings within their sections. The language
switcher carries only anchors deliberately shared by both translations.

In a 390 × 844 CSS-pixel Chromium viewport, after fonts loaded, the following
values are heading positions measured from the top of the document. The
baseline was the first live release and the candidate used the local static
build. These measurements describe placement only.

| Heading | Before | Candidate |
| --- | ---: | ---: |
| First case on English home | 1,805 px | 761 px |
| First case on Turkish home | 1,829 px | 785 px |
| Fifth case in English index | 2,747 px | 1,726 px |
| Fifth case in Turkish index | 2,713 px | 1,666 px |

## Verification and limits

The candidate passed 15 unit tests, one isolated build test and 75 browser
tests across Chromium, Firefox, WebKit and two emulated phones. A layout
check covered 33 pages including the error document, 16 widths and two
themes. After a card labeling fix, axe reported no automated violations in
66 views. It requested manual contrast review in 40 views.

Next, test with a screen reader and physical devices, gather permissioned
examples of cross-team outcomes and exercise a stale browser tab during an
isolated upgrade. Do not infer conversion rates, production latency of
employer systems or accessibility conformance from these checks.
