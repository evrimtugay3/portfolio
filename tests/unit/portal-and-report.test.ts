import assert from 'node:assert/strict'
import test from 'node:test'
import {
  applicationPage,
  compareRows,
  printed,
  register,
} from '../../src/examples/portal-and-report.ts'

test('a changed filter can strand the reader beyond the last result', () => {
  assert.deepEqual(applicationPage('all', 1), [5, 4])
  assert.deepEqual(applicationPage('all', 2), [2, 1])
  assert.deepEqual(applicationPage('review', 2), [])
  assert.deepEqual(applicationPage('review', 1), [5, 2])
})

test('equal totals and equal row counts can hide a duplicate and an omission', () => {
  const total = (rows: typeof register) => rows.reduce((sum, row) => sum + row.count, 0)
  assert.equal(total(printed), total(register))
  assert.equal(printed.length, register.length)
  assert.deepEqual(compareRows(register, printed), {
    missing: [{ id: 'C', count: 8 }],
    extra: [{ id: 'A', count: 8 }],
  })
})

test('the check allows reordering and notices a changed count or an extra copy', () => {
  assert.deepEqual(compareRows(register, [...register].reverse()), { missing: [], extra: [] })
  const changed = { id: 'A', count: 7 }
  const original = { id: 'A', count: 8 }
  assert.deepEqual(compareRows([original], [changed]), { missing: [original], extra: [changed] })
  assert.deepEqual(compareRows(register, [...register, original]), {
    missing: [],
    extra: [original],
  })
})
