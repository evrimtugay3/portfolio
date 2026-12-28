---
caseId: portal-modernization
locale: en
slug: portal-modernization
status: published
order: 3
title: Where did my application go?
category: Citizen portal modernization
summary: A new status filter makes a submitted application disappear. I trace the problem from the page controls to the query that supplies the list.
tech: [ASP.NET Core, Razor, JavaScript, Entity Framework Core]
---

## My role across the stack

I designed and built registration and licensing forms for citizen portals
and implemented the .NET rules behind them. I worked with both .NET Framework
applications and ASP.NET Core services. To explain how I’d check a screen
during a migration, I built a separate example with fictional applications.

## A correct query, an empty screen

Imagine someone on page two of their application history. They choose
“In review” and see no results. The service found two matches, both on
page one. The screen sent the new filter with the old page number. The
query answered the question it was asked, but the person now has a reason
to submit the same application again.

## When should the page change?

I’d reset the page when the filter changes. Always resetting it would
also put someone back on page one every time they returned from a detail
view. For that journey I’d restore the previous filter and position, then
check that the person can still access the record.

## Where the list starts

The service should first limit the records to the current user, apply
the filter and then paginate. For submissions with the same timestamp,
I’d sort by a unique record ID as a second key. Otherwise the same
record could appear on two pages even when the data hasn’t changed.

## What I’d verify before switching screens

I’d compare the record IDs and available actions on the old and new
screens for the same fictional account. I’d also delay an earlier
request to check that its response can’t replace a newer result.
Try the two filters below, open a record and go back. You can also release
a delayed reply after a new search. The SQLite test checks record access
and ordering separately.
