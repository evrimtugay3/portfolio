import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'

const update = readFileSync(
  new URL('../../src/examples/save-availability.sql', import.meta.url),
  'utf8',
)

// A single-process model with a deterministic clock. This exercises the write
// predicate only. No PostgreSQL server, lease acquisition or scheduler is involved.
test('a paused worker cannot reopen a slot after a lease handover', (t) => {
  const database = new DatabaseSync(':memory:')
  t.after(() => database.close())
  database.exec(`
    CREATE TABLE calendar (
      slot TEXT PRIMARY KEY,
      lease_id TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      morning_open INTEGER NOT NULL
    ) STRICT;
    INSERT INTO calendar VALUES ('morning','A1',10,1);
  `)
  const guarded = database.prepare(update)
  const save = (lease: string, tick: number, open: number) =>
    guarded.run({ slot: 'morning', lease, tick, is_open: open }).changes
  const read = () =>
    database.prepare("SELECT morning_open FROM calendar WHERE slot='morning'").get()?.[
      'morning_open'
    ]

  const oldSnapshot = read()
  assert.equal(oldSnapshot, 1)
  assert.equal(save('A1', 10, 0), 0, 'at expiry, even before B takes over')
  assert.equal(read(), 1)

  // A booking arrives and a new owner publishes the refreshed list.
  database.exec("UPDATE calendar SET lease_id='B1', expires_at=20 WHERE slot='morning'")
  assert.equal(save('B1', 11, 0), 1)
  assert.equal(save('A1', 12, oldSnapshot), 0, 'B’s lease is valid but A’s copy is stale')
  assert.equal(read(), 0)

  // Negative control using the same snapshot and a write with no ownership check.
  database.exec('SAVEPOINT control')
  database.prepare("UPDATE calendar SET morning_open=? WHERE slot='morning'").run(oldSnapshot)
  assert.equal(read(), 1)
  database.exec('ROLLBACK TO control; RELEASE control')
  assert.equal(read(), 0)
})
