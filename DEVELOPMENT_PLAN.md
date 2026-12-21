# Development plan

Last reviewed 2026-12-21 · Current milestone **01 complete**

| Phase | State | Exit criteria |
| --- | --- | --- |
| 01 · Discovery | Complete | Review available evidence, rank projects, flag missing permissions and separate private notes from public history. |
| 02 · Strategy and architecture | Next | Confirm the role, contribution boundaries and case selection. Compare static Astro with React, Next.js export and React with Vite. Record a decision. |
| 03 · Design | Planned | Review three distinct concepts, typography, color, navigation and mobile layouts with the owner. |
| 04 · Foundation | Planned | Initialize the agreed framework, strict TypeScript, linting, formatting, content validation and CI. The local Git repository already exists. |
| 05 · Implementation | Planned | Build bilingual routes, themes, navigation, semantic templates, SEO metadata, error states and printable résumé. |
| 06 · Content | Planned | Verify claims and deliver original English and Turkish copy, synthetic diagrams, project evidence and approved downloads. |
| 07 · Verification | Planned | Test a production build, interactions, links, metadata, accessibility, responsive behavior and performance. |
| 08 · Deployment | Planned | Inspect infrastructure, rehearse delivery and rollback outside production, then obtain approval for each live change. |
| 09 · Review | Planned | Review from recruiting, architecture and accessibility perspectives and record follow-up work. |

## Decisions for phase 02

1. Confirm the current employment timeline and the wording of the professional headline.
2. Choose a small set of representative examples and confirm individual ownership,
   permitted disclosures and availability of synthetic demonstrations.
3. Agree on the balance between React practice and static delivery. The discovery
   recommendation is Astro with selective React components. No framework is locked in.
4. Define a stable content ID and language pairing strategy, a static hosting
   boundary and a release verification plan. Record the accepted decisions.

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

No website code, package installation, remote repository, deployment workflow
or server modification belongs to the completed discovery milestone.
