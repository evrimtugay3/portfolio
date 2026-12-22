import type { APIRoute } from 'astro'

import { isIndexable } from '../lib/publication'

export const GET: APIRoute = ({ site }) => {
  const policy = isIndexable(site)
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n'
  return new Response(policy, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
