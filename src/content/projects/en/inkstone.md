---
projectId: inkstone
locale: en
slug: inkstone-wenlark
status: published
order: 4
resumeSummary: Built an offline Android notebook and tested sync recovery after a lost reply.
title: Inkstone & Wenlark
category: Language learning
summary: Inkstone brings Mandarin practice to the web. Wenlark lets learners keep studying and taking notes offline on Android.
tech: [React, TypeScript, IndexedDB, Android]
---

## What if the phone misses the reply?

A Mandarin learner adds a pronunciation note to a notebook on the train. The server saves it just as the phone loses reception. Wenlark still shows a pending change. When the connection returns, the phone sends the same edit again. The server now has a newer version and reports a conflict. How can the app tell whether that version came from the first upload or from another device?

1. Save the edit locally
2. Retry the upload
3. Compare the server copy

## Two paths for study data

Both apps use React and TypeScript for study sessions. In the browser, Inkstone keeps each profile’s progress in SQLite through a Python service. Learners can download material for offline use. On Android, Wenlark packages the lessons with the app. Learners can opt in to syncing their notebook through a separate .NET service backed by PostgreSQL.

## Recognizing a successful save

Wenlark writes the notebook, its pending status and the last confirmed version to a single IndexedDB record. After a conflict, the app reads the server copy. It acknowledges the earlier save only if the version matches the expected revision and the content matches the upload. A version number alone cannot identify the edit.

## When the copies differ

The whole notebook shares one version. A learner editing separate entries on two devices can therefore trigger a conflict. Wenlark leaves the choice to the learner, who can export local notes before switching to the server copy.

## Testing recovery

Selected Node.js tests passed locally for interrupted content updates and profile isolation in Inkstone, and for retrying a save after a lost reply in Wenlark. The next test needs two phones. With one offline, edit a different entry on each, reconnect and check whether the exported file preserves the offline note.
