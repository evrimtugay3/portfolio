---
caseId: api-permissions
locale: en
slug: api-permissions
status: published
order: 2
title: One endpoint, different permissions
category: API modernization
summary: A citizen needs to see the status of their own application. How should a shared REST endpoint limit which records and fields it returns as the portal grows?
tech: [.NET, REST, API Gateway, SQL]
---

## Who can see this application?

Imagine a citizen checking a permit application. They need the current
status. The reviewer assigned to the case also needs supporting documents.
Both requests can use the same application number. The API still has to
decide which person can perform which operation on that record.

## My contribution

I work on citizen portals and systems that handle large datasets.
I consolidated legacy integrations into parameterized REST endpoints with
permission checks. My work also covered API gateway integration,
parameterized queries, audit logging and trace identifiers for following
requests across services.

## How I would scope a request

In this example, I would use the signed-in identity to check permission for
the requested operation, then restrict the database query to records the
caller may access. Citizens could read the status of their own applications.
Reviewers could see the fields needed for cases assigned to them. I would
define the allowed fields for each operation so that adding an internal
note to a record would leave the public response unchanged.

## Keeping large lists manageable

For a citizen’s application history I would apply the same ownership
filter on every page, select only the summary fields and cap the page size.
I would sort by submission time and use a unique record ID to break ties.
The next page would start after that pair of values. This makes it easy
to continue reading a long list, at the cost of giving up arbitrary jumps
to numbered pages.

## A page boundary in a local test

I created five fictional applications in SQLite for this portfolio.
Three had the same submission time and one belonged to another citizen.
The two pages returned all four permitted records exactly once, without
internal notes. A separate query returned the review note only to the
assigned reviewer. This fixture checks the rules. Performance at scale
needs its own measurement.

## How I would check the migration

I would compare the old and new responses using fictional applications.
I would check access to another person’s record, the absence of internal
notes and a page boundary where several applications share a timestamp.
For a discrepancy, I would use the trace ID to find the access decision
in the audit log without copying the applicant’s details.
