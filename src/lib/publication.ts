import { env } from 'node:process'

// An origin alone is also useful in staging. Indexing is an explicit build choice.
export function isIndexable(site: URL | undefined) {
  if (env['SITE_INDEXABLE'] !== 'true') return false
  if (!site) throw new Error('SITE_INDEXABLE requires SITE_ORIGIN')
  return true
}
