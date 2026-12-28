---
caseId: report-generation
locale: en
slug: report-generation
status: published
order: 4
title: The PDF opens. Is the report correct?
category: Report and document generation
summary: A workshop report has the right number of rows and the right total, yet one session is missing. What should a replacement report generator have to prove?
tech: [.NET, Word, PDF, Linux]
---

## What I built

I developed shared .NET services that process Word documents, generate
PDFs and render QR codes and barcodes on Linux. I also worked on masking
sensitive fields. The workshop below is a fictional example I built to
explain how I’d assess a change to a report generator.

## Two mistakes that cancel out

A coordinator needs attendance by session. The morning and evening
sessions had the same turnout. If the report repeats the morning row
in place of the evening row, both the grand total and the row count
still match. A valid PDF can send the coordinator to the wrong room.

## What should match?

I’d start with a short list checked by hand. I’d compare each session ID
and its attendance with the extracted rows, including how often each row
appears. A set of IDs alone can miss a duplicate. I’d also check the
extracted text for fields that should have been omitted.

## Where a text check falls short

A long title can push the last line outside the printable area while
leaving it in the PDF text. I’d render a second fixture with Turkish
characters and a page break, then inspect the final row, the repeated
heading and the space around the barcode. I’d decode the barcode
separately to check its value.

## How I’d make a release decision

A different line wrap can be harmless. A missing session changes the
meaning of the report. I’d block the switch on a content mismatch and
review layout differences with the same fonts installed. The comparison
below checks fictional rows in memory. It doesn’t exercise a PDF renderer.
