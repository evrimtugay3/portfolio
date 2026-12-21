import { expect, test } from '@playwright/test'

const cases = [
  ['payments', 'payment-timeouts', 'odeme-zaman-asimi'],
  ['modernization', 'api-permissions', 'api-yetkileri'],
  ['scheduling', 'job-ownership', 'is-sahipligi'],
  ['documents', 'file-intake', 'dosya-kabulu'],
] as const

test.describe('engineering stories without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('each experience opens the localized case, diagram and illustrative checks', async ({
    page,
  }) => {
    for (const [experience, english, turkish] of cases) {
      await page.goto('/tr/experience/')
      await page.locator('#' + experience + ' a').click()
      await expect(page).toHaveURL('/tr/case-studies/' + turkish + '/')
      await expect(page.locator('main figure figcaption')).toContainText('Temsili akış')
      await page.getByRole('link', { name: 'Örneğe geç' }).click()
      await expect(page.locator('#example')).toBeInViewport()
      await expect(page.locator('#example-scope')).toContainText('kurgusal')
      if (experience === 'scheduling') {
        await page.locator('main details summary').click()
        await expect(page.locator('main details code')).toContainText('lease_id = :lease')
        await expect(page.locator('main details code')).toContainText('expires_at > :tick')
      }
      await expect(page.getByRole('table').getByRole('row')).toHaveCount(4)
      await page.getByRole('link', { name: 'EN', exact: true }).click()
      await expect(page).toHaveURL('/en/case-studies/' + english + '/')
      await expect(page.locator('#example-scope')).toContainText('fictional')
      await expect(page.locator('#example tbody tr')).toHaveCount(3)
      await expect(page.locator('astro-island')).toHaveCount(0)
    }
  })
  test('the home and project lists lead to different kinds of evidence', async ({ page }) => {
    await page.goto('/en/')
    await page.locator('main a.study').click()
    await expect(page).toHaveURL('/en/case-studies/payment-timeouts/')
    await page.goto('/en/projects/')
    await page.locator('.project a[href="/en/projects/campaign-archive/"]').click()
    await expect(page.locator('main')).toContainText('SQLite')
    await page.locator('.language a[lang="tr"]').click()
    await expect(page).toHaveURL('/tr/projects/oyun-arsivi/')
    await page.locator('main a[href="/tr/case-studies/is-sahipligi/"]').click()
    await expect(page).toHaveURL('/tr/case-studies/is-sahipligi/')
  })
})
