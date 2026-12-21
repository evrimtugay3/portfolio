# Portfolio architecture and editorial strategy

Astro and React accepted · B + C selected · Phase 04 foundation implemented

The [current foundation](decisions/0004-foundation.md) serves a bilingual
technical preview. The sitemap and acceptance criteria below describe the
planned portfolio. Detail routes, final metadata and public identity content
are still pending.

## Audience and message

Lead with **Full-Stack .NET Developer · Backend Systems & API Integration**.
A recruiter should be able to identify the role, experience, location and next
step in ten seconds. Use a verified start date or approved experience wording.
Treat seniority as a target until the current title is confirmed.

An engineering manager should be able to inspect how a decision protected a
business rule, which part the author owned, how it was checked and which risk
remains. Start with one product story, one bounded backend example and the
portfolio's own release case. Publish additional professional cases only after
review of role, confidentiality and evidence. Keep the candidate list private.

## Reader journeys and routes

English is the default. Replace `{locale}` with `en` or `tr`. Use directory
URLs consistently. The final host and the fate of any existing homepage are
separate decisions. Serve a redirect from the portfolio's own root to `/en/`
only on a host allocated to this project.

| Route | First question answered | Primary next step |
| --- | --- | --- |
| `/{locale}/` | Who is this developer and what problems do they solve? | View selected work or résumé |
| `/{locale}/projects/` | What can I inspect? | Open a project detail |
| `/{locale}/projects/{slug}/` | What did the author contribute and how does it work? | Inspect an approved source, demo or related case |
| `/{locale}/case-studies/` | What judgments went into these systems? | Choose a failure scenario |
| `/{locale}/case-studies/{slug}/` | What failed, what was chosen and what evidence supports it? | Follow the decision, the test and the result |
| `/{locale}/experience/` | Where were these skills applied? | Follow a skill to a relevant example |
| `/{locale}/about/` | How does the author work and learn? | Contact |
| `/{locale}/resume/` | Can I read, print or download the approved résumé? | Print or download |
| `/{locale}/contact/` | How can I reach the developer? | Open an approved professional channel |

Fold skills into project and experience pages. With a short selection, omit
filtering, empty notes pages and unpublished actions. Add a notes collection
when the first article exists. Use normal links for navigation and language
changes. A contact form, login, analytics and a database have no initial role.

## Build and runtime boundaries

```mermaid
flowchart LR
  C["Approved EN and TR Markdown"] --> V["Validate schema, pairs and links"]
  V --> I["Build route index by stable ID"]
  I --> H["Astro layouts and metadata"]
  I --> M["Sitemap and alternate URLs"]
  H --> D["Static files"]
  M --> D
  R["Typed React scenario"] --> D
  D --> W["HTML, CSS and responsive images"]
  D --> J["Load scenario when visible"]
```

The [rendering decision](decisions/0002-rendering.md) keeps facts in
content files and browser state inside a single scenario. A future implementation
can use these responsibilities without introducing a separate service layer.

| Planned location | Responsibility |
| --- | --- |
| `src/content.config.ts` | Register Markdown collections and concrete field schemas. |
| `src/content/{projects,case-studies}/{locale}/` | One reviewed entry per language, including localized alt text and approved references. |
| `src/data/` | Public profile, locale labels, experience and central public origin configuration. |
| `src/lib/` | Pure route lookup, pair validation, metadata and scenario transitions. |
| `src/pages/` and `src/layouts/` | Enumerate routes, render accessible HTML, emit the common head and 404 fallback. |
| `src/components/` and `src/styles/` | Astro UI, an isolated React experience, Tailwind tokens, typography, print and motion rules. |
| `tests/` | Schema fixtures, transition tests and Playwright journeys against the built server. |

## Adding a bilingual case

Use plain Markdown initially. Mount the approved interactive experience from a
typed layout by stable ID. Do not evaluate arbitrary content as executable code.
Only publication-safe drafts may enter Git. Private research stays outside the
content roots and every deployment package.

| Field | Rule |
| --- | --- |
| `caseId` or `projectId` | Immutable language-independent key. Do not infer identity from a localized title. |
| `locale`, `slug` | One record per key and locale. Use lowercase ASCII path segments with dashes. Preserve Turkish characters in prose. |
| `title`, `summary`, `role`, `body` | Natural writing for that audience. Separate personal responsibility from team output. |
| `status`, `publishedOn`, `updatedOn` | Only reviewed, published pairs enter production. Dates reflect real events. |
| `skills`, `relatedIds`, `links`, `media` | Validate targets, local asset paths, alt text and explicit public links. Hide absent actions. |

For the first case, use `portfolio-release` as the key. Its proposed pair is
`/en/case-studies/portfolio-release/` and
`/tr/case-studies/portfoy-yayini/`. Language links use the index, so replacing
the language prefix is insufficient. A contributor adds the pair, runs validation
and reviews both pages. Lists, navigation targets and sitemap entries follow
from the index. A new article should require no edits to a layout.

Fail release validation for duplicate paths, an orphan published translation,
a missing related ID, a private link or missing media. Exclude drafts from
routes, indexes, social metadata and sitemaps. Never silently substitute English
for a missing Turkish article.

## SEO and interaction acceptance

- Render the correct document language, meaningful heading order, a unique title
  and description, a self-canonical URL, reciprocal `en` and `tr` alternates and
  an `x-default` pointing to the English equivalent. Follow
  [Google's localized-page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).
- Use absolute URLs from the approved origin. Build the sitemap and robots policy
  for that origin. Keep previews outside indexing. Add Person data only for
  verified public facts and Article data only where the page warrants it.
- Provide localized Open Graph and social previews. Size images explicitly.
  Prefer build-time responsive derivatives. Avoid lazy-loading the primary image.
  Limit font weights and include Turkish glyphs.
- HTML carries the argument and the static example. Load the below-fold React
  scenario using [client:visible](https://docs.astro.build/en/reference/directives-reference/).
  With scripts disabled, readers must still reach either article and the résumé.
- Honor system color preference by default. Add explicit light, dark and system
  choices with a small, failure-tolerant preference script. Keep keyboard focus
  visible, respect reduced motion and preserve a legible print layout.

The [selected design](decisions/0003-visual-direction.md) keeps the profile
and main actions easy to scan. Project details and the engineering case
add numbered sections, annotated figures and explicit evidence boundaries.
