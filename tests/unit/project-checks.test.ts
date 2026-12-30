import assert from 'node:assert/strict'
import test from 'node:test'
import {
  canPublish,
  checkReference,
  examples,
  transferAction,
} from '../../src/examples/project-checks.ts'

test('a returning worker cannot publish after the lease changes hands', () => {
  assert.deepEqual(
    examples.umurbey.map(({ worker, lease, minute }) => canPublish(worker, lease, minute)),
    [true, true, false],
  )
  assert.equal(canPublish('A', examples.umurbey[0].lease, 4), false)
})

test('a transfer can resume without overwriting unexpected or empty content', () => {
  assert.deepEqual(
    examples.files.map(({ source, target }) => transferAction(source, target)),
    ['copy', 'record', 'review'],
  )
  assert.equal(transferAction('AB', ''), 'review')
  assert.equal(transferAction('', ''), 'record')
})

test('a matching code and label can still identify the wrong document', () => {
  assert.deepEqual(
    examples.reports.map(({ source, printed, decoded }) =>
      checkReference(source, printed, decoded),
    ),
    ['match', 'mismatch', 'wrongDocument'],
  )
})
