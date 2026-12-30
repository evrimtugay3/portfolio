---
projectId: reportserver-v2
locale: en
slug: reportserver-v2
status: published
order: 3
title: ReportServer V2
category: Document generation
summary: I built a shared .NET service that turns Word templates into PDFs on Linux. The work included QR codes, barcodes and masking sensitive fields.
resumeSummary: Generated PDFs from Word templates on Linux, with QR codes, barcodes and field masking.
tech: [C#, ASP.NET Core, Word, PDF, Linux]
---

## One template, many reports

A form can look right with a short name and spill onto another page with
a longer one. My work on ReportServer V2 covered the path from a Word
template and its input data to the PDF that someone opens or prints.

## Keeping layout decisions in one place

I built the shared .NET service that filled Word templates and rendered them
as PDFs. I implemented QR codes and barcodes and worked on masking sensitive
fields. A template lets the layout change without asking each application
to redraw the report. The trade-off is that a shared template change can
affect several callers at once.

1. Fill the Word template
2. Render text and codes
3. Produce the PDF

## When the same template moves to Linux

I investigated native rendering dependencies in Linux containers.
Font substitution can change a line break, push a row onto another page
or leave too little space for a barcode. To check a change, I would render
the same input in both environments and compare the last row on each page,
Turkish characters and the decoded value of each code.

## A PDF can open and still be wrong

I use two separate checks in the example below. First I compare the
printed reference with the value read from its code. Then I check both
against the source. Two matching labels can still belong to the wrong
document. Neither check measures how well a physical scanner reads the page.

## Separating generation from delivery

I kept report generation separate from file storage. This lets me ask
two different questions when a caller cannot download a report.
Did the renderer produce the intended document? If so, did that exact
file reach storage? The linked case includes sample PDFs with an error
that a check of the totals alone would miss.
