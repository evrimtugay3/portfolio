# 0002 · Static delivery with Astro and focused React components

2026-12-21 · Astro and React accepted by the owner · [Foundation implemented](0004-foundation.md)

## Decision and scope

Use Astro's static output, strict TypeScript, local Markdown collections and
Tailwind CSS. Add React to the interactive part of one engineering case study.
Keep article prose, navigation, language links and résumé access in HTML.
The owner prioritized content, SEO and VPS operations with focused React practice.
The owner chose Astro with React when moving into phase 03. Phase 04
introduced the first working static pages and React component.

The key distinction is **when a page is rendered**. Both static options below
can run behind the same web server. The third option deliberately changes the
operating model.

## Compare the same feature

A visitor opens a Turkish case study from search, switches to the corresponding
English article, tries a failure scenario and downloads an approved résumé.

| Decision | Astro + React, static | Next.js App Router, static export | Next.js App Router, Node runtime |
| --- | --- | --- | --- |
| Route generation | Enumerate approved pairs with [getStaticPaths](https://docs.astro.build/en/guides/routing/). Use directory output under [dist](https://docs.astro.build/en/reference/configuration-reference/). | Precompute locale and slug combinations with [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params). Use [export](https://nextjs.org/docs/app/guides/static-exports) and [trailingSlash](https://nextjs.org/docs/app/api-reference/config/next-config-js/trailingSlash) under `out/`. | Pre-render common pages and opt into request-time behavior where justified. The [standalone build](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) still runs a server. |
| HTML and navigation | The browser loads a document. [Islands](https://docs.astro.build/en/concepts/islands/) let each interactive component opt into client JavaScript. | Server Components run at build time. Initial HTML and route data support client navigation. Preserve the entire export, including nested payloads. | [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) can combine static output with server-dependent work. |
| React practice | A [React island](https://docs.astro.build/en/guides/integrations-guide/react/) owns state, inputs and feedback. Coordinate related controls inside one tree. | Layouts, TSX composition, the server/client boundary, serializable props and navigation become everyday exercises. | Adds request-time data, Server Actions, streaming, cache invalidation and server-side error handling when used. |
| Content model | [Collections](https://docs.astro.build/en/guides/content-collections/) validate fields and references. Add a separate check across languages. | Build a small typed content index. [Next MDX](https://nextjs.org/docs/app/guides/mdx) needs an explicit frontmatter strategy. Markdown plus a schema also works. | Same editorial work. A CMS or preview server adds a dependency with no current use case. |
| Localization and SEO | [Prefix both locales](https://docs.astro.build/en/guides/internationalization/). A shared layout renders the head from the content index. | [Locale segment](https://nextjs.org/docs/app/guides/internationalization/) plus generated paths and metadata. Locale redirects belong to the static host. | A request can inform localization. Explicit locale URLs remain preferable for shared links. |
| Images and styling | [Build-time image transforms](https://docs.astro.build/en/guides/images/) and [Tailwind's Vite plugin](https://tailwindcss.com/docs/installation/framework-guides/astro). Limit generated variants. | Pre-generate responsive files or choose an appropriate image loader. The default request-time optimizer is unavailable. [Tailwind uses PostCSS](https://tailwindcss.com/docs/installation/framework-guides/nextjs). | The optimizer can run on the server. Account for its cache, CPU and writable paths. |
| Hosting and updates | Nginx serves the checked output. Publish a new build for content changes. | Same Nginx model. Verify direct loads, navigation payloads and asset paths on Linux. A new build publishes updates. | Caddy can proxy to Node directly. Plan process health, updates, storage, memory, cache behavior and [version compatibility](https://nextjs.org/docs/app/guides/self-hosting). |
| Limits | Preview or per-request features require a separate service or a server adapter. Many islands sharing state increase complexity. | No request cookies, Server Actions, ISR, runtime redirects or incoming request logic in the exported site. Static GET output is possible. | A server solves real dynamic needs but adds operations and test cases to a content site. |

**Why Astro wins here.** Visibility in search depends on the rendered content,
metadata and links in either stack. Astro gives this particular site a direct
path to schema-checked writing and a small browser boundary. Next.js export is
the stronger exercise in React application structure. Docker, Nginx, CI,
Linux diagnostics, Playwright and rollback are available with either export.
No measured speed, memory or ranking advantage is claimed.

## What would change the choice?

- Prefer Next.js export if the main learning outcome becomes building the whole
  interface with App Router, layouts and Server Components while keeping static hosting.
- Reassess a Node deployment or an Astro server adapter if authenticated previews,
  personalized content or server-managed writes become actual requirements.
  Evaluate the simplest service that meets the new need.
- A text-only blog, more translated articles or a downloadable PDF fit the
  current plan. Plain React with Vite would require assembling the extra
  [pre-rendering step](https://vite.dev/guide/ssr) and content pipeline.

## Version evidence

Documentation and the npm registry's stable tags were checked on 2026-12-21.
These are historical research inputs. The [package manifest](../../package.json)
and [lockfile](../../package-lock.json) record the compatible set selected in
phase 04.

| Component | Observed stable version | Reference |
| --- | --- | --- |
| Astro and React integration | 7.5.2 and 7.1.10 | [Astro releases](https://astro.build/blog/) · [integration package](https://registry.npmjs.org/@astrojs%2freact/latest) |
| Next.js | 16.5.3 | [Support policy](https://nextjs.org/support-policy) · [package](https://registry.npmjs.org/next/latest) |
| React and React DOM | 19.3.1 | [React versions](https://react.dev/versions) · [package](https://registry.npmjs.org/react/latest) |
| TypeScript | 7.1.2 | [TypeScript](https://www.typescriptlang.org/download/) |
| Tailwind CSS | 4.3.5 | [Tailwind releases](https://tailwindcss.com/blog) |
| Playwright Test | 1.66.1 | [Playwright release notes](https://playwright.dev/docs/release-notes) |

The observed Node.js 24.18.0 installation satisfies the declared package engine
ranges for both candidates. Recheck the supported [Node.js release line](https://nodejs.org/en/about/previous-releases)
and pin a tested patch in the build environment. Package metadata does not
establish that a full installation or build will succeed.

See the [content plan](../architecture.md), [release design](../delivery.md)
and [case study plan](../case-studies/portfolio.md).
