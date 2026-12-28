---
caseId: job-ownership
locale: en
slug: job-ownership
status: published
order: 5
title: Which worker can save the result?
category: Distributed systems
summary: A background job changes hands. The first worker wakes up with an old list of appointments. Can it put a booked slot back on the list?
tech: [ASP.NET Core, Coravel, PostgreSQL, xUnit]
---

## My part in scheduling

I helped modernize an appointment system for staff and the public.
I worked with the team on coordinating scheduled jobs across service
instances using Coravel and PostgreSQL. A lease gives one worker
responsibility for a job for a limited time.

## Two workers, two results

Imagine a job that refreshes the list of available appointments. Worker A
sees a free morning slot and pauses. Its lease expires. Someone books the
slot. Worker B takes over, reads the calendar and updates the list. A then
resumes with its earlier result. If A saves that copy, the booked slot
could appear available again.

## How long should the lease last?

A short lease lets another worker take over sooner after a crash. It also
gives a slow worker less time to renew. A longer lease delays recovery.
Either way, A can still resume after its lease expires. The service needs
a way to decide whether it can accept A’s result at that point.

## Checking ownership when saving

For this example I would give each new lease a unique ID. The worker
would submit that ID with its result. A single SQL `UPDATE` would check
both the ID and the expiry time as it saves the slot’s availability.
A separate check would leave time for another worker to take over
between the check and the write.

## Why both conditions matter

At the instant A’s lease expires, the database may still hold A’s ID.
The time check rules out a write even before B takes over. Once B has a
new lease, the expiry time is in the future again. Now the ID check
rejects A’s old result. In either case I would discard A’s copy.
