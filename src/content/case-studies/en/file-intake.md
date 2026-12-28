---
caseId: file-intake
locale: en
slug: file-intake
status: published
order: 6
title: When a file’s name and contents disagree
category: File management
summary: A shared upload service needs to check what arrived and whether the calling application may store it. A mislabeled document illustrates both decisions.
tech: [ASP.NET Core, PostgreSQL, MinIO, S3]
---

## A shared upload service

I developed a central file management service for several enterprise applications.
My work included application permissions, uploads and downloads, and integration
with S3-compatible object storage. For incoming files I worked on a list of
allowed extensions, MIME type validation and checks against the signature bytes
that help identify a format.

## Moving existing files

I designed file migrations that could resume after an interruption. That is
a different problem from validating a new upload. To check a migration
today, I would interrupt a synthetic batch after a file was stored but
before progress was recorded. After restarting, I would compare the
source and destination lists, including duplicate entries and file sizes.

## A fictional document upload

Imagine a form that accepts PDF documents. An application submits a file
called `receipt.pdf` and declares the MIME type `application/pdf`. The first
bytes of the file match a PNG image. In this example I would reject the upload
and ask the sender to export the receipt as a PDF before trying again.

## Why the labels can agree

A client can derive the MIME type from the filename. When it does, renaming
a file can change both labels in the request while leaving the contents
untouched. Reading the signature gives the service another signal. Even a
matching signature tells us little about the rest of the document.

## Who can store the document?

Suppose the sender now supplies a valid PDF. The application still needs
permission to upload it for that purpose. I would keep these decisions separate
in the example. Correcting the format can resolve a type mismatch. It leaves
the application’s access rights unchanged.

## How I would test the boundary

I would use an authorized test application to upload a synthetic PDF, download
it and verify the contents. That gives me a successful upload for comparison.
Next I would try the mislabeled PNG with the same application and the original
PDF with an application that lacks upload permission. For each rejection I
would check the reason and verify that no new document became available for
download.
