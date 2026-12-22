import assert from 'node:assert/strict'
import test from 'node:test'
import { validateReleaseSeo } from '../../scripts/validate-release-seo.mjs'

const site = 'https://portfolio.example'
const pairs = [
  { en: '/en/', tr: '/tr/' },
  { en: '/en/projects/orders/', tr: '/tr/projects/siparisler/' },
]

function fixture(origin = site, indexable = true) {
  const data: Record<string, string> = {}
  const urls: string[] = []
  for (const pair of pairs) {
    for (const lang of ['en', 'tr'] as const) {
      const path = pair[lang]
      const url = origin + path
      const tags = [
        `<meta name="robots" content="${indexable ? 'index,follow' : 'noindex,nofollow'}">`,
      ]
      if (origin) {
        urls.push(`<url><loc>${url}</loc></url>`)
        tags.push(
          `<link rel="canonical" href="${url}">`,
          `<link rel="alternate" hreflang="en" href="${origin}${pair.en}">`,
          `<link rel="alternate" hreflang="tr" href="${origin}${pair.tr}">`,
          `<link rel="alternate" hreflang="x-default" href="${origin}${pair.en}">`,
        )
      }
      data[path.slice(1) + 'index.html'] =
        `<html lang="${lang}"><head>${tags.join('')}</head></html>`
    }
  }
  data['404.html'] = '<head><meta name="robots" content="noindex,nofollow"></head>'
  data['robots.txt'] = indexable
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n'
  data['sitemap.xml'] = `<urlset>${urls.reverse().join('')}</urlset>`
  return {
    check: () =>
      validateReleaseSeo({
        origin,
        indexable,
        files: Object.keys(data),
        read: (file: string) => data[file]!,
      }),
    change(file: string, from: string, to: string) {
      data[file] = data[file]!.replace(from, to)
    },
  }
}

test('release accepts localized slugs in production and both preview modes', () => {
  fixture().check()
  fixture(site, false).check()
  fixture('', false).check()
})

test('release rejects conflicting publication settings and indexable error pages', () => {
  assert.throws(fixture('').check, /requires SITE_ORIGIN/)
  assert.throws(fixture(site + '/path').check, /bare HTTPS origin/)
  const robots = fixture()
  robots.change('robots.txt', 'Allow: /', 'Disallow: /')
  assert.throws(robots.check, /robots\.txt/)
  const preview = fixture(site, false)
  preview.change('tr/projects/siparisler/index.html', 'noindex,nofollow', 'index,follow')
  assert.throws(preview.check, /siparisler\/index\.html: robots/)
  const error = fixture()
  error.change('404.html', 'noindex,nofollow', 'index,follow')
  assert.throws(error.check, /404\.html: robots/)
  const empty = fixture('', false)
  empty.change('sitemap.xml', '<urlset></urlset>', '')
  assert.throws(empty.check, /sitemap\.xml/)
})

test('release rejects stale origins, broken return links and duplicate sitemap entries', () => {
  const canonical = fixture()
  canonical.change('en/projects/orders/index.html', site, 'https://old.example')
  assert.throws(canonical.check, /canonical/)
  const translation = fixture()
  translation.change('tr/projects/siparisler/index.html', 'hreflang="en"', 'hreflang="tr"')
  assert.throws(translation.check, /hreflang set/)
  const mismatch = fixture()
  mismatch.change('en/projects/orders/index.html', '/tr/projects/siparisler/', '/tr/')
  assert.throws(mismatch.check, /non-reciprocal/)
  const sitemap = fixture()
  sitemap.change('sitemap.xml', '/tr/projects/siparisler/', '/tr/')
  assert.throws(sitemap.check, /sitemap\.xml/)
})
