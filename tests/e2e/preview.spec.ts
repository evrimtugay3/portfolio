import { expect, test } from '@playwright/test'

test('the default route opens the English preview and language links work both ways', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page).toHaveURL('/en/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('A missing page.')
  await page.getByRole('link', { name: 'TR', exact: true }).click()
  await expect(page).toHaveURL('/tr/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Sayfa kayıp.')
  await page.getByRole('link', { name: 'EN', exact: true }).click()
  await expect(page).toHaveURL('/en/')
})

test('the React island reports a missing page and rejects an English article at the Turkish URL', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  const requests: string[] = []
  page.on('request', (request) => {
    if (['fetch', 'xhr'].includes(request.resourceType())) requests.push(request.url())
  })
  await page.goto('/en/')
  await page.getByRole('link', { name: 'Try the simulation' }).click()
  const result = page.locator('[aria-live="polite"]')
  await expect(result).toContainText('404')
  const group = page.getByRole('group', { name: 'Release rehearsal' })
  await expect(group).toBeInViewport()
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0)
  const wrongLanguage = page.getByRole('button', { name: 'Wrong language' })
  await wrongLanguage.press('Enter')
  await expect(wrongLanguage).toHaveAttribute('aria-pressed', 'true')
  await expect(result).toContainText('serves the English article')
  await page.getByRole('button', { name: 'Both pages ready' }).click()
  await expect(result).toContainText('200 · tr')
  await expect(result).toContainText('Continue to the next check')
  expect(requests).toEqual([])
  expect(errors).toEqual([])
})

test.describe('static HTML', () => {
  test.use({ javaScriptEnabled: false })
  test('the Turkish example remains readable with JavaScript disabled', async ({ page }) => {
    await page.goto('/tr/')
    await expect(page.getByRole('heading', { name: 'Yayın provası' })).toBeVisible()
    await expect(page.getByRole('article')).toHaveCount(3)
    await expect(page.getByRole('article').getByText('404', { exact: true })).toBeVisible()
    await expect(page.getByRole('button')).toHaveCount(0)
    await page.getByRole('link', { name: 'EN', exact: true }).click()
    await expect(page).toHaveURL('/en/')
  })
})

test('both languages fit a narrow screen and follow the system palette', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  for (const url of ['/en/', '/tr/']) {
    await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    await page.emulateMedia({ colorScheme: 'dark' })
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(13, 17, 28)')
    await expect(page.locator('figure')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    await page.emulateMedia({ colorScheme: 'light' })
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(251, 252, 255)')
  }
})
