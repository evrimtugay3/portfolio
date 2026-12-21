# 0005 · Bilingual portfolio pages and generated assets

2026-12-21 · Local implementation · Phase 05

## Context

The [foundation](0004-foundation.md) used the release exercise as its home
page. The [chosen design](0003-visual-direction.md) puts the profile and
work first. The portfolio needs direct links to technical articles, a résumé
that can travel separately and language changes that preserve the reader's
place.

## Decision and consequences

- **Generate each page in Astro.** Ordinary links work without a client
  router. A shared layout handles navigation and metadata. Changing copy
  requires rebuilding both language trees.
- **Pair articles by ID.** Localized slugs can differ. A missing translation
  stops the entire build until the editor supplies the counterpart or
  returns the article to draft.
- **Keep React in the release case.** The stable case ID selects a diagram
  and simulation alongside the Markdown article. React loads when the
  exercise enters the viewport. The same logic supplies the examples with
  scripting disabled. A new interactive case needs a component and a change
  to the detail template.
- **Generate downloads and social images separately.** The résumé and home
  page are the sources for both locales. Ordinary builds can copy the
  generated files without starting a browser. A stale PDF or preview image
  can survive a content edit, so regeneration is part of editorial review.
- **Separate URL configuration from release approval.** An explicit HTTPS
  origin enables canonical and language links for review. The local crawler
  restrictions remain in place until a separate publication decision.

## Refreshing the generated files

After changing profile text, selected projects, fonts, the hero or print
styles, run `npm run assets` with Playwright Chromium installed.
[The generator](../../scripts/render-assets.mjs) builds the site, starts
a loopback preview, prints tagged A4 résumés and captures 1200 × 630
home page images in light mode. Review both languages in `public/resume/`
and `public/social-{locale}.png`. Run `npm run build` again to copy the
new files into `dist/`. Everything in `public/` enters the build, so keep
private source documents elsewhere.

See [architecture](../architecture.md) for route and metadata rules and
the [case study plan](../case-studies/portfolio.md) for the scope of the
simulation. Its example responses describe expected behavior.
