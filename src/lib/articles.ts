import { getCollection } from 'astro:content'
import { buildContentIndex, type Locale } from './content'

/** Validate both languages together before selecting a locale for any one page. */
export async function getArticles() {
  const [projects, cases] = await Promise.all([
    getCollection('projects'),
    getCollection('case-studies'),
  ])
  return buildContentIndex([...projects, ...cases]).sort((a, b) => {
    const left = a.entry.data.order ?? Number.MAX_SAFE_INTEGER
    const right = b.entry.data.order ?? Number.MAX_SAFE_INTEGER
    return left - right || a.path.localeCompare(b.path, 'en')
  })
}

export type Article = Awaited<ReturnType<typeof getArticles>>[number]

export function caseLinksFor(articles: Article[], locale: Locale) {
  const cases = new Map<string, { path: string; title: string }>()
  for (const { entry, path } of articles) {
    if (entry.collection === 'case-studies' && entry.data.locale === locale)
      cases.set(entry.data.caseId, { path, title: entry.data.title })
  }
  return cases
}
