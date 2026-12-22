import assert from 'node:assert/strict'
import { URL } from 'node:url'

// Inspect only the tags emitted by Metadata.astro. Body links cannot stand in
// for missing metadata, and checking arrays also catches duplicate declarations.
function metadata(html, file) {
  const end = html.indexOf('</head>')
  assert.ok(end >= 0, `${file}: missing document head`)
  const head = html.slice(0, end)
  const tags = [...head.matchAll(/<(meta|link)\b[^>]*>/g)].map(([tag, type]) => ({
    ...Object.fromEntries([...tag.matchAll(/\s([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v])),
    type,
  }))
  return {
    lang: head.match(/<html\b[^>]*\slang="([^"]+)"/)?.[1],
    robots: tags.filter((t) => t.type === 'meta' && t.name === 'robots').map((t) => t.content),
    canonical: tags.filter((t) => t.type === 'link' && t.rel === 'canonical').map((t) => t.href),
    alternates: tags.filter((t) => t.type === 'link' && t.rel === 'alternate'),
  }
}

export function validateReleaseSeo({ files, read, origin, indexable }) {
  const site = origin ? new URL(origin) : undefined
  if (site) {
    assert.ok(
      site.protocol === 'https:' && site.href === site.origin + '/',
      'SITE_ORIGIN must be a bare HTTPS origin',
    )
  }
  if (indexable) assert.ok(site, 'SITE_INDEXABLE requires SITE_ORIGIN')
  const policy = indexable ? `Allow: /\nSitemap: ${site.origin}/sitemap.xml` : 'Disallow: /'
  assert.equal(
    read('robots.txt').trim().replaceAll('\r\n', '\n'),
    `User-agent: *\n${policy}`,
    'robots.txt policy',
  )

  const pages = new Map()
  for (const input of files) {
    const file = input.replaceAll('\\', '/')
    if (!/^(en|tr)\/.*index\.html$/.test(file) && file !== '404.html') continue
    const page = metadata(read(file), file)
    const localized = file !== '404.html'
    const directive = localized && indexable ? 'index,follow' : 'noindex,nofollow'
    assert.deepEqual(page.robots, [directive], `${file}: robots`)
    const lang = file.split('/')[0]
    if (localized) assert.equal(page.lang, lang, `${file}: language`)
    if (!localized || !site) {
      assert.deepEqual(page.canonical, [], `${file}: unexpected canonical`)
      assert.deepEqual(page.alternates, [], `${file}: unexpected hreflang`)
      continue
    }

    const url = `${site.origin}/${file.slice(0, -'index.html'.length)}`
    assert.deepEqual(page.canonical, [url], `${file}: canonical`)
    assert.deepEqual(
      page.alternates.map((a) => a.hreflang).sort(),
      ['en', 'tr', 'x-default'],
      `${file}: hreflang set`,
    )
    const links = Object.fromEntries(page.alternates.map((a) => [a.hreflang, a.href]))
    assert.equal(links[lang], url, `${file}: self hreflang`)
    assert.equal(links['x-default'], links.en, `${file}: default hreflang`)
    pages.set(url, links)
  }
  for (const [url, links] of pages) {
    for (const lang of ['en', 'tr']) {
      assert.ok(
        links[lang]?.startsWith(`${site.origin}/${lang}/`),
        `${url}: ${lang} hreflang target`,
      )
      assert.deepEqual(pages.get(links[lang]), links, `${url}: non-reciprocal ${lang} hreflang`)
    }
  }

  // Without an origin the preview intentionally has an empty sitemap.
  const sitemap = read('sitemap.xml')
  assert.match(sitemap, /<urlset\b[^>]*>[\s\S]*<\/urlset>\s*$/, 'sitemap.xml missing urlset')
  const locations = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, url]) => url)
  assert.deepEqual(
    locations.sort(),
    [...pages.keys()].sort(),
    'sitemap.xml must match all localized routes',
  )
}
