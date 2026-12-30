# Development plan

Last reviewed 2026-12-30 · **Phase 12 under local review**

| Phase | State | Exit criteria |
| --- | --- | --- |
| 01 · Discovery | Complete | Review available evidence, rank projects, flag missing permissions and separate private notes from public history. |
| 02 · Strategy and architecture | Framework accepted | The owner chose Astro with React. Bilingual routing, proposed delivery and the first engineering case are documented. |
| 03 · Design | Complete | Owner selected Modern Professional with the technical detail of Architect’s Portfolio. |
| 04 · Foundation | Complete | Static Astro with React and Tailwind, strict types, content validation, local checks and a verification workflow. |
| 05 · Implementation | Complete locally | Bilingual routes, themes, navigation, article templates, SEO metadata, a bilingual 404 and printable résumés are available for review. |
| 06 · Content | Published | English and Turkish cases, diagrams, personal work, experience and reviewed résumé exports. |
| 07 · Verification | Lab checks complete | Desktop and mobile browser tests, automated accessibility checks and local performance samples recorded. Manual accessibility review remains open. |
| 08 · Deployment | Live | The first approved release passed HTTPS checks, package comparison and 55 Playwright tests across five profiles. |
| 09 · Review | Reviewed | [Four perspectives and next steps](docs/decisions/0008-production-review.md). |
| 10 · Professional experience | Published | Five featured bilingual case studies, verified examples and two linked résumés. |
| 11 · Senior engineering evidence | Published | Dated roles, linked cases, isolated examples and separate public and private résumé exports. |
| 12 · Selected projects | Local review | Three bilingual professional projects, a separate personal selection, tested examples and updated résumés. |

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

## Phase 06 evidence

- The [evidence record](docs/decisions/0006-case-studies.md) connects the
  four anonymized professional cases, the portfolio rehearsal and three
  personal project stories to their sources and limits. Both languages
  cover seven professional contributions. The résumé selects five for a
  single A4 page per language.
- The scheduling story includes an independent SQLite experiment. The
  current lease holder saved the updated value, the stale write affected
  zero rows and a control without the condition reproduced the overwrite.
  The test used one process and synthetic input.
- The local production build generated 32 localized pages plus a redirect
  and a shared 404. The local suite passed ten unit tests, one integration
  test and 22 desktop and mobile Chromium runs, including the case journeys
  with JavaScript disabled. A temporary origin check verified reciprocal
  language links, canonical URLs, social image references and JSON-LD for
  the 32 localized routes. A separate Chromium check found no horizontal
  overflow across 528 combinations of page, width and palette.
- Screenshots of the portfolio cases and profile pages are available
  locally for owner review. Private project interfaces, account data,
  production measurements and employer diagrams are excluded.

## Phase 07 and 08 evidence

The [release record](docs/decisions/0007-delivery.md) covers four browser
profiles, automated accessibility checks, Lighthouse measurements, two
deliberate HTTP faults and recovery in Docker. The private GitHub workflow
produced a verified runtime archive. The publisher accepted the package
format locally. The payment and portal examples now include [executable
fixtures](tests/unit/decisions.test.ts) separate from professional outcomes.

## Phase 09 follow-up

1. Confirm role transitions and shareable examples of team impact with the
   owner before expanding the employment timeline.
2. Test the reading flow on real phones with assistive technology and review
   contrast over illustrated backgrounds.
3. Rehearse upgrade recovery and old-tab asset handling on a disposable
   target before considering automated production promotion.

## Phase 10 · Professional experience

- [Editorial scope and evidence](docs/decisions/0009-professional-experience.md)
  cover two new studies and three revised cases. The two additional
  articles stay available at their original addresses.
- Use the same featured order in English and Turkish and link each
  selected résumé contribution to its localized article. Rebuild both
  PDFs and sharing images with the public portfolio origin.
- Review the Git diff, evidence limits, bilingual copy, generated files and
  local checks with the owner before public delivery. Release `26e5ce5`
  was published after CI and verified over HTTPS on 28 December 2026.

## Phase 11 · Senior engineering evidence

- [Decision 0010](docs/decisions/0010-career-and-experiments.md) records
  bilingual role history, private application copies and print checks.
- Keep the portal and payment exercises keyboard accessible. Compare the
  real PostgreSQL snapshot with the synthetic SQL control, and the report
  fixtures with the expected rows. Keep operational results separate.
- Before publishing, review the anonymous timeline, the five case links,
  the full diff and the release allowlist. Run the controlled delivery
  checks for the approved revision.

## Phase 12 · Selected projects

- [Decision 0011](docs/decisions/0011-selected-projects.md) records project
  order, named work and independent example boundaries.
- Verify the home, project and résumé journeys in both languages, inspect
  both public PDF exports and review the patch before publication.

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

For each update follow the [operator handoff](docs/delivery.md#operator-handoff)
and record observed results independently of the rehearsal.
