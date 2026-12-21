import assert from 'node:assert/strict'
import test from 'node:test'
import { pageUrls, sitemapXml } from '../../src/lib/seo.ts'

const site = new URL('https://portfolio.example/')
const en = '/en/case-studies/portfolio-release/'
const tr = '/tr/case-studies/portfoy-yayini/'

test('local builds never guess a canonical origin or list preview URLs', () => {
  assert.equal(pageUrls(undefined, 'en', en, tr), undefined)
  assert.match(sitemapXml(undefined, [en, tr]), /<urlset [^>]+>\s*<\/urlset>/)
})

test('translated slugs share reciprocal alternates and the English default', () => {
  const english = new URL(en, site).href
  const turkish = new URL(tr, site).href
  const alternates = { en: english, tr: turkish, 'x-default': english }
  assert.deepEqual(pageUrls(site, 'en', en, tr), { canonical: english, alternates })
  assert.deepEqual(pageUrls(site, 'tr', tr, en), { canonical: turkish, alternates })
})

test('the sitemap lists the supplied absolute routes and escapes XML text', () => {
  const xml = sitemapXml(site, [en, tr, '/en/a&b/'])
  assert.ok(xml.includes(`<loc>${site.origin}${en}</loc>`))
  assert.ok(xml.includes(`<loc>${site.origin}${tr}</loc>`))
  assert.ok(xml.includes(`<loc>${site.origin}/en/a&amp;b/</loc>`))
})
