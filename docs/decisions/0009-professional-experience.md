# 0009 · From personal contribution to a worked example

2026-12-28 · Phase 10 · Local review

## Decision

Start with the citizen portal. A reader can follow one visible symptom
through a filter, a page request and a query. Payment uncertainty and
API compatibility follow on the home page. Report generation and job
ownership complete the five featured studies. File intake and the
personal release rehearsal keep their existing pages.

The five contributions in each résumé link to the corresponding articles
through the localized content index. This puts reporting on the one-page
résumé in place of file intake. All seven contributions remain on the
experience page. The job title describes the current role. Interest in
senior roles belongs on the contact page.

## Evidence boundaries

The professional passages describe the developer’s account. Every
worked example uses synthetic records. No production volumes, provider
guarantees, employer-specific details or measured business outcomes
are inferred from these exercises.

| Study | Contribution | Independent example and limit |
| --- | --- | --- |
| Portal | Form design, implementation and .NET validation. | Filter four records at two per page. Keeping page two after filtering hides both matches. No production migration or incident is claimed. |
| Payments | Payment integration, inquiries, cancellations and transaction tracking. | An in-memory SQLite test exercises repeat clicks and a delayed confirmation. Provider behavior requires a separate check. |
| API modernization | Consolidating integrations, checking permissions and tracing requests. | A [fictional library test](../../tests/unit/catalog.test.ts) compares a wrapped response with an adapter. The linked SQLite test covers access and ordering on a different data set. |
| Reporting | Shared document processing, PDF generation, QR codes and barcodes. | A row comparison finds a duplicate and an omission despite equal totals. The sample does not render a PDF or establish print fidelity. |
| Job ownership | Team contribution to scheduling with Coravel and PostgreSQL. | A local SQLite control and guarded update demonstrate a change in availability. This exercise runs in one process. |

## Implementation and checks

Use the [existing collection](0006-case-studies.md) and keep previously
published slugs. Reusing the API article preserves incoming links and
avoids a second article about the same integration. Each new case adds a
paired Markdown entry, diagram, illustration, table and expandable result.
Static HTML keeps the comparisons available without client scripts.

The [fixture tests](../../tests/unit/portal-and-report.test.ts) exercise
the same functions as the expandable results. Browser tests follow both
languages from the index and the experience page, check the reading order
and verify the five absolute résumé destinations. Inspect generated PDF
links and page count separately, alongside both sharing images.

Publication requires a review of the public diff and explicit approval.
The [delivery procedure](../delivery.md) remains unchanged.
