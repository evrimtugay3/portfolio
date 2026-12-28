import { renderWorkshop } from './render-workshop.mjs'
import { argv, stdin } from 'node:process'
import { text } from 'node:stream/consumers'
import { mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { build, preview } from 'astro'

// Read a private application address only after the static build, never via Astro.
const privateCopy = argv.includes('--private-resume')
const output = privateCopy ? '.local/applications' : 'public/resume'

// Render the same reviewed HTML and fonts as the site. Keep generated assets
// in public/ so ordinary builds and local development need no browser.
await build({ logLevel: 'error' })
const address = privateCopy ? (await text(stdin)).trim() : ''
if (privateCopy && !/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address))
  throw new Error('Provide one application email on standard input.')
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
    await mkdir(output, { recursive: true })
    for (const locale of ['en', 'tr']) {
      await page.emulateMedia({ media: 'print' })
      await page.goto(`/${locale}/resume/`)
      await page.locator('article address').waitFor()
      await page.locator('body').evaluate((body) => body.ownerDocument.fonts.ready)
      if (privateCopy) {
        await page.locator('article address').evaluate((contact, email) => {
          const link = contact.ownerDocument.createElement('a')
          link.textContent = email
          link.href = 'mailto:' + email
          contact.prepend(link)
        }, address)
      }
      await page.pdf({
        path: `${output}/evrim-tugay-mutlu-${locale}.pdf`,
        preferCSSPageSize: true,
        format: 'A4',
        printBackground: true,
        tagged: true,
      })

      if (privateCopy) continue
      await renderWorkshop(browser, locale)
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
