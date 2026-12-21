import assert from 'node:assert/strict'
import test from 'node:test'
import { buildContentIndex, type Locale } from '../../src/lib/content.ts'

function project(locale: Locale, projectId: string, slug: string) {
  return {
    collection: 'projects',
    id: `${locale}/${projectId}`,
    data: {
      projectId,
      locale,
      slug,
      status: 'published',
      title: 'Example',
      summary: 'Test project',
    },
  } as const
}

const en = project('en', 'catalog', 'book-catalog')
const tr = project('tr', 'catalog', 'kitap-katalogu')
const draft = { ...tr, data: { ...tr.data, status: 'draft' } } as const

test('pairs translations by stable ID and links to the actual localized slugs', () => {
  const englishPath = '/en/projects/book-catalog/'
  const turkishPath = '/tr/projects/kitap-katalogu/'
  assert.deepEqual(buildContentIndex([tr, en]), [
    { entry: en, path: englishPath, alternatePath: turkishPath },
    { entry: tr, path: turkishPath, alternatePath: englishPath },
  ])
})

test('ignores drafts but rejects a published page whose translation is still a draft', () => {
  assert.deepEqual(buildContentIndex([draft]), [])
  assert.throws(
    () => buildContentIndex([en, draft]),
    /Missing published tr translation for projects\/catalog/,
  )
  assert.throws(
    () => buildContentIndex([tr]),
    /Missing published en translation for projects\/catalog/,
  )
})

test('rejects two published entries for one locale even when the slugs differ', () => {
  const duplicate = project('tr', 'catalog', 'eski-katalog')
  assert.throws(() => buildContentIndex([en, tr, duplicate]), /Duplicate published tr translation/)
})

test('rejects two distinct projects claiming the same localized path', () => {
  const conflict = project('en', 'library', 'book-catalog')
  assert.throws(
    () => buildContentIndex([en, tr, conflict]),
    /Duplicate published path \/en\/projects\/book-catalog\//,
  )
})

test('allows shared slugs across locales and scopes IDs to their collection', () => {
  const cases = [en, tr].map(({ id, data }) => ({
    collection: 'case-studies' as const,
    id,
    data: {
      caseId: data.projectId,
      locale: data.locale,
      slug: 'book-catalog',
      status: 'published' as const,
      title: 'Example',
      summary: 'Test case',
    },
  }))
  const routes = buildContentIndex([en, tr, ...cases])
  assert.deepEqual(
    routes.map(({ path }) => path),
    [
      '/en/projects/book-catalog/',
      '/tr/projects/kitap-katalogu/',
      '/en/case-studies/book-catalog/',
      '/tr/case-studies/book-catalog/',
    ],
  )
})
