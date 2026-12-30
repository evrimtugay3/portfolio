import { expect, test } from '@playwright/test'

const study = '/en/case-studies/portfolio-release/'
const translatedStudy = '/tr/case-studies/portfoy-yayini/'

test('the home page leads through all projects to QuestPDF in both languages', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL('/en/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Evrim Tugay Mutlu')
  await expect(page.locator('astro-island')).toHaveCount(0)
  await page.getByRole('link', { name: 'View projects' }).click()
  await expect(page.locator('#work')).toBeInViewport()
  await page.locator('#work a[href="/en/projects/"]').click()
  await expect(page).toHaveURL('/en/projects/')
  await page.getByRole('link', { name: 'QuestPDF Service' }).click()
  await expect(page).toHaveURL('/en/projects/questpdf-service/')
  await page.getByRole('link', { name: 'TR', exact: true }).click()
  await expect(page).toHaveURL('/tr/projects/questpdf-servisi/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('QuestPDF')
  await page.getByRole('link', { name: 'EN', exact: true }).click()
  await expect(page).toHaveURL('/en/projects/questpdf-service/')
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
  await page.goto(study)
  await expect(page.locator('h1')).toContainText('A missing page.')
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
    await page.locator('main a[href="/tr/case-studies/"]').click()
    await page.locator(`a.study[href="${translatedStudy}"]`).click()
    await expect(page).toHaveURL(translatedStudy)
    await expect(page.getByRole('heading', { name: 'Yayın provası' })).toBeVisible()
    await expect(page.locator('#simulation article')).toHaveCount(3)
    await expect(
      page.locator('#simulation article').getByText('404', { exact: true }),
    ).toBeVisible()
    await expect(page.locator('main').getByRole('button')).toHaveCount(0)
    await page.getByRole('link', { name: 'EN', exact: true }).click()
    await expect(page).toHaveURL(study)
  })
})

test('both languages fit a narrow screen and follow the system palette', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  for (const url of ['/en/', '/tr/']) {
    await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    await page.emulateMedia({ colorScheme: 'dark' })
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(13, 17, 28)')
    await expect(page.locator('.hero img')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    await page.emulateMedia({ colorScheme: 'light' })
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(251, 252, 255)')
  }
})

test('theme selection survives navigation and can return to system preference', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/en/')
  const menu = page.locator('.theme-choice summary')
  const choose = async (value: string) => {
    await menu.click()
    await page.locator(`[data-theme-choice="${value}"]`).click()
    await expect(menu).toBeFocused()
    await expect(menu.locator('svg:visible')).toHaveCount(1)
  }
  await choose('dark')
  await page.locator('.language [lang="tr"]').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(13, 17, 28)')
  await page.emulateMedia({ colorScheme: 'dark' })
  await choose('light')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(251, 252, 255)')
  await choose('system')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(13, 17, 28)')
})

test('the primary menu supports keyboard navigation', async ({ page, isMobile }) => {
  await page.goto('/en/')
  if (isMobile) {
    const menu = page.locator('.mobile-menu summary')
    await menu.press('Enter')
    await expect(page.locator('.mobile-menu nav')).toBeVisible()
    await expect(menu.locator('svg:visible')).toHaveCount(1)
    await menu.press('Escape')
    await expect(page.locator('.mobile-menu nav')).toBeHidden()
    await expect(menu).toBeFocused()
    await menu.press('Enter')
  }
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Experience' })
    .press('Enter')
  await expect(page).toHaveURL('/en/experience/')
  await expect(page.locator('#payments')).toBeVisible()
})

test('a missing page offers recovery in both languages', async ({ page }) => {
  const response = await page.goto('/tr/no-such-page/')
  expect(response?.status()).toBe(404)
  await expect(page.locator('h1')).toContainText('Sayfa bulunamadı')
  await page.getByRole('main').getByRole('link', { name: 'Ana sayfa' }).click()
  await expect(page).toHaveURL('/tr/')
})

test('each résumé has a matching PDF and a print layout without navigation', async ({
  page,
  request,
}) => {
  for (const locale of ['en', 'tr']) {
    await page.goto(`/${locale}/resume/`)
    const download = page.locator('a[download]')
    const path = `/resume/evrim-tugay-mutlu-${locale}.pdf`
    await expect(download).toHaveAttribute('href', path)
    await expect(page.locator('a[target="_blank"][href$=".pdf"]')).toHaveAttribute('href', path)
    const event = page.waitForEvent('download')
    await download.click()
    const saved = await event
    expect(saved.suggestedFilename()).toBe(`evrim-tugay-mutlu-${locale}.pdf`)
    expect(await saved.failure()).toBeNull()
    const file = await request.get(path)
    expect(file.headers()['content-type']).toContain('application/pdf')
    expect((await file.body()).subarray(0, 5).toString()).toBe('%PDF-')
    await page.emulateMedia({ media: 'print' })
    await expect(page.locator('article address')).toBeVisible()
    await expect(page.locator('.site-head')).toBeHidden()
    await expect(download).toBeHidden()
    await page.emulateMedia({ media: 'screen' })
  }
})
