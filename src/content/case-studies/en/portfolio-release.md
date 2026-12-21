---
caseId: portfolio-release
locale: en
slug: portfolio-release
status: published
order: 5
title: What can a health check miss?
category: Release engineering
summary: This portfolio tests English and Turkish pages together. Try a missing file and a successful response that delivers the wrong language.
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

## A page can still be in the wrong language

The build test also checks that each example page lists the right
canonical URL and links to its translation. Playwright opens the generated
pages and compares their language tags with their paths. An English paragraph
inside a correctly labelled Turkish page could still slip through. That
requires an editorial check.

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
