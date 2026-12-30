# Evrim Tugay Mutlu · Engineering portfolio

[English](https://portfolio.evrimmutlu.io/en/) · [Türkçe](https://portfolio.evrimmutlu.io/tr/) · [Release case study](https://portfolio.evrimmutlu.io/en/case-studies/portfolio-release/) · [CI](https://github.com/evrimtugay3/portfolio/actions/workflows/ci.yml)

I’m a senior full-stack .NET engineer. I build citizen portals, integrate
payment services and modernize legacy applications for public services. This bilingual portfolio explains the
decisions behind that work through independent examples with invented data.

![Evrim Tugay Mutlu, Senior Full-Stack .NET Engineer](public/social-en.png)

Astro generates 21 pages in each language. Three professional projects
lead the home page and résumé. Each project explains a design choice
and includes a small independent example that works without JavaScript.

| Project | English | Türkçe |
| --- | --- | --- |
| Umurbey | [Citizen portal and appointment scheduling](src/content/projects/en/umurbey.md) | [Başvurular ve randevu yönetimi](src/content/projects/tr/umurbey.md) |
| MinIO Fileserver | [Resumable file migration](src/content/projects/en/minio-fileserver.md) | [Kesintiden sonra dosya aktarımı](src/content/projects/tr/minio-fileserver.md) |
| ReportServer V2 | [Document generation on Linux](src/content/projects/en/reportserver-v2.md) | [Linux üzerinde rapor üretimi](src/content/projects/tr/reportserver-v2.md) |

Run `node --test tests/unit/project-checks.test.ts` to verify the three
fictional scenarios. [Project selection](docs/decisions/0011-selected-projects.md)
explains how work and personal examples are separated.

Five featured studies follow a
payment through a timeout, a job handoff, a portal filter, an older API
client and an incorrect report. A separate file intake case, a release rehearsal and three
personal projects round out the collection.

## Engineering cases

| Question | English | Türkçe |
| --- | --- | --- |
| Did the payment go through? | [Payment timeouts](src/content/case-studies/en/payment-timeouts.md) | [Ödeme zaman aşımı](src/content/case-studies/tr/payment-timeouts.md) |
| Can the former owner overwrite a result? | [Job ownership](src/content/case-studies/en/job-ownership.md) | [Görev devri](src/content/case-studies/tr/job-ownership.md) |
| Why did a status filter hide an application? | [Citizen portals](src/content/case-studies/en/portal-modernization.md) | [Vatandaş portalları](src/content/case-studies/tr/portal-modernization.md) |
| Will an older client understand the response? | [API compatibility](src/content/case-studies/en/api-permissions.md) | [API uyumluluğu](src/content/case-studies/tr/api-permissions.md) |
| Can a correct total hide a missing row? | [Report generation](src/content/case-studies/en/report-generation.md) | [Rapor üretimi](src/content/case-studies/tr/report-generation.md) |
| What if file type signals disagree? | [File intake](src/content/case-studies/en/file-intake.md) | [Dosya kabulü](src/content/case-studies/tr/file-intake.md) |
| Can a healthy site have a missing page? | [Release checks](src/content/case-studies/en/portfolio-release.md) | [Yayın kontrolleri](src/content/case-studies/tr/portfolio-release.md) |

The [evidence record](docs/decisions/0009-professional-experience.md)
distinguishes the developer’s reported work from local demonstrations.
Run `node --test tests/unit/portal-and-report.test.ts` to reproduce the
filter reset and report comparison. The [catalog test](tests/unit/catalog.test.ts)
checks how a response adapter preserves the old client’s behavior.
The payment and application access
checks run with `node --test tests/unit/decisions.test.ts`.
For the late-write example, run `node --test tests/unit/ownership.test.ts`.
The same [SQL statement](src/examples/save-availability.sql) appears in
both language versions and runs against an in-memory test database.

The [career and evidence decision](docs/decisions/0010-career-and-experiments.md)
explains the two résumé outputs. The [PostgreSQL lab](docs/experiments/postgres.md)
documents two competing sessions and a separate timing exercise. The
measurements describe synthetic rows only.

## Run locally

Use Node.js 24.18.0 from [`.nvmrc`](.nvmrc) and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [English](http://localhost:4321/en/) or [Türkçe](http://localhost:4321/tr/).
The root redirects to English. Use the header to change language or override
the system color scheme. Try these paths in the running site.

- [Project detail](http://localhost:4321/en/projects/minio-fileserver/#solution) · Switch
  to Turkish and compare the transfer decisions in both languages.
- [Professional cases](http://localhost:4321/en/case-studies/) · Open a
  scenario, read the diagram and inspect the expected outcomes. The job
  ownership article also shows the result of a local SQLite experiment.
- [Release rehearsal](http://localhost:4321/en/case-studies/portfolio-release/) ·
  Compare the Turkish response to the health endpoint. Disable JavaScript
  to read all three scenarios together.
- [Résumé](http://localhost:4321/en/resume/) · View, download or print a
  single-page résumé. Each of the five experience headings links to a
  case in the same language.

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
| `npm test` | Exercise translation pairing, duplicate routes, URL generation, simulated responses and the SQLite examples. |
| `npm run test:content` | Build an isolated copy with a missing translation, then repair it and rebuild. |
| `npm run check` | Check formatting without writing, lint, type-check and run unit and integration tests. |
| `npm run build` | Write static HTML and assets under `dist/`. |
| `npm run assets` | Regenerate the public résumé PDFs, workshop samples and social images with Chromium. Rebuild afterward. |
| `npm run test:postgres` | Run the optional isolated lab after the separate setup described above. |
| `npm run assets:application` | Read one email from standard input and export only local application PDFs. |
| `npm run preview` | Serve the latest build locally. |
| `npm run test:e2e` | Start a separate preview on port 4327 and test the existing build in Chromium. |
| `npm run verify` | Run checks, build and run browser tests in order. |
| `npm run release:pack` | Stage the verified build and Nginx inputs under `artifacts/portfolio/`. |
| `npm run test:nginx` | Use Docker to check the original image, catch two faulty pages and restart the retained image. |

### Rehearse the release

Start with a clean checkout, a running Docker engine with Compose and a
successful `npm run verify`. Run these commands against that same revision.

```sh
npm run release:pack
npm run test:nginx
```

The packer refuses to overwrite an earlier staging directory. Move it aside
before repeating the exercise. The test uses temporary loopback ports. A
passing health probe masks a missing page and a wrong-language response.
The [release record](docs/decisions/0007-delivery.md) explains how the
test detects each fault.

The [GitHub Actions workflow](.github/workflows/ci.yml) runs on pull requests,
pushes to `main` and manual runs. Successful trusted runs on `main` retain
the runtime archive and checksum for 14 days. An operator reviews the
verified package before production deployment. CI has no server credentials.

## Repository map

| Path | Responsibility |
| --- | --- |
| [src/pages](src/pages) | The root redirect and static route generation for both locales. |
| [src/layouts](src/layouts) | Document language, metadata, fonts and shared language navigation. |
| [src/components](src/components) | Shared navigation, illustrations, cards, metadata and the interactive React exercise. |
| [src/content](src/content) | Localized project and case study Markdown checked by [the collection schemas](src/content.config.ts). |
| [src/data](src/data) | Typed, localized UI copy. |
| [src/lib](src/lib) | Collection loading, content indexing, routes, metadata URLs and simulation logic. |
| [public](public) | Favicon, social images and bilingual PDF exports copied into every build. |
| [src/styles](src/styles) | Tailwind theme, typography, color preferences and keyboard focus. |
| [tests](tests) | Node unit tests, the isolated build exercise and Playwright journeys. |
| [deploy](deploy) | Runtime Dockerfile, private-network Compose service and Nginx configuration. |
| [docs](docs) | Architecture decisions, case study protocol and delivery constraints. |

## Content lifecycle

Start with a draft pair in `src/content/projects/{en,tr}/` or
`src/content/case-studies/{en,tr}/`. Keep the same `projectId` or `caseId`
across translations. Choose a local slug for each language and match the
frontmatter locale to the directory. Mark both entries published only after
review. The build rejects missing translations, duplicate published records
and colliding paths. Published pairs enter the local build. The sample
catalog remains a draft. Public release requires a separate review.

Refresh the [generated assets](docs/decisions/0005-portfolio.md) after
changing the profile, selected work, typography, print styles or hero.
Run `npm run assets`, review the two PDFs and both PNG files, then run
`npm run verify` to rebuild and test the result.

### Optional build settings

Pass these optional settings in the process environment for both the build
and packaging steps. [Example values](.env.example) document the defaults.

| Variable | When supplied |
| --- | --- |
| `SITE_ORIGIN` | A bare HTTPS origin enables canonical links, language alternates and sitemap entries. Use `https://portfolio.example` in an isolated test. |
| `SITE_INDEXABLE` | Only `true` enables indexing. This requires a valid `SITE_ORIGIN`. Defaults to `false`. |

An origin alone leaves indexing disabled. The workflow reads only
`SITE_ORIGIN` and `SITE_INDEXABLE` from Actions variables on `main`.
The build includes all files in `public/`. Keep unreviewed personal
documents and operational data outside that directory.

## Reader journeys

- A recruiter can identify the role, experience and primary strengths on the
  first screen, then reach selected work and an approved résumé.
- An engineer can follow one failure scenario from a product requirement to a
  design choice, a test, a trade-off and an explicitly supported result.
- A contributor can add a bilingual case study without rewriting the layout.
- A maintainer can trace a published build to a commit, check its health and
  restore a previous release.

## Project records

- [Professional experience](docs/decisions/0009-professional-experience.md) covers the five featured studies, independent checks and résumé links.
- [Production review](docs/decisions/0008-production-review.md) covers the first release, mobile reading order, evidence links, failure modes and follow-up work.
- [Portfolio implementation](docs/decisions/0005-portfolio.md) covers localized routes, browser behavior and asset generation.
- [Foundation decisions](docs/decisions/0004-foundation.md) explain the browser boundary, tooling choices and content test.
- [Architecture and editorial strategy](docs/architecture.md) maps the two reader journeys to bilingual content.
- [Framework comparison](docs/decisions/0002-rendering.md) evaluates Astro, Next.js export and Next.js with Node.
- [Visual direction](docs/decisions/0003-visual-direction.md) explains the chosen hybrid and links to the three alternatives.
- [Delivery and recovery](docs/delivery.md) explains package verification, approval and rollback.
- [Engineering case study](docs/case-studies/portfolio.md) describes the controlled failure and measurement plan.
- [Development plan](DEVELOPMENT_PLAN.md) tracks the next decision and release criteria.
- [Discovery boundaries](docs/decisions/0001-discovery.md) explains evidence and publication rules.
- [Contributor guidance](AGENTS.md) preserves context between sessions.

Only approved, publication-safe material belongs in this history. Private
research, source résumés, internal service details and operational configuration
stay outside the tracked files.
