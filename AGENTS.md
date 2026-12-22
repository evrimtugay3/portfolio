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
flow diagrams and annotations in details. Read the
[case evidence record](docs/decisions/0006-case-studies.md) before making
changes to the stories. Phase 07 lab checks and phase 08 CI packaging are
documented in the [release record](docs/decisions/0007-delivery.md).
The [production review](docs/decisions/0008-production-review.md) records
the first public release and phase 09 decisions. Use the published site
origin for résumé exports. Preserve evidence links to the reviewed versions.
Read [the portfolio record](docs/decisions/0005-portfolio.md),
[architecture](docs/architecture.md), [delivery](docs/delivery.md) and
[the case study plan](docs/case-studies/portfolio.md) first.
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

## Development workflow

- Use the Node version in `.nvmrc`. Run `npm ci`, then `npm run dev`. Keep
  direct versions and the npm lockfile together. Avoid global tool dependencies.
- Run `npx playwright install chromium` for the locked browser version. Use
  `npm run verify` before committing. It checks formatting, lint, Astro types,
  unit tests, the translated-content build test, the static build and Playwright.
  The standalone `test:e2e` script needs an existing build and a free port 4327.
  For delivery changes run `npm run release:pack` then `npm run test:nginx`
  with Docker running. Start with a fresh staging path. CI produces a runtime
  artifact on trusted main runs. Keep production access outside CI.
- Follow EditorConfig and Prettier. Use PascalCase for component files,
  camelCase for TypeScript values and functions, and lowercase hyphenated URL
  segments. Keep imports of types explicit and testable logic in `src/lib/`.
  Node runs the TypeScript tests directly. Use explicit `.ts` extensions for
  their relative imports. Keep TypeScript syntax erasable in those modules.
- Prefer Astro templates for static UI. Load React only where browser state
  is necessary. Keep an HTML explanation when scripts are disabled. Put copy
  in typed data or Markdown, and keep both locales synchronized.
- After profile, featured work, hero or print changes, run `npm run assets`
  and review both PDFs and both social images before `npm run verify`.
  Leave the public email unset until confirmed. For isolated checks use
  a reserved example origin and keep the preview private.
- Keep `.astro/`, `dist/`, local reports, traces and `node_modules/` out of Git.
  The only release candidate is a reviewed build output with approved server
  files. Record the approved revision and verify the live response after publication.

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
- Record real results, including any unrun suites. Do not report Lighthouse
  targets as measurements.
- Ask for explicit approval before public repository visibility, publication,
  production changes or DNS edits. Inspect the actual hosting setup first.
- Update the plan and add a decision record for significant choices.
