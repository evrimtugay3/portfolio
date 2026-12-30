# Portfolio architecture and editorial strategy

Phase 12 · Bilingual engineering portfolio

The [selected design](decisions/0003-visual-direction.md) gives a recruiter
a short path from the role to selected work and a résumé. An engineer can
follow an integration problem to a design choice, its limits and a proposed
test. The [implementation decision](decisions/0005-portfolio.md) explains
which parts run in the browser and which run at build time.

## Reader journeys and routes

Astro generates directory URLs with trailing slashes. The local root redirects
to `/en/`. Both `/en/` and `/tr/` offer the same sections.

- **Home** features three [professional projects](decisions/0011-selected-projects.md)
  followed by a separate personal project link, case studies and experience.
  The project index groups professional and personal work by stable ID.
- **Work** uses `/{locale}/projects/{slug}/` and
  `/{locale}/case-studies/{slug}/`. Each detail links back to its own index
  and can suggest an entry from the other collection.
- **Experience and skills** connect technology groups to a contribution on
  `/{locale}/experience/` or to a collection. The skills directory is
  `/{locale}/skills/`.
- **Profile** pages use `/{locale}/about/`, `/{locale}/resume/` and
  `/{locale}/contact/`. The résumé offers print and PDF actions. Contact
  links open the owner's professional profiles. The site does not read an
  email address from the build environment. Only a private résumé export
  can add one, after building the site.
- **Missing routes** have a shared bilingual `404.html` with links to both
  home pages. Nginx returns HTTP 404 for unknown paths.

## How a localized page is built

1. [Content collections](../src/content.config.ts) load Markdown from
   `src/content/{projects,case-studies}/{locale}/`. The schema validates
   each entry and checks the language against the directory.
2. [The content index](../src/lib/content.ts) pairs entries by collection and
   stable ID. [The article loader](../src/lib/articles.ts) orders the resulting
   routes by `order` and then path. Lists, detail pages, the résumé and the
   sitemap use this index.
3. [Route helpers](../src/lib/routes.ts) supply shared section paths.
   [SiteLayout](../src/layouts/SiteLayout.astro) passes the paired article
   path to the language switcher and page metadata. Typed copy under
   `src/data/` supplies profile facts, navigation labels and scenario text.
4. Astro emits static HTML and responsive WebP versions of the monogram.
   [Global styles](../src/styles/global.css) define the palette, focus and
   motion rules. The system theme applies by default. A small script restores
   a saved light or dark preference when storage is available.

## Adding a bilingual case

Create one Markdown file per locale under `src/content/case-studies/`.
Use the same `caseId` for both. Projects use `projectId`. Set `locale`,
`slug`, `status`, `title` and `summary` in each file. Use lowercase ASCII
letters, digits and single hyphens in identifiers and slugs. Preserve Turkish
spelling in the prose. Optional fields are `category`, `tech` and `order`.

A `draft` can stand alone. Setting `status` to `published` makes a record
eligible for the local build. A missing published counterpart, a duplicate
translation or a repeated public path stops route generation. Public release
requires separate approval. Keep private material out of every tracked file,
including drafts.

The key `portfolio-release` connects `/en/case-studies/portfolio-release/`
to `/tr/case-studies/portfoy-yayini/`. That case also includes a diagram
and a [React exercise](../src/components/ReleaseCheck.tsx). The controls
hydrate when visible. Until the interactive module mounts, HTML presents all three
synthetic outcomes. The [server rehearsal](case-studies/portfolio.md)
remains a separate experiment.

## Professional examples and evidence

[Study data](../src/data/studies.ts) provides the diagram steps and scenario
tables for the six professional cases. A shared ID connects each article
to the matching [experience entry](../src/data/profile.ts). The experience and résumé
pages resolve localized paths through the article index. The résumé
uses the public origin so the links work outside the site. The same
index drives suggested reading from personal projects and between cases.
Professional examples and the expandable SQL statement work without browser
scripts. The [evidence record](decisions/0006-case-studies.md) distinguishes
the developer's account from the separate local tests.

The [portal and report comparisons](../src/examples/portal-and-report.ts)
run on fictional rows at build time. The case pages reveal the resulting
lists in native HTML disclosures. They share the same inputs and functions
with the [unit tests](../tests/unit/portal-and-report.test.ts).

The scheduling article imports its example from a static SQL file. The Node
test reads that file directly and runs the statement in memory. The build
embeds the SQL as text. Deployed HTML needs no database connection.

## Career history and independent experiments

[Career records](../src/data/career.ts) keep dated job titles separate
from the professional headline. [The print decision](decisions/0010-career-and-experiments.md)
covers application-only contact details and the two public PDFs.

Payment and portal examples use local browser state with HTML fallbacks.
The PostgreSQL result is a static snapshot checked by unit tests. A
separate disposable server reproduces that example on demand. The
two-page workshop samples use the same fictional rows as the comparison.
No browser action sends a payment, changes a booking or calls a database.

## Metadata and release boundary

[Metadata](../src/components/Metadata.astro) uses the same localized profile
as the pages. It emits Open Graph and Twitter cards, plus Person data or
an Article with the person as author on project and case details. The error page omits
social and structured data.

Set `SITE_ORIGIN` to a bare HTTPS origin when reviewing absolute URLs.
Then the build emits self-canonical links, reciprocal `en` and `tr` links,
an English `x-default` and a sitemap of localized sections and detail pages.
Without an origin the sitemap contains no URLs and the head omits canonical
and alternate links.

Previews default to `noindex,nofollow` and a site-wide crawler disallow rule.
The build requires both a valid origin and `SITE_INDEXABLE=true` to opt in
to indexing. Keep previews private. [Google explains](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
that a blocked crawler cannot read a page's indexing directive. Before
publication, review the content, generated assets, hostname, crawler rules
and [serving configuration](delivery.md) together.
