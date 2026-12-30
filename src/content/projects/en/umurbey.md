---
projectId: umurbey
locale: en
slug: umurbey
status: published
order: 1
title: Umurbey
category: Citizen portal
summary: I built application forms and modernized appointment scheduling. I used PostgreSQL leases to coordinate background jobs across service instances.
resumeSummary: Built application forms and coordinated appointment jobs with PostgreSQL leases.
tech: [ASP.NET Core, Razor, Oracle, PostgreSQL, Coravel]
---

## Two views of an application

A person submitting a form wants to know whether the application went through.
Staff need to find that same application among many others. I worked on both
sides of Umurbey, from registration and licensing screens to the .NET services
that validate submissions and retrieve records.

## Moving work off the browser

I built forms with Razor and JavaScript and kept validation in the API as well.
That let the screen give immediate feedback while the service checked what
actually arrived. For long lists I configured DevExtreme to send filters and
page requests to the server. The browser could then ask for a single page.

1. Choose a filter
2. Query matching records
3. Return one page

## Changing the API in stages

I introduced REST endpoints alongside existing WCF integrations and kept the
Oracle workflows available during the transition. This gave clients time to
move separately. It also left two contracts to maintain. One detail I watch
during this kind of change is what an older screen receives when a search
returns no matches.

## Who runs the next appointment job?

Several instances of the appointment service can wake up for the same job.
I used Coravel to schedule the work and a time-limited lease in PostgreSQL to
decide which worker could take it. If that worker stopped, another could
take over after expiry.

## The limit of a lease

A short lease allows an earlier handover but a slow worker can outlive it.
A longer lease delays recovery. I would test a paused worker that comes
back after a handover and tries to publish an old list of available slots.
The example below isolates that risk.
