import assert from 'node:assert/strict'
import test from 'node:test'
import snapshot from '../../src/data/lease-benchmark.json' with { type: 'json' }

// The database exercise runs separately. This checks the values the static site reports.
test('the PostgreSQL snapshot retains both the handover and its negative control', () => {
  assert.equal(snapshot.workers, 2)
  assert.deepEqual(snapshot.handover, {
    ownerRows: 1,
    staleRows: 0,
    controlRows: 1,
    expiredRows: 0,
  })
})

test('both batch timing summaries match the retained samples', () => {
  assert.equal(snapshot.rowsPerBatch, 5000)
  assert.equal(snapshot.warmupPairs, 4)
  assert.equal(snapshot.measuredPairs, 20)
  for (const series of [snapshot.guarded, snapshot.unguarded]) {
    const ordered = series.samplesMs.toSorted((a, b) => a - b)
    assert.equal(ordered.length, snapshot.measuredPairs)
    assert.ok(ordered.every((ms) => Number.isFinite(ms) && ms > 0))
    assert.equal(ordered[0], series.minMs)
    assert.equal(ordered.at(-1), series.maxMs)
    const middle = ordered.length / 2
    const median = (ordered[middle - 1]! + ordered[middle]!) / 2
    assert.equal(Number(median.toFixed(4)), series.medianMs)
  }
})
