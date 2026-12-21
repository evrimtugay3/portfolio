---
projectId: questpdf
locale: en
slug: questpdf-service
status: published
order: 2
title: QuestPDF Service
category: Document generation
summary: A .NET API turns text and tables from a JSON request into a print-ready PDF with a consistent layout across applications.
tech: ['C#', ASP.NET Core, QuestPDF, Docker]
---

## What happens when every renderer is busy?

Imagine a reporting screen where several people request a PDF at the end of a shift. Each report contains a short introduction and a long table. QuestPDF Service builds the entire document in memory during the request. When all rendering slots are in use, the API asks the calling application to try again later.

1. Read the JSON request
2. Validate text and tables
3. Render the PDF in memory

## Who can request a report?

This standalone project gives application developers a common way to print structured documents. The ASP.NET Core API authenticates the application making the request. That application remains responsible for deciding which reports the person at the screen can access.

## A shared layout

The caller supplies text blocks, tables and section options as JSON. The service checks content limits before QuestPDF lays out the pages. Bundling fonts with the application reduces reliance on the fonts installed on each host. A new layout option requires a change to the shared service.

## Who retries the request?

A successful request returns the PDF directly. This keeps the service free of a background queue and a document archive. The calling application decides how long to wait between attempts and when to let the user try again.

## What the checks establish

The reviewed GitHub Actions run passed for the recorded revision. The smoke tests check response type, the PDF header, invalid input and client access. Page breaks and Turkish characters still need a visual check with a sample report.

## Measuring peak memory

The service checks output size after rendering. Even a rejected document can consume memory while its pages are being built. A planned load test would request long tables concurrently and measure peak memory, including requests that exceed the output limit.
