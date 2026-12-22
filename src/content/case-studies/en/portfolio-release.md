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

## A broken release that passed its probe

I tested a deliberately damaged copy in an isolated Nginx container.
The health endpoint returned 200. One Turkish page had lost its HTML file.
Nginx originally returned 403 because the empty directory still existed.
I changed the route to check for the index file directly and repeated
the test. The missing page returned 404. A second Turkish URL returned
200 with an English document. Checking the language tag caught that error.

## Restoring the known image

The test started the original Docker image again without rebuilding it.
It verified the revision, both translations, a stylesheet and the résumé
downloads. This exercise tests a local recovery path. A live rollback
also depends on routing, TLS and the release history on the server.
