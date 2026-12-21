// @ts-check
import { env } from 'node:process'
import { URL } from 'node:url'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

const origin = env['SITE_ORIGIN']
if (origin) {
  const url = new URL(origin)
  if (url.protocol !== 'https:' || url.origin + '/' !== url.href) {
    throw new Error('SITE_ORIGIN must be an HTTPS origin without a path or credentials.')
  }
}

export default defineConfig({
  ...(origin && { site: origin }),
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  vite: {
    server: {
      fs: {
        // Vite replaces its defaults when a custom deny list is provided.
        deny: [
          '.env',
          '.env.*',
          '*.{crt,pem,key,p12,pfx,cer,der}',
          '.npmrc',
          '.yarnrc.yml',
          '**/.git/**',
          '**/.local/**',
        ],
      },
      watch: { ignored: ['**/.local/**', '**/test-results/**', '**/playwright-report/**'] },
    },
    plugins: [tailwindcss()],
  },
})
