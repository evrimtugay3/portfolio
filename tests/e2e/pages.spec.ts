import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'

const pages = readdirSync('dist', { recursive: true, encoding: 'utf8' })
  .map((name) => name.replaceAll('\\', '/'))
  .filter((name) => /^(en|tr)\/.*index\.html$/.test(name))
  .map((name) => '/' + name.slice(0, -'index.html'.length))

test('built pages have one title, valid internal destinations and localized metadata', async ({
  page,
}) => {
  const ids = new Map<string, string[]>()
  const targets = new Set<string>()
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url())
  })
  expect(pages).toEqual(expect.arrayContaining(['/en/', '/tr/']))
  for (const path of pages) {
    const response = await page.goto(path)
    expect(response?.status(), path).toBe(200)
    const result = await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map((image) => image.decode()))
      const ld = document.querySelector('script[type="application/ld+json"]')?.textContent
      return {
        lang: document.documentElement.lang,
        headings: document.querySelectorAll('h1').length,
        title: document.title,
        description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content,
        schema: ld && JSON.parse(ld)['@type'],
        overflow: document.documentElement.scrollWidth > innerWidth,
        ids: [...document.querySelectorAll('[id]')].map((node) => node.id),
        links: [...document.links]
          .filter((link) => link.origin === location.origin)
          .map((link) => link.pathname + link.hash),
      }
    })
    expect(result.lang, path).toBe(path.split('/')[1])
    expect(result.title, path).toContain('Evrim Tugay Mutlu')
    expect(result.description, path).toBeTruthy()
    expect(result.headings, path).toBe(1)
    expect(result.schema, path).toBe(
      /\/(case-studies|projects)\/.+\//.test(path) ? 'Article' : 'Person',
    )
    expect(result.overflow, path).toBe(false)
    expect(new Set(result.ids).size, path).toBe(result.ids.length)
    ids.set(path, result.ids)
    for (const target of result.links) targets.add(target)
  }
  for (const target of targets) {
    const { pathname, hash } = new URL(target, page.url())
    expect(ids.has(pathname) || existsSync(join('dist', pathname)), target).toBe(true)
    if (hash) expect(ids.get(pathname), target).toContain(decodeURIComponent(hash.slice(1)))
  }
  expect(errors).toEqual([])
})
