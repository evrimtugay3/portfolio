# Development plan

Last reviewed 2026-12-21 · **03 complete · 04 project setup next**

| Phase | State | Exit criteria |
| --- | --- | --- |
| 01 · Discovery | Complete | Review available evidence, rank projects, flag missing permissions and separate private notes from public history. |
| 02 · Strategy and architecture | Framework accepted | The owner chose Astro with React. Bilingual routing, proposed delivery and the first engineering case are documented. |
| 03 · Design | Complete | Owner selected Modern Professional with the technical detail of Architect’s Portfolio. |
| 04 · Foundation | Planned | Initialize the agreed framework, strict TypeScript, linting, formatting, content validation and CI. The local Git repository already exists. |
| 05 · Implementation | Planned | Build bilingual routes, themes, navigation, semantic templates, SEO metadata, error states and printable résumé. |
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

Work through phase 03 covers research, design records and local prototypes.
The Astro application, CI and release pipeline are still pending.
