import type { CollectionEntry } from 'astro:content'

export const locales = ['en', 'tr'] as const
export type Locale = (typeof locales)[number]

type Entry = CollectionEntry<'projects'> | CollectionEntry<'case-studies'>
type Page = { entry: Entry; path: string }
type TranslationPair = Partial<Record<Locale, Page>>

/** Only complete, unambiguous published translations may generate routes. */
export function buildContentIndex(entries: readonly Entry[]) {
  const pairs = new Map<string, TranslationPair>()
  const paths = new Set<string>()

  for (const entry of entries) {
    const { locale, slug, status } = entry.data
    if (status !== 'published') continue

    const id = entry.collection === 'projects' ? entry.data.projectId : entry.data.caseId
    const key = `${entry.collection}/${id}`
    const pair: TranslationPair = pairs.get(key) ?? {}
    if (pair[locale]) {
      throw new Error(`Duplicate published ${locale} translation for ${key}`)
    }

    const path = `/${locale}/${entry.collection}/${slug}/`
    if (paths.has(path)) throw new Error(`Duplicate published path ${path}`)

    paths.add(path)
    pair[locale] = { entry, path }
    pairs.set(key, pair)
  }

  const routes: (Page & { alternatePath: string })[] = []
  for (const [key, { en, tr }] of pairs) {
    if (!en || !tr) {
      throw new Error(`Missing published ${en ? 'tr' : 'en'} translation for ${key}`)
    }
    routes.push({ ...en, alternatePath: tr.path }, { ...tr, alternatePath: en.path })
  }
  return routes
}
