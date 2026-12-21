---
projectId: campaign-archive
locale: en
slug: campaign-archive
status: published
order: 3
title: Campaign archive
category: Collaborative tools
summary: A tabletop group shares a map and a cast of characters. When the game master deletes a place, players keep their private notes in their own journals.
tech: [JavaScript, Node.js, SQLite]
---

## Who owns the notes on a shared place?

Imagine a group exploring the Old Mill. One player writes down a clue about a hidden door. Another records a promise to the miller. Everyone can see the mill on the map, but each player can read only their own notes. When the game master removes the mill from the archive, both players still need those notes for the next session.

1. Check permission to delete
2. Transfer each private note
3. Delete the shared place

## A journal for each player

The Node.js service checks the caller’s role before allowing a deletion. Each note carries its owner’s identity. The service uses that identity to select the destination journal for each note, even though the game master initiated the request. Each player can then find their own writing in the journal after the place disappears.

## If a transfer fails

The transfers and the deletion share a single SQLite transaction. If a journal write fails, SQLite can roll back the entire operation, including earlier writes. In the mill example, a failure while saving the promise would also undo the journal entry about the hidden door. A local test deliberately interrupted a transfer and confirmed that the deletion rolled back. The game master can try again with the shared record still in place.

## A stale edit can still slip through

Someone with editing rights might update the shared description while the game master has an older copy open. When a client sends the record version, the service rejects a stale update. The version is optional. A client that omits it can overwrite a more recent edit.
