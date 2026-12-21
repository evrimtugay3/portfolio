# Evrim Tugay Mutlu · Engineering portfolio

An English and Turkish portfolio for a full-stack .NET developer working on
enterprise integrations, reliable payment flows and legacy modernization.

**Phase 04 · Working foundation.** The first executable example explores
whether a healthy static service can still ship a broken translation.
Astro builds two localized documents. A small React island lets a reader
compare a correct article, a missing file and a page served in the wrong
language. The responses are synthetic. The full portfolio and deployment
remain future work.

## Run locally

Use Node.js 24.18.0 from [`.nvmrc`](.nvmrc) and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [English](http://localhost:4321/en/) or [Türkçe](http://localhost:4321/tr/).
The root redirects to English. Both pages follow the system color scheme.
Switch scenarios and watch the Turkish response while the health endpoint
continues to return 200. Disable JavaScript to see all three outcomes together.

## Verify a change

Install Chromium once per Playwright browser version, then run the full suite.

```sh
npx playwright install chromium
npm run verify
```

| Command | Purpose |
| --- | --- |
| `npm run format` | Format application code, configuration, workflows and Markdown entries. |
| `npm run lint` | Run ESLint, including Astro templates and React Hooks. |
| `npm run typecheck` | Check strict TypeScript and Astro templates. |
| `npm test` | Exercise translation pairing, duplicate routes and response checks in Node. |
| `npm run test:content` | Build an isolated copy with a missing translation, then repair it and rebuild. |
| `npm run check` | Check formatting without writing, lint, type-check and run unit and integration tests. |
| `npm run build` | Write static HTML and assets under `dist/`. |
| `npm run preview` | Serve the latest build locally. |
| `npm run test:e2e` | Start a separate preview on port 4327 and test the existing build in Chromium. |
| `npm run verify` | Run checks, build and run browser tests in order. |

The [GitHub Actions workflow](.github/workflows/ci.yml) runs verification
on pull requests and pushes to `main`. It does not publish the site.

## Repository map

| Path | Responsibility |
| --- | --- |
| [src/pages](src/pages) | The root redirect and static route generation for both locales. |
| [src/layouts](src/layouts) | Document language, metadata, fonts and shared language navigation. |
| [src/components](src/components) | The static delivery illustration and interactive React control. |
| [src/content](src/content) | Localized Markdown drafts checked by [the collection schemas](src/content.config.ts). |
| [src/data](src/data) | Typed, localized UI copy. |
| [src/lib](src/lib) | Pure content indexing and simulated response logic, independent of browser rendering. |
| [src/styles](src/styles) | Tailwind theme, typography, color preferences and keyboard focus. |
| [tests](tests) | Node unit tests, the isolated build exercise and Playwright journeys. |
| [docs](docs) | Architecture decisions, case study protocol and delivery constraints. |

## Content lifecycle

Start with a draft pair in `src/content/projects/{en,tr}/` or
`src/content/case-studies/{en,tr}/`. Keep the same `projectId` or `caseId`
across translations. Choose a local slug for each language and match the
frontmatter locale to the directory. Mark both entries published only after
review. The build rejects missing translations, duplicate published records
and colliding paths. The phase 04 preview validates these entries without
generating public detail pages. The two sample pairs are drafts.

## What the first release should demonstrate

- A recruiter can identify the role, experience and primary strengths on the
  first screen, then reach selected work and an approved résumé.
- An engineer can follow one failure scenario from a product requirement to a
  design choice, a test, a trade-off and an explicitly supported result.
- A contributor can add a bilingual case study without rewriting the layout.
- A maintainer can trace a published build to a commit, check its health and
  restore a previous release.

## Project records

- [Foundation decisions](docs/decisions/0004-foundation.md) explain the browser boundary, tooling choices and content test.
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
