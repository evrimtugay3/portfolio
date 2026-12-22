import { expect, test } from '@playwright/test'

const moduleUrl = /\/_astro\/ReleaseCheck\.[\w-]+\.js(?:\?.*)?$/
const pages = [
  {
    path: '/en/case-studies/portfolio-release/',
    titles: ['Both pages ready', 'Missing file', 'Wrong language'],
    warning: 'serves the English article',
  },
  {
    path: '/tr/case-studies/portfoy-yayini/',
    titles: ['İki sayfa da hazır', 'Eksik dosya', 'Yanlış dil'],
    warning: 'yazı İngilizce',
  },
] as const

for (const { path, titles, warning } of pages) {
  test(`release scenarios stay readable if the interactive module fails at ${path}`, async ({
    page,
  }) => {
    await page.route(moduleUrl, (route) => route.abort())
    const failed = page.waitForEvent('requestfailed', (request) => moduleUrl.test(request.url()))
    await page.goto(path + '#simulation')
    const simulation = page.locator('#simulation')
    await simulation.scrollIntoViewIfNeeded()
    await failed
    await expect(simulation.getByRole('button')).toHaveCount(0)
    await expect(simulation.getByRole('article')).toHaveCount(3)
    const translated = ['200 · tr', '404', '200 · en']
    for (const [i, title] of titles.entries()) {
      const scenario = simulation.getByRole('article', { name: title, exact: true })
      await expect(scenario).toBeVisible()
      await expect(scenario.locator('dd')).toHaveText(['200 OK', '200 · en', translated[i]!])
    }
    await expect(simulation.getByText(warning, { exact: false })).toBeVisible()

    await page.unroute(moduleUrl)
    await page.reload()
    await simulation.scrollIntoViewIfNeeded()
    await simulation.getByRole('button', { name: titles[2] }).click()
    await expect(simulation.getByRole('article')).toHaveCount(0)
    await expect(simulation.locator('[aria-live="polite"]')).toContainText(warning)
  })
}
