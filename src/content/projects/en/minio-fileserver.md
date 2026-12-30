---
projectId: minio-fileserver
locale: en
slug: minio-fileserver
status: published
order: 2
title: MinIO Fileserver
category: File storage and migration
summary: I built a .NET service that checks uploaded files and stores them in MinIO. I designed migrations to resume after an interruption without restarting the whole batch.
resumeSummary: Designed resumable file migrations and validated uploads against file signatures.
tech: [ASP.NET Core, MinIO, S3, PostgreSQL]
---

## One service for several applications

Several applications needed to upload and retrieve files. I built a .NET service
that managed access for each application and handled storage through MinIO’s
S3-compatible API. That kept storage details out of each client. It also made a
change to upload validation relevant to every application using the service.

## What the file contains

A filename and a browser can both describe the same image as a PDF.
I checked the extension, the declared MIME type and the signature bytes at the
start of the file. The checks catch common format mismatches. They cannot tell
whether every page of a document is readable or whether its contents are safe.

1. Check the declared type
2. Inspect the file signature
3. Store the accepted file

## Resuming a migration

I designed file migrations to resume after an interruption. Restarting the
entire batch would repeat completed transfers. Resuming introduces its own
question when a file reaches storage just before the process stops.
The destination may be ahead of the last recorded progress.

## The check I would make before retrying

I would stop a test transfer at that point and compare the source with the
destination. A missing file needs another transfer. An identical file needs
only a progress update. A different file under the same name deserves a
review before anything overwrites it. Reading every file again costs I/O,
so I would start with the entries whose completion is uncertain.

## Where the reporting service stops

I kept document generation and file storage in different services.
This distinction matters during recovery. If a PDF is already available
and only its upload failed, the first question is whether that output
can be reused. Rendering the template again could pull in newer data.
