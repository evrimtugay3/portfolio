import { getCollection } from 'astro:content'
import { buildContentIndex } from './content'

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
