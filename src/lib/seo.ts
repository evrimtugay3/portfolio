import type { Locale } from './content'

/** Only a configured site can define the public origin of a localized page. */
export function pageUrls(
  site: URL | undefined,
  locale: Locale,
  path: string,
  alternatePath: string,
) {
  if (!site) return undefined

  const canonical = new URL(path, site).href
  const translated = new URL(alternatePath, site).href
  const en = locale === 'en' ? canonical : translated
  const tr = locale === 'tr' ? canonical : translated
  return { canonical, alternates: { en, tr, 'x-default': en } }
}

function xmlText(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export function sitemapXml(site: URL | undefined, paths: readonly string[]) {
  const entries = site
    ? paths.map((path) => `  <url><loc>${xmlText(new URL(path, site).href)}</loc></url>`)
    : []
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
}
