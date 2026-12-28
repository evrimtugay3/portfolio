import { expect, test } from '@playwright/test'
import { careerFor } from '../../src/data/career'
import { profile, profileName } from '../../src/data/profile'

test('public career and résumé share five dated roles and never expose the application mailbox', async ({
  page,
}) => {
  for (const lang of ['en', 'tr'] as const) {
    await page.goto('/' + lang + '/')
    await expect(page.locator('.hero .role')).toHaveText(profile[lang].role)
    for (const path of ['experience', 'resume']) {
      await page.goto('/' + lang + '/' + path + '/')
      const main = page.locator('main')
      for (const job of careerFor(lang)) {
        await expect(main).toContainText(job.role)
        await expect(main).toContainText(job.period)
      }
      await expect(main).toContainText('Çankaya')
      if (path === 'resume') {
        await expect(main).toContainText('C2')
        await expect(main.locator('a[href^="mailto:"]')).toHaveCount(0)
        await expect(main.locator('article h2')).toHaveText(profileName)
        await page.emulateMedia({ media: 'print' })
        await expect(main.locator('article h2')).toHaveCSS('letter-spacing', 'normal')
        await page.emulateMedia({ media: 'screen' })
      }
    }
  }
})

test('each headline points to its own evidence and exposes the contribution before the illustration', async ({
  page,
  request,
}) => {
  for (const [slug, translated, anchor] of [
    ['portal-modernization', 'vatandas-portali', 'portal-and-report.test.ts#L10'],
    ['report-generation', 'rapor-uretimi', 'portal-and-report.test.ts#L17'],
    ['api-permissions', 'api-yetkileri', 'catalog.test.ts#L22'],
    ['payment-timeouts', 'odeme-zaman-asimi', 'decisions.test.ts#L7'],
    ['job-ownership', 'is-sahipligi', 'ownership.test.ts'],
  ] as const) {
    for (const lang of ['en', 'tr'] as const) {
      await page.goto('/' + lang + '/case-studies/' + (lang === 'en' ? slug : translated) + '/')
      const role = page.locator('[data-contribution]')
      await expect(role).toBeVisible()
      await expect(page.locator('main a[href$="' + anchor + '"]')).toBeVisible()
      await expect(role).toBeInViewport()
      const card = page.locator('#decision')
      if (slug === 'report-generation' || slug === 'api-permissions') {
        await card.locator('summary').press('Enter')
        await expect(card.locator('dt')).toHaveCount(3)
        await expect(card.locator('dl')).toBeVisible()
      }
      if (slug === 'report-generation') {
        await page.locator('main a[href="#decision"]').click()
        await expect(card).toBeInViewport()
        const outcomes = card.locator('.outcome:visible')
        const states = card.getByRole('radio')
        await expect(states).toHaveCount(3)
        await expect(outcomes).toHaveCount(1)
        await expect(outcomes).toContainText('F1')
        await states.first().press('ArrowRight')
        await expect(outcomes).toContainText(lang === 'en' ? 'No upload' : 'Yükleme başlamadı')
        await states.nth(1).press('ArrowRight')
        await expect(outcomes).toContainText(lang === 'en' ? 'Save unconfirmed' : 'Kayıt belirsiz')
        const file = '/examples/workshop-' + lang + '.pdf'
        await expect(page.locator('main a[href="' + file + '"]')).toBeVisible()
        const pdf = await request.get(file)
        expect(pdf.status()).toBe(200)
        expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-')
      }
      if (slug === 'job-ownership') {
        const pg = page.locator('#postgres')
        await expect(pg.locator('dd strong')).toHaveText(['1', '0', '0', '1'])
        await pg.locator('summary').press('Enter')
        await expect(pg.getByText('npm run test:postgres')).toBeVisible()
      }
    }
  }
})
