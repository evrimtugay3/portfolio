import type { APIRoute } from 'astro'
import { getArticles } from '../lib/articles'
import { locales } from '../lib/content'
import { pagePath, sections } from '../lib/routes'
import { sitemapXml } from '../lib/seo'

export const GET: APIRoute = async ({ site }) => {
  const pages = locales.flatMap((locale) => sections.map((section) => pagePath(locale, section)))
  const articles = await getArticles()
  const paths = [...pages, ...articles.map(({ path }) => path)]
  return new Response(sitemapXml(site, paths), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
