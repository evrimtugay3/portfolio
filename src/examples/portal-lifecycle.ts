import { applicationPage } from './portal-and-report.ts'

export const initialPage = { filter: 'all', page: 2 } as const
export const reviewPage = { filter: 'review', page: 1 } as const
export type ListView = { filter: 'all'; page: 1 | 2 } | typeof reviewPage

export function readApplications(view: ListView) {
  return { ...view, ids: applicationPage(view.filter, view.page) }
}

// Fixed delays make the two fictional responses arrive in reverse order.
// A request's sequence, independent of its delay, decides whether it may update the list.
export function runPortalRace(
  onResponse: (list: ReturnType<typeof readApplications>, current: boolean) => void,
) {
  let latest = 0
  function request(view: ListView, delay: number) {
    const sequence = ++latest
    return setTimeout(() => onResponse(readApplications(view), sequence === latest), delay)
  }
  const first = request(initialPage, 1600)
  const second = request(reviewPage, 500)
  return () => {
    clearTimeout(first)
    clearTimeout(second)
  }
}
