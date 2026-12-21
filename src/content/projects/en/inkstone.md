---
projectId: inkstone
locale: en
slug: inkstone-wenlark
status: published
order: 1
title: Inkstone & Wenlark
category: Language learning
summary: Inkstone brings Mandarin practice to the web. Wenlark lets learners keep studying and taking notes offline on Android.
tech: [React, TypeScript, IndexedDB, Android]
---

## What if the phone misses the reply?

A learner finishes a lesson as the connection drops. The server has saved the
notebook, but Wenlark still marks it as pending. When the phone retries, the
older version in that request can trigger a conflict.

1. Save locally
2. Retry the upload
3. Check the server copy

## Recognizing a successful save

Wenlark keeps the notebook, its pending changes and the last confirmed version
in one IndexedDB record. After a conflict, the app reads the server copy. It
confirms the save only when both the expected version and the submitted content
match.

## When the copies disagree

Two devices can edit the same notebook independently. If the copies differ,
Wenlark asks the learner which one to keep. The learner can export local notes
before switching to the server copy. This preserves a recovery option at the
cost of a manual decision.

## Next test

The next test would take one phone offline, edit the same notebook on both
phones and reconnect. The check would follow the conflict through to the
exported file to verify that the offline notes can still be recovered.
