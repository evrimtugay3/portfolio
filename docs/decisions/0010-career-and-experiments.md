# 0010 · Career history and reproducible experiments

28 December 2026 · Phase 11

## Context

The earlier résumé grouped five engineering topics under one date. It was
difficult to tell when each role began or how a reader could verify a claim.
Several examples had a related test without a direct link to the relevant
assertion. A PDF reader could also join the words of the name or split
Turkish characters.

## Decision

Keep the existing visual system and localized paths. Load five dated roles
from one bilingual list, distinct from the headline. Keep public experience
anonymous by sector. Show the work performed before the illustrative
diagram. Feature payments, job ownership, portal history, API compatibility
and reporting in that order. Keep file intake and release operations as
additional cases.

Public résumés use the same article as the browser. Print with normal
tracking and a single font covering both languages. Inspect the generated
PDFs visually, extract names, titles and dates with two readers, and check
the case links and page count. A successful extraction is a compatibility
check, not a prediction of a hiring platform's ranking.

For an application copy, pipe a single plain email on standard input into
`npm run assets:application` on a trusted workstation. Only the local
Chromium print document receives the address. The script does not place it
in Astro data, browser storage, public assets or a command argument. Keep
the output under the ignored `.local/applications/` directory. Never attach
those files to the public repository or CI artifacts.

## Evidence and limits

- The catalog test exercises legacy array responses and validation errors.
  The portal control demonstrates page restoration and late responses.
  Both use invented records. The browser test controls the delayed reply.
- The payment sequence describes possible outcomes for a fictional charge.
  A separate provider would need its own contract and reconciliation tests.
- The [PostgreSQL exercise](../experiments/postgres.md) creates an isolated
  temporary server. A worker blocks on another session, then loses its
  attempt to acquire ownership. A distinct assertion rejects a stale write.
  The static article reads a checked snapshot. Normal builds and the site
  have no connection to the experimental database. Timing ranges overlap.
- A fictional workshop maps rendering and storage failures to different
  recovery actions. Native radio controls work without a client script.
  The sample report prints a reference list and a deliberately incorrect
  second page from the tested fixtures. Its renderer is Chromium. It does
  not reproduce an employer's reporting system.
- The 36-page HTTPS comparison was performed on the earlier release
  `26e5ce5`. It must not be attributed to an unpublished change.

The only extra public PDF paths are the two named synthetic workshop
fixtures. Keep source résumés, employer identifiers, personal contact
details and machine-local reports outside the public build. Review the
full patch and generated files before publication.
