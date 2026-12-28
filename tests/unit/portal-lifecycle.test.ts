import assert from 'node:assert/strict'
import test from 'node:test'
import { runPortalRace } from '../../src/examples/portal-lifecycle.ts'

test('the second request supplies the list, and the older reply arrives last', (context) => {
  context.mock.timers.enable({ apis: ['setTimeout'] })
  const trace: { ids: number[]; current: boolean }[] = []
  runPortalRace(({ ids }, current) => trace.push({ ids, current }))
  context.mock.timers.tick(500)
  assert.deepEqual(trace, [{ ids: [5, 2], current: true }])
  context.mock.timers.tick(1100)
  assert.deepEqual(trace, [
    { ids: [5, 2], current: true },
    { ids: [2, 1], current: false },
  ])
})

test('reset cancels the outstanding response before replay', (context) => {
  context.mock.timers.enable({ apis: ['setTimeout'] })
  const events: boolean[] = []
  const reset = runPortalRace((_, current) => events.push(current))
  context.mock.timers.tick(500)
  reset()
  runPortalRace((_, current) => events.push(current))
  context.mock.timers.runAll()
  assert.deepEqual(events, [true, true, false])
})
