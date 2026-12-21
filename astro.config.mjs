// @ts-check
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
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
