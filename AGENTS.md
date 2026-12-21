# Portfolio contributor guide

Read [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) and the decision records in
`docs/decisions/` before continuing. Use Turkish with the owner. Write source,
identifiers, commit messages and technical documentation in English. Author
visitor-facing copy naturally in both English and Turkish.

## Current scope

The owner chose Astro with React for focused interactivity in phase 03.
Prioritize content, SEO and VPS operations. The owner selected the
[B + C hybrid](docs/decisions/0003-visual-direction.md). Use B for the shared
header, profile and illustrated cards, with C's numbered technical sections,
flow diagrams and annotations in details. Phase 04 is next. Review [architecture](docs/architecture.md),
[delivery](docs/delivery.md) and [the case study plan](docs/case-studies/portfolio.md)
before phase 04.
Confirm major decisions with the owner. Work only in this repository. Do not
change the original projects while researching them.

On the original workstation, a private assessment may exist at
`.local/phase-1/REPORT.md` and the private infrastructure assessment at
`.local/phase-2/STRATEGY.md`. The selected prototype is at
`.local/phase-3/HYBRID.html` with a summary in `.local/phase-3/HYBRID.png`.
The initial alternatives remain in `.local/phase-3/DESIGN-BOARD.html`.
These files are optional, intentionally excluded from Git and unavailable to
an ordinary clone. Never force-add local research or use it as public site
content without review.

## Evidence and privacy

- Distinguish the owner's account, code inspection, a committed snapshot, a
  completed test and a production observation. Record the evidence for claims.
- Separate individual contributions from team work, forks and generated work.
  Describe proposed improvements separately from delivered behavior.
- Use synthetic examples for professional work. Exclude employer source, schema
  details, service URLs, credentials, real user records and unapproved metrics.
- Confirm public identity details, résumé fields, assets, licensing and case
  study permissions with the owner. Do not assume that an accessible repository
  is suitable to showcase.

## Implementation and release

- Agree on architecture and design before scaffolding. Favor statically rendered
  pages, minimal client scripts, typed content and stable language-independent IDs.
- Keep product content separate from UI. Use semantic HTML, keyboard navigation,
  reduced motion and light, dark and system preferences.
- Once tooling exists, document reproducible checks here. Record real results,
  including any unrun suites. Do not report Lighthouse targets as measurements.
- Ask for explicit approval before public repository visibility, publication,
  production changes or DNS edits. Inspect the actual hosting setup first.
- Update the plan and add a decision record for significant choices.
