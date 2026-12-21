# Evrim Tugay Mutlu · Engineering portfolio

An English and Turkish portfolio for a full-stack .NET developer working on
enterprise integrations, reliable payment flows and legacy modernization.

**Status — design selected.** The portfolio will combine a concise professional
profile with illustrated engineering case studies. The build plan uses Astro,
React, strict TypeScript and Tailwind CSS. The first engineering case will ask
whether a healthy static service can still ship a broken translation.
This repository contains design records. There is no application, install
step, release or public deployment yet.

## What the first release should demonstrate

- A recruiter can identify the role, experience and primary strengths on the
  first screen, then reach selected work and an approved résumé.
- An engineer can follow one failure scenario from a product requirement to a
  design choice, a test, a trade-off and an explicitly supported result.
- A contributor can add a bilingual case study without rewriting the layout.
- A maintainer can trace a published build to a commit, check its health and
  restore a previous release.

## Project records

- [Architecture and editorial strategy](docs/architecture.md) maps the two reader journeys to bilingual content.
- [Framework comparison](docs/decisions/0002-rendering.md) evaluates Astro, Next.js export and Next.js with Node.
- [Visual direction](docs/decisions/0003-visual-direction.md) explains the chosen hybrid and links to the three alternatives.
- [Delivery and recovery](docs/delivery.md) defines the proposed artifact, approval and rollback boundaries.
- [Engineering case study](docs/case-studies/portfolio.md) describes the controlled failure and measurement plan.
- [Development plan](DEVELOPMENT_PLAN.md) tracks the next decision and release criteria.
- [Discovery boundaries](docs/decisions/0001-discovery.md) explains evidence and publication rules.
- [Contributor guidance](AGENTS.md) preserves context between sessions.

Only approved, publication-safe material belongs in this history. Private
research, source résumés, internal service details and operational configuration
stay outside the tracked files.
