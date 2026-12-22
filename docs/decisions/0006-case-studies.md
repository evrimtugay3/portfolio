# 0006 · Evidence behind the case studies

2026-12-21 · Phase 06 · Local editorial review

## Decision

Lead with payment uncertainty. A reader can see the effect of a timeout on
a person using the service and then examine the engineering decision. Give
each professional case a localized diagram, a concrete example and a link
from the relevant contribution. Keep the portfolio release exercise in the
same collection so readers can also explore a reproducible build failure.

The four work accounts describe the developer's own contributions as
reported by the developer. The examples use invented records, roles and
timelines. No employer source, service address, operational schema, account
data or unapproved performance figure belongs in a case.

## What each story can support

| Story | Basis for the claim | Limit |
| --- | --- | --- |
| [Payment timeouts](../../src/content/case-studies/en/payment-timeouts.md) | Work on payment, inquiry, cancellation, idempotency and transaction tracking. | The payment reference, wording and response table illustrate a proposed flow. The provider contract and production outcomes are unconfirmed. |
| [API permissions](../../src/content/case-studies/en/api-permissions.md) | Work on citizen portals, large datasets, permission checks, parameterized queries and tracing. | The applicant, assigned reviewer, field selection and cursor policy illustrate a proposed contract. Counts remain private. |
| [Job ownership](../../src/content/case-studies/en/job-ownership.md) | Work with Coravel and PostgreSQL leases. A separate SQLite experiment exercises a conditional write. | The experiment models an ordering in one process. It cannot establish how a distributed scheduler behaves in production. |
| [File intake](../../src/content/case-studies/en/file-intake.md) | Work on a shared file service, application permissions and format checks. | The receipt, sample file types and expected decisions are illustrative. No employer system was probed. |
| [Portfolio release](../../src/content/case-studies/en/portfolio-release.md) | An isolated translation build test, browser checks and an Nginx rehearsal in Docker. | The React simulation uses synthetic responses. The [container test](0007-delivery.md) covers local recovery only. |

## Reproduce the payment and portal decisions

Run `node --test tests/unit/decisions.test.ts` with the pinned Node version.
The [tests](../../tests/unit/decisions.test.ts) use SQLite in memory. A
partial unique index keeps the first payment open across a second click.
A late response after confirmation changes zero rows. A separate bill can
be retried after a definitive decline.

The portal test inserts five applications. Three share a timestamp. The
citizen sees four distinct records on two pages with no internal notes.
Only the assigned reviewer can read the example note. This small fixture
checks access and ordering. Provider behavior, concurrent writers and
large-dataset performance require separate tests.

## Personal work

Phase 01 recorded local source inspections and selected test results.
The project articles retain that scope. The portfolio test suite does not
execute any of the original applications.

- **Inkstone and Wenlark** share a learning workflow. Web profile storage and
  optional Android notebook synchronization have separate backends. Selected
  tests cover interrupted updates and retries. Two-device recovery is open.
- **QuestPDF Service** is a personal service distinct from enterprise report
  generation. The inspected revision had a successful CI run. Peak memory
  and visual fidelity of rendered reports remain open.
- **Campaign archive** uses a fictional setting and original artwork. A local
  test exercised rollback during note transfer in a working copy. Older
  clients can still omit the version check.

Review authorship and permissions before adding repository links, private
interfaces, live demos or third-party art. The visible case and project
illustrations were drawn for this portfolio. Screenshots of the portfolio
show the editorial examples.

## Reproduce the scheduling example

![Rendered portfolio example with the control, guarded result and SQL](../design/ownership-experiment.png)

Run `node --test tests/unit/ownership.test.ts` with the repository's Node
version. The [test](../../tests/unit/ownership.test.ts) creates a temporary
in-memory database. It rejects a write at expiry, accepts the new lease
holder's update, then rejects the former holder's stale update. An
unconditional write serves as the negative control. The article displays
the very same [SQL statement](../../src/examples/save-availability.sql).
The clock ticks and lease identifiers are test inputs. Testing real lease
acquisition or contention requires a separate environment.

## Editorial trade-offs

The occupational examples give readers concrete decisions to discuss while
leaving production outcomes open. The résumé selects five contributions
for one page. The full experience page covers all seven. The archive adds
a third personal project to the index while the home page and résumé retain
the two primary product walkthroughs.

Before release, review the first-person claims with the owner, confirm the
employment timeline, agree on any publishable measurements and inspect both
PDFs. Building an article locally grants no permission to publish it.
