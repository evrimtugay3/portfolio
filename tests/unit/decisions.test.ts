import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'

// Synthetic examples only. The worker and provider are represented by ordered
// events in one process. Nothing here initiates a real payment.
test('a timeout keeps the original attempt open until its result is known', (t) => {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  db.exec(`
    CREATE TABLE attempts (
      reference TEXT PRIMARY KEY,
      bill TEXT NOT NULL,
      state TEXT NOT NULL CHECK (state IN ('pending','paid','declined'))
    ) STRICT;
    CREATE UNIQUE INDEX one_active_attempt ON attempts(bill)
      WHERE state IN ('pending','paid');
  `)
  const start = db.prepare("INSERT INTO attempts VALUES (?, ?, 'pending') ON CONFLICT DO NOTHING")
  const finish = db.prepare("UPDATE attempts SET state=? WHERE reference=? AND state='pending'")
  const dispatches: string[] = []
  function request(reference: string, bill: string) {
    if (start.run(reference, bill).changes === 1) dispatches.push(reference)
  }

  request('first', 'bill-a')
  // The response is lost. A second click cannot open a new payment.
  request('second', 'bill-a')
  assert.deepEqual(dispatches, ['first'])
  assert.equal(finish.run('paid', 'first').changes, 1, 'status inquiry confirms payment')
  assert.equal(finish.run('paid', 'first').changes, 0, 'late confirmation changes nothing')
  request('third', 'bill-a')
  assert.deepEqual(dispatches, ['first'])

  request('other', 'bill-b')
  assert.equal(finish.run('declined', 'other').changes, 1)
  request('fresh', 'bill-b')
  assert.deepEqual(dispatches, ['first', 'other', 'fresh'])
})

test('citizen history preserves ownership and stable pagination across tied timestamps', (t) => {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  db.exec(`
    CREATE TABLE applications (
      id INTEGER PRIMARY KEY, submitted INTEGER NOT NULL,
      citizen TEXT NOT NULL, reviewer TEXT NOT NULL,
      status TEXT NOT NULL, note TEXT NOT NULL
    ) STRICT;
    CREATE INDEX by_citizen ON applications(citizen, submitted DESC, id DESC);
    INSERT INTO applications VALUES
      (1,9,'a','x','received','internal'),
      (2,10,'a','x','review','internal'),
      (3,10,'b','y','received','internal'),
      (4,10,'a','x','received','internal'),
      (5,11,'a','y','review','internal');
  `)
  // Identity comes from the test session, independently of the page cursor.
  const history = db.prepare(`
    SELECT id, submitted, status FROM applications
    WHERE citizen = ? AND (submitted,id) < (?,?)
    ORDER BY submitted DESC, id DESC LIMIT 2
  `)
  const first = history.all('a', 12, 0)
  const last = first.at(-1)
  assert.ok(last)
  const second = history.all('a', last['submitted']!, last['id']!)
  const records = [...first, ...second]
  assert.deepEqual(
    records.map((row) => row['id']),
    [5, 4, 2, 1],
  )
  for (const row of records) assert.deepEqual(Object.keys(row), ['id', 'submitted', 'status'])

  const status = db.prepare('SELECT status FROM applications WHERE citizen=? AND id=?')
  assert.equal(status.get('a', 4)?.['status'], 'received')
  assert.equal(status.get('a', 3), undefined)
  const review = db.prepare('SELECT id, status, note FROM applications WHERE reviewer=? AND id=?')
  assert.equal(review.get('x', 3), undefined)
  assert.equal(review.get('y', 3)?.['note'], 'internal')
})
