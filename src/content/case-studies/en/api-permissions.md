---
caseId: api-permissions
locale: en
slug: api-permissions
status: published
order: 4
title: Will the old API client still work?
category: API modernization
summary: In a library catalog, a small change to an API response can turn “Enter a four-digit year” into “No books found.”
tech: [.NET, REST, API Gateway, SQL]
---

## The integrations I modernized

I designed and built parameterized REST endpoints with permission checks
to consolidate legacy integrations. My work on citizen portals also covered
parameterized SQL queries, API gateway integration, audit logs and trace
IDs for following requests across services.

## What an empty list means

In a fictional library catalog, an older client expects an array of books.
A search for titles published in 1984 finds one book. The year 1985 is
valid but has no matches. The API returns HTTP 200 and an empty array
(`[]`). The client shows “No books found.” If the new API wraps that array in
`{"items":[]}`, the status code stays the same, but the client can no
longer read the list.

## What a typing error means

A reader enters `19x4`. Under the existing contract, the service returns
HTTP 400 and the client displays “Enter a four-digit year.” Returning
an empty array with HTTP 200 would tell the reader that the library had no
matching books. The reader might give up on a search that one keystroke
could fix.

## What the adapter changes

In this example the new endpoint returns an object with an `items` field.
An adapter unwraps it for the old client on a successful search and keeps
the validation error on a bad year. Hiding every failure behind an empty
array would avoid a client error but give readers the wrong instruction.

## What the reader sees

I modeled the three searches in a local TypeScript test. The sample client
rejected the wrapped response even with HTTP 200. With the adapter, it
showed the matching title for 1984, an empty result for 1985 and a prompt
to correct the year for `19x4`. I’d still check all three journeys in the
actual client before switching services.

## A separate test for access and pagination

The linked SQLite test uses five fictional applications in a citizen portal.
It filters each page by the signed-in citizen and breaks ties in submission
time by record ID. The two pages return all four permitted records exactly
once, without internal notes. The citizen cannot read another person’s
status. Only the assigned reviewer can read the review note.
