import { getCollection, type CollectionEntry } from 'astro:content'
import { isProfessionalProject } from '../data/studies'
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

export function projectsFor(articles: Article[], locale: Locale) {
  const projects = articles.filter(
    (article): article is Article & { entry: CollectionEntry<'projects'> } =>
      article.entry.collection === 'projects' && article.entry.data.locale === locale,
  )
  const professional = projects.filter(({ entry }) => isProfessionalProject(entry.data.projectId))
  const personal = projects.filter(({ entry }) => !isProfessionalProject(entry.data.projectId))
  const selected = projects.filter(({ entry }) => entry.data.resumeSummary)
  return { professional, personal, selected }
}

export function caseLinksFor(articles: Article[], locale: Locale) {
  const cases = new Map<string, { path: string; title: string }>()
  for (const { entry, path } of articles) {
    if (entry.collection === 'case-studies' && entry.data.locale === locale)
      cases.set(entry.data.caseId, { path, title: entry.data.title })
  }
  return cases
}
