---
caseId: portfolio-release
locale: en
slug: portfolio-release
status: published
order: 3
title: What can a health check miss?
category: Release engineering
summary: How this portfolio checks for missing translations before a build ships, and what still needs testing on a server.
tech: [Astro, TypeScript, React, Playwright]
---

## One article, two addresses

The English and Turkish versions of this article have different URL endings.
Each Markdown file carries the same article ID and its own localized slug.
The build pairs the files by ID and checks that each published version has a
unique address and a published counterpart.

## What the local test showed

An integration test created a disposable copy of the site and added a
synthetic English article marked for publication. The Astro build stopped
with a missing Turkish translation error. Adding the Turkish file under
the same ID made the next build pass. The test left the working collection
untouched.

## What that check costs

An editor can keep a draft in just one language. Publishing a new article
requires both translations to be ready together. This can delay a release,
but a reader switching languages always has a matching destination in the
generated route index.

## What remains to test

The next rehearsal will run against an isolated Nginx instance. One copy of
the build will lack a Turkish HTML file. Another will serve English content at
the Turkish address. The plan is to compare direct requests with the health
probe, then restore a previous build and verify its identity and both pages.
Those server responses and recovery steps remain unverified.
