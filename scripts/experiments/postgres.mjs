import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { performance } from 'node:perf_hooks'
import process from 'node:process'
import { setTimeout as pause } from 'node:timers/promises'
import { URL } from 'node:url'
import { withWorkers } from './temporary-postgres.mjs'

const snapshot = new URL('../../src/data/lease-benchmark.json', import.meta.url)
const source = new URL('../../src/examples/save-availability.sql', import.meta.url)
// Share the article's predicate with the SQLite test. PostgreSQL uses numbered parameters.
const guardedSave = (await readFile(source, 'utf8'))
  .replace(':is_open', '$1')
  .replace(':slot', '$2')
  .replace(':lease', '$3')
  .replace(':tick', '$4')

const renew = `UPDATE calendar SET expires_at = $3
  WHERE slot = 1 AND lease_id = $1 AND expires_at > $2 AND expires_at < $3`
const acquire = `UPDATE calendar SET lease_id = $1, expires_at = $2 + 10
  WHERE slot = 1 AND expires_at <= $2`
const save = (worker, lease, tick, value) => worker.query(guardedSave, [value, 1, lease, tick])
async function readSlot(worker) {
  const { rows } = await worker.query('SELECT morning_open FROM calendar WHERE slot = 1')
  return rows[0].morning_open
}

// A delay alone cannot tell us whether both sessions actually contended for the row.
async function waitForBlock(a, b) {
  const deadline = performance.now() + 5000
  while (performance.now() < deadline) {
    const { rows } = await b.query(
      'SELECT pg_backend_pid() = ANY(pg_blocking_pids($1)) AS blocked',
      [a.processID],
    )
    if (rows[0].blocked) return
    await pause(10)
  }
  assert.fail('Worker A never waited for B’s lock')
}

async function handover(a, b) {
  assert.notEqual(a.processID, b.processID)
  await a.query(`
    CREATE TABLE calendar (
      slot integer PRIMARY KEY,
      lease_id text NOT NULL,
      expires_at integer NOT NULL,
      morning_open boolean NOT NULL
    );
    INSERT INTO calendar VALUES (1, 'A1', 10, true);
  `)
  const staleCopy = await readSlot(a)
  assert.equal(staleCopy, true)
  assert.equal((await b.query(renew, ['B1', 8, 12])).rowCount, 0, 'wrong owner')
  assert.equal((await a.query(renew, ['A1', 9, 12])).rowCount, 1, 'renew before expiry')
  assert.equal((await b.query(acquire, ['B1', 10])).rowCount, 0, 'extension holds')
  const expiredRows = (await save(a, 'A1', 12, false)).rowCount
  assert.equal(expiredRows, 0, 'expiry is exclusive')
  assert.equal((await a.query(renew, ['A1', 12, 20])).rowCount, 0, 'expired renewal')

  await b.query('BEGIN ISOLATION LEVEL READ COMMITTED')
  assert.equal((await b.query(acquire, ['B1', 12])).rowCount, 1)
  async function commitBooking() {
    await waitForBlock(a, b)
    const saved = await save(b, 'B1', 13, false)
    await b.query('COMMIT')
    return saved.rowCount
  }
  const [contender, ownerRows] = await Promise.all([a.query(acquire, ['A2', 12]), commitBooking()])
  assert.equal(ownerRows, 1)
  assert.equal(contender.rowCount, 0, 'second claimant lost the race')
  const staleRows = (await save(a, 'A1', 14, staleCopy)).rowCount
  assert.equal(staleRows, 0, 'the new expiry is in the future but the lease ID changed')
  assert.equal(await readSlot(b), false)

  await a.query('BEGIN')
  const controlRows = (
    await a.query('UPDATE calendar SET morning_open = $1 WHERE slot = 1', [staleCopy])
  ).rowCount
  assert.equal(controlRows, 1)
  assert.equal(await readSlot(a), true, 'without a guard the slot reopens')
  await a.query('ROLLBACK')
  assert.equal(await readSlot(b), false)
  return { ownerRows, staleRows, controlRows, expiredRows }
}

const rowsPerBatch = 5000
const warmupPairs = 4
const measuredPairs = 20

async function batch(client, guarded) {
  await client.query(`
    TRUNCATE calendar;
    INSERT INTO calendar SELECT i, 'B1', 22, true FROM generate_series(1, ${rowsPerBatch}) AS i;
    ANALYZE calendar;
  `)
  const query = 'UPDATE calendar SET morning_open = false WHERE slot BETWEEN 1 AND $1'
  const condition = " AND lease_id = 'B1' AND expires_at > 14"
  const sql = guarded ? query + condition : query
  const start = performance.now()
  const { rowCount } = await client.query(sql, [rowsPerBatch])
  const elapsed = performance.now() - start
  assert.equal(rowCount, rowsPerBatch)
  return Number(elapsed.toFixed(3))
}

function summarize(samplesMs) {
  const sorted = samplesMs.toSorted((a, b) => a - b)
  const middle = sorted.length / 2
  const medianMs = (sorted[middle - 1] + sorted[middle]) / 2
  return {
    medianMs: Number(medianMs.toFixed(4)),
    minMs: sorted[0],
    maxMs: sorted.at(-1),
    samplesMs,
  }
}

async function measure(client) {
  const guarded = []
  const unguarded = []
  for (let pair = -warmupPairs; pair < measuredPairs; pair++) {
    for (const enabled of pair % 2 === 0 ? [true, false] : [false, true]) {
      const ms = await batch(client, enabled)
      if (pair >= 0) (enabled ? guarded : unguarded).push(ms)
    }
  }
  return {
    rowsPerBatch,
    warmupPairs,
    measuredPairs,
    guarded: summarize(guarded),
    unguarded: summarize(unguarded),
  }
}

const result = await withWorkers(async (a, b) => ({
  postgres: (await a.query('SHOW server_version')).rows[0].server_version.split(' ')[0],
  node: process.versions.node,
  platform: `${process.platform}-${process.arch}`,
  workers: 2,
  handover: await handover(a, b),
  ...(await measure(a)),
}))

const output = JSON.stringify(result, null, 2) + '\n'
if (process.argv.includes('--record')) await writeFile(snapshot, output)
process.stdout.write(output)
