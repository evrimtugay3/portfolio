import { mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { build, preview } from 'astro'

// Render the same reviewed HTML and fonts as the site. Keep generated assets
// in public/ so ordinary builds and local development need no browser.
await build({ logLevel: 'error' })
const server = await preview({ server: { host: '127.0.0.1', port: 4338 }, logLevel: 'error' })
try {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({
      baseURL: `http://127.0.0.1:${server.port}`,
      viewport: { width: 1200, height: 630 },
      colorScheme: 'light',
      reducedMotion: 'reduce',
    })
    await mkdir('public/resume', { recursive: true })
    for (const locale of ['en', 'tr']) {
      await page.emulateMedia({ media: 'print' })
      await page.goto(`/${locale}/resume/`)
      await page.locator('article address').waitFor()
      await page.locator('body').evaluate((body) => body.ownerDocument.fonts.ready)
      await page.pdf({
        path: `public/resume/evrim-tugay-mutlu-${locale}.pdf`,
        preferCSSPageSize: true,
        format: 'A4',
        printBackground: true,
        tagged: true,
      })

      await page.emulateMedia({ media: 'screen' })
      await page.goto(`/${locale}/`)
      await page.addStyleTag({
        content: `
        .site-head, .hero .actions, main > :not(.hero), footer { display:none !important; }
        #top main .hero { padding: 0; height:630px; }
        #top main .hero h1 { font-size:94px; }
        #top main .hero .role { font-size:36px; }
      `,
      })
      await page.locator('.hero img').evaluate((img) => img.decode())
      await page.locator('body').evaluate((body) => body.ownerDocument.fonts.ready)
      await page.screenshot({ path: `public/social-${locale}.png` })
    }
  } finally {
    await browser.close()
  }
} finally {
  await server.stop()
}
