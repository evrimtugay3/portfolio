import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { locales } from './lib/content'

const segment = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
const text = z.string().trim().min(1)
const article = z.object({
  locale: z.enum(locales),
  slug: segment,
  status: z.enum(['draft', 'published']),
  title: text,
  summary: text,
  category: text.optional(),
  tech: z.array(text).optional(),
  order: z.number().int().nonnegative().optional(),
})

function markdown(base: string) {
  return glob({
    base,
    pattern: '**/*.md',
    // Preserve the source path so duplicate public slugs reach the index check.
    generateId: ({ entry, data }) => {
      if (entry.split('/')[0] !== data['locale']) {
        throw new Error(`Locale must match the directory in ${base}/${entry}`)
      }
      return entry.replace(/\.md$/, '')
    },
  })
}

export const collections = {
  projects: defineCollection({
    loader: markdown('./src/content/projects'),
    schema: article.extend({
      projectId: segment,
      resumeSummary: text.optional(),
    }),
  }),
  'case-studies': defineCollection({
    loader: markdown('./src/content/case-studies'),
    schema: article.extend({ caseId: segment }),
  }),
}
