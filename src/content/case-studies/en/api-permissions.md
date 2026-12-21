---
caseId: api-permissions
locale: en
slug: api-permissions
status: published
order: 2
title: One endpoint, different permissions
category: API modernization
summary: Moving similar queries behind one REST endpoint raises a question about access. Which operations should each caller still be able to perform?
tech: [.NET, REST, API Gateway, SQL]
---

## The distinction hidden in a URL

Two legacy operations can take the same input and return very different
information. Imagine one that shows whether an application is complete and
another that returns the full record. When the operation name moves from
the address into a parameter, the caller’s permission to see the full
record still needs a separate decision.

## My contribution

I consolidated legacy integration services into parameterized REST endpoints
with permission checks. I worked on parameterized queries, audit logging and
trace identifiers to follow requests across services. The design had to account
for which operations a caller could use within the shared endpoint.

## A contract you can review

In this example, a reception desk needs the status of an application.
A reviewer also needs the supporting details. I would write those permissions
down as a small table before mapping either client to the shared endpoint.
That table makes an important test visible. Keep the caller and the record
fixed, then change only the requested operation.

## Where the complexity goes

Separate routes make operations easy to distinguish at a glance. A shared
route gives similar requests a common contract, but each new option adds
another decision about who can use it. The list of permissions becomes part
of the work of changing that contract.

## How I would check the migration

I would replay fictional requests against the old and new interfaces,
comparing allowed fields as well as rejected operations. For a mismatch,
I would follow the trace identifier to the access decision and check the
audit entry. The question is specific enough to investigate without
reproducing the applicant’s personal details.
