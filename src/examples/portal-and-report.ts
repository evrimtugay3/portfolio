// Self-contained fixtures for the two expandable comparisons. Nothing is fetched.
const applications = [
  { id: 5, status: 'review', submitted: 11 },
  { id: 2, status: 'review', submitted: 10 },
  { id: 4, status: 'received', submitted: 10 },
  { id: 1, status: 'received', submitted: 9 },
] as const

export function applicationPage(filter: 'all' | 'review', page: 1 | 2) {
  const size = 2
  const start = (page - 1) * size
  return applications
    .filter((row) => filter === 'all' || row.status === filter)
    .sort((a, b) => b.submitted - a.submitted || b.id - a.id)
    .slice(start, start + size)
    .map(({ id }) => id)
}

type Session = { id: string; count: number }

export const register: readonly Session[] = [
  { id: 'A', count: 8 },
  { id: 'B', count: 12 },
  { id: 'C', count: 8 },
]

export const printed: readonly Session[] = [
  { id: 'A', count: 8 },
  { id: 'B', count: 12 },
  { id: 'A', count: 8 },
]

// Rows may be reordered. Consume each match once so repetitions cannot disappear.
export function compareRows(expected: readonly Session[], actual: readonly Session[]) {
  const unmatched = [...actual]
  const missing = expected.filter(({ id, count }) => {
    const index = unmatched.findIndex((row) => row.id === id && row.count === count)
    if (index < 0) return true
    unmatched.splice(index, 1)
    return false
  })
  return { missing, extra: unmatched }
}
