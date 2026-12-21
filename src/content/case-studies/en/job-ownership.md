---
caseId: job-ownership
locale: en
slug: job-ownership
status: published
order: 3
title: When a background job outlives its lease
category: Distributed systems
summary: A paused worker wakes up with an outdated appointment list. A small database experiment shows how a booked slot could reappear.
tech: [ASP.NET Core, Coravel, PostgreSQL, xUnit]
---

## My part in the scheduling work

I helped modernize an appointment system used by staff and the public. I worked
on coordinating background jobs across service instances using Coravel and
PostgreSQL. A lease gives one worker responsibility for a job for a limited
time. The tricky part is what happens when that time runs out.

## A fictional handover

Imagine a job that refreshes a list of available appointments. Worker A reads
the calendar and pauses. Someone books a slot. A’s lease expires, worker B
takes over and publishes an updated list. A then resumes with an older result.
If A can still publish it, the booked slot could appear available again.

## Choosing the time limit

A short lease lets another worker take over sooner after a crash. It also
leaves less room for a slow worker to renew its claim. A longer lease delays
the handover. Either way, the lease alone cannot prevent a former owner from
writing a stale result when it resumes.

## A rule for accepting results

For this example, I would give each new lease a distinct identifier. A worker
would present that identifier when saving the list. I would check that the
lease is current and unexpired in the same database operation that accepts the
write. A separate check leaves time for ownership to change before the save.
