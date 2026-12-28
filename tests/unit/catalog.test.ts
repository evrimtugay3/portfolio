import assert from 'node:assert/strict'
import test from 'node:test'

// One fictional book and two response shapes, with no HTTP service involved.
const catalog = [{ title: 'The Glass Compass', year: 1984 }]
function search(year: string) {
  if (!/^\d{4}$/.test(year)) return { status: 400, body: { error: 'invalid-year' } } as const
  const items = catalog.filter((book) => book.year === Number(year))
  return { status: 200, body: { items } } as const
}

function adapt(response: ReturnType<typeof search>) {
  return response.status === 200 ? { status: 200, body: response.body.items } : response
}

function oldClient({ status, body }: { status: number; body: unknown }) {
  if (status === 400) return 'correct-year'
  if (status !== 200 || !Array.isArray(body)) return 'incompatible'
  return body.length ? body.map((book: { title: string }) => book.title) : 'no-books'
}

test('an unchanged HTTP status can hide an incompatible catalog response', () => {
  const response = search('1984')
  assert.equal(response.status, 200)
  assert.equal(oldClient(response), 'incompatible')
  assert.deepEqual(oldClient(adapt(response)), ['The Glass Compass'])
})

test('an empty catalog and a mistyped year require different actions', () => {
  const empty = adapt(search('1985'))
  const invalid = adapt(search('19x4'))
  assert.deepEqual(empty, { status: 200, body: [] })
  assert.deepEqual(invalid, { status: 400, body: { error: 'invalid-year' } })
  assert.equal(oldClient(empty), 'no-books')
  assert.equal(oldClient(invalid), 'correct-year')
})
