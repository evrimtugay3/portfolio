# Development plan

Last reviewed 2026-12-21 · **05 complete locally · 06 content review next**

| Phase | State | Exit criteria |
| --- | --- | --- |
| 01 · Discovery | Complete | Review available evidence, rank projects, flag missing permissions and separate private notes from public history. |
| 02 · Strategy and architecture | Framework accepted | The owner chose Astro with React. Bilingual routing, proposed delivery and the first engineering case are documented. |
| 03 · Design | Complete | Owner selected Modern Professional with the technical detail of Architect’s Portfolio. |
| 04 · Foundation | Complete locally | Static Astro with React and Tailwind, strict types, content validation, local checks and a verification workflow. Remote CI has not run. |
| 05 · Implementation | Complete locally | Bilingual routes, themes, navigation, article templates, SEO metadata, a bilingual 404 and printable résumés are available for review. |
| 06 · Content | Planned | Verify claims and deliver original English and Turkish copy, synthetic diagrams, project evidence and approved downloads. |
| 07 · Verification | Planned | Test a production build, interactions, links, metadata, accessibility, responsive behavior and performance. |
| 08 · Deployment | Planned | Inspect infrastructure, rehearse delivery and rollback outside production, then obtain approval for each live change. |
| 09 · Review | Planned | Review from recruiting, architecture and accessibility perspectives and record follow-up work. |

## Phase 02 outcomes

- The owner prioritized content, SEO and operating a VPS with focused React practice.
  [Decision 0002](docs/decisions/0002-rendering.md) records the choice of Astro and React.
- The [content model](docs/architecture.md) pairs translations by stable IDs and
  keeps the core reading journey available without JavaScript.
- The [delivery design](docs/delivery.md) separates a tested static bundle from
  the runtime image and keeps live changes behind explicit approval.
- The [portfolio case](docs/case-studies/portfolio.md) plans a controlled
  missing-translation and recovery exercise. No deployment results exist.

## Phase 03 outcomes

- The owner selected [B + C](docs/decisions/0003-visual-direction.md).
  The private hybrid prototype contains a home page, two project details and
  the engineering case with three simulated scenarios.
- Chrome via Playwright checked each of those four views at eight widths,
  in two languages and two themes. All 128 layout checks passed. Sixteen
  English full-page captures cover desktop and mobile in both themes.
  These checks apply to the offline prototype.

The initial [three alternatives](docs/design/concepts.md) remain available
for comparison with six wireframes and twelve captures in the private study.
Production accessibility, content and browser tests remain in phase 07.

## Phase 04 evidence

- [Foundation record](docs/decisions/0004-foundation.md) and
  [run instructions](README.md#run-locally) cover the toolchain and its limits.
  Clean installation succeeded with npm 11.16.0 and 12.0.1 on Node 24.18.0
  on Windows. The installed dependency audit reported zero findings after
  the scoped override.
- `npm run verify` passed locally. Formatting, ESLint and Astro checks passed,
  along with six unit tests, one isolated integration test and eight Playwright
  runs across desktop and mobile Chromium emulation. The production build
  generated the root redirect, `/en/` and `/tr/`.
- The integration test demonstrated a rejected build for an unpaired English
  article and a successful build after the corresponding Turkish entry was added.
  The real collection drafts remained unchanged.
- A separate local check captured both themes and languages across the eight
  widths below. No horizontal overflow or font loading errors appeared.
  GitHub-hosted CI, Firefox, WebKit, real devices, production performance,
  Nginx and recovery tests remain unverified.

## Phase 05 evidence

- [Implementation record](docs/decisions/0005-portfolio.md) covers the shared
  layout, translated article routes, React simulation and generated assets.
  Astro built 11 pages per language, a root redirect and a bilingual 404.
  The two current projects fit on one list. Filtering can wait for a larger
  catalog.
- `npm run verify` passed locally on Windows. Nine unit tests, one isolated
  build test and 18 Playwright runs passed. Chromium used desktop and Pixel 7
  settings. The suite covers navigation, themes, translated detail pages,
  keyboard controls, PDF downloads, error recovery, internal destinations,
  metadata and the case with and without JavaScript.
- A separate Chromium check at the eight widths below covered both palettes
  on the 22 localized pages and the error page. All 368 combinations fit the
  viewport. The check found 82 distinct internal destinations including
  fragments and detected no broken targets. Both PDF renders fit on one A4
  page each. Their link annotations point to GitHub and LinkedIn.
- A temporary build with a reserved example origin yielded 22 sitemap URLs
  with matching canonical and reciprocal language links. A synthetic email
  and a simulated clipboard exercised success and denial. The default build
  was restored without a public email or origin. Indexing remains disabled.
- Remote CI, Firefox, WebKit, physical devices, a full accessibility review,
  Lighthouse measurements and the Nginx rehearsal remain open.

## Phase 06 entry point

Review the English and Turkish project narratives against evidence, clarify
the owner's role and permissions, and choose appropriate diagrams and
screenshots. Check the profile, résumé, contact details and brand assets
with the owner. Keep unsupported metrics, private source links and employer
information out of the release. Refresh the downloads and social previews
after editorial changes.

## Open decisions

1. Verify the employment timeline, headline, project ownership and public
   evidence permissions before finalizing the copy.
2. Review imagery, licensing and résumé fields before including public assets.
3. Confirm how the existing homepage will coexist with the portfolio. Recheck
   the actual publisher limits and live ingress before choosing a hostname.

## Learning outcomes and release evidence

| Area | Evidence to produce in later phases |
| --- | --- |
| React, TypeScript, Tailwind CSS | A meaningful interactive component, typed content checks and documented responsive design decisions. |
| SEO and accessibility | Rendered localized HTML, canonical and alternate links, structured data, sitemap, robots, keyboard and contrast checks. |
| Playwright | Navigation, language continuity, theme persistence, résumé download, missing routes, console errors and image checks across browser engines. |
| Responsive design | Inspect screenshots at 320, 375, 390, 768, 1024, 1366, 1440 and 1920 pixels. |
| Performance | Measure production pages. Aim for at least 95 in each Lighthouse category and document actual conditions and results. |
| Docker, Nginx and Linux | Rehearse static serving, cache headers, deep links, logs and recovery in isolation. Preserve the existing ingress and other workloads. |
| GitHub Actions and delivery | Check pull requests, build an identifiable artifact, approve deployment, check health and demonstrate rollback to the previous artifact. |

The local application and verification workflow are ready. Publishing,
production access, Docker packaging and release automation remain separate work.
