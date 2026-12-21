# 0004 · Static application foundation

2026-12-21 · Implemented in phase 04

The owner requested the [Astro and React architecture](0002-rendering.md)
after selecting the [hybrid design](0003-visual-direction.md). We need a
small, verifiable application that exercises the production toolchain before
adding the remaining portfolio pages.

## First executable example

Build the same technical preview at `/en/` and `/tr/` using one Astro template.
The local root contains a static redirect to English. Both previews use
`noindex,nofollow` until a public origin and the content are approved. The
preview uses only synthetic responses. It makes no requests to an infrastructure
provider. Its status codes describe expected responses in a simulation.

| Choice | Reason | Cost or limit |
| --- | --- | --- |
| Static output with directory URLs | Each localized entry point produces an HTML file. A static web server can serve the build without a Node process. | Content edits require rebuilding. Preview behavior must still be checked with the actual web server in phase 08. |
| One React island | A reader can change the simulated response. Only this control needs client-side component state. | The first interaction needs the React runtime. The server-rendered example and script-free outcomes preserve the explanation. |
| Local Markdown collections | Schemas check individual entries while an index checks relationships across the published set. A stable ID connects two different slugs. | A missing published translation intentionally stops the build. Draft-only records remain outside the index. |
| Typed interface copy | A missing label in either locale becomes a type error. Only the current language's control labels cross the island boundary. | A change to UI text requires a build. Long-form text belongs in Markdown. |
| Tailwind through Vite | A single CSS theme maps the approved palette and fonts to semantic names. Explicit source detection limits utility discovery to `src/`. | The current preview follows system theme. A persistent manual preference belongs to the shared site design. |
| Local fonts | Fontsource packages make typography available without a third-party request at runtime. | Pre-release checks must include font transfer size and applicable licenses. |
| Separate checks | Prettier covers formatting, ESLint covers code patterns and Hooks, and Astro checks TypeScript in templates and TSX. Node tests exercise logic. Playwright checks the generated site. | Running the complete suite takes longer than the unit tests. Use `npm test` while editing pure functions. |

The implementation follows the official [React integration](https://docs.astro.build/en/guides/integrations-guide/react/),
[visible hydration](https://docs.astro.build/en/reference/directives-reference/#clientvisible),
[content collections](https://docs.astro.build/en/guides/content-collections/),
[Astro type checking](https://docs.astro.build/en/guides/typescript/) and
[Tailwind Vite setup](https://tailwindcss.com/docs/installation/framework-guides/astro).

## Toolchain constraints

- Use Node 24.18.0 from [the version file](../../.nvmrc). CI reads the same
  file. Keep the npm lockfile in Git and install with `npm ci` for verification.
  Direct dependency versions are explicit in [package.json](../../package.json).
- The selected `@astrojs/check` 0.9.12 accepts TypeScript 5 or 6. The installed
  `typescript-eslint` 8.77.0 accepts versions below 6.1. Use TypeScript 6.0.3
  with Astro's strictest preset. Review both peer ranges before a major upgrade.
  The earlier registry snapshot in decision 0002 was a research input.
- Pure TypeScript tests use [Node's built-in type stripping](https://nodejs.org/api/typescript.html)
  with explicit `.ts` import extensions. Type checking runs separately.
  Keep runtime transforms out of the pure functions. Astro and Vite handle TSX.
- SVGO 4.1.0 pulls in the 7.x line of `css-what`. The
  [parser](https://github.com/advisories/GHSA-2xp8-p559-r942),
  [serializer](https://github.com/advisories/GHSA-9j36-46c5-8qff) and
  [selector escaping](https://github.com/advisories/GHSA-4x64-245j-54h4)
  advisories list 8.1.0 as the patched release. The npm override applies
  only under this SVGO version. It crosses a major version boundary.
  Recheck the override on each Astro update and remove it when upstream
  supports a patched version. Verify the SVG build and `npm audit` after changes.

## Boundaries

The [CI workflow](../../.github/workflows/ci.yml) reads the repository on
pull requests and pushes to `main`. It runs checks, a static build and
Chromium journeys. It carries no deployment credentials or publishing steps.
The [delivery plan](../delivery.md) covers later deployment and recovery.

Keep private research in the ignored local area. The development server
[deny list](https://vite.dev/config/server-options#server-fs-deny) preserves
the Vite default patterns and adds the private workspace directory. Run
development locally. Anything in `public/` would be copied verbatim, so
private files must stay out of that directory and all imports.

## Reproducible experiment

Run `npm run test:content`. The [integration test](../../tests/integration/translations.test.ts)
creates a disposable copy of the application sources, inserts one English
article and expects a specific missing-Turkish-translation error from Astro.
It adds the counterpart, rebuilds and removes the copy. The working content
and the release output stay untouched. This exercises the before-build
condition in the [case plan](../case-studies/portfolio.md). Server behavior,
post-build tampering and recovery still require separate rehearsals.
