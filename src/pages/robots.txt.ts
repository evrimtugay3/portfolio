import type { APIRoute } from 'astro'

// An origin for testing canonical links does not grant publication approval.
export const GET: APIRoute = () =>
  new Response('User-agent: *\nDisallow: /\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
