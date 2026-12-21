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

Each request builds a complete document in memory. A single long report can
fit comfortably, yet several similar reports arriving together can put the
service under memory pressure.

1. Read the JSON request
2. Validate the document
3. Render the PDF

## Limiting work before rendering

The API checks text and table limits before QuestPDF starts laying out pages.
It also limits how many documents can render at once. When all slots are in
use, the caller receives a response asking it to retry later.

## Where the trade-off lands

An application can send the document and receive the PDF in the same request.
There is no background queue to manage. The caller takes responsibility for
retries, including deciding when a report is no longer worth waiting for.

## Next test

The output size check runs after the PDF has been generated. A useful load
test would request long tables from several clients at once and measure peak
memory during rendering, including documents rejected by the final size check.
