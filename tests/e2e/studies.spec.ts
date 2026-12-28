import { expect, test } from '@playwright/test'

const cases = [
  ['payments', 'payment-timeouts', 'odeme-zaman-asimi'],
  ['scheduling', 'job-ownership', 'is-sahipligi'],
  ['applications', 'portal-modernization', 'vatandas-portali'],
  ['modernization', 'api-permissions', 'api-yetkileri'],
  ['reporting', 'report-generation', 'rapor-uretimi'],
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
      await expect(page.locator('main figure.diagram figcaption')).toContainText('Temsili akış')
      await page.getByRole('link', { name: 'Örneğe geç' }).click()
      await expect(page.locator('#example')).toBeInViewport()
      await expect(page.locator('#example-scope')).toContainText('kurgusal')
      if (experience === 'applications' || experience === 'reporting') {
        const comparison = page.locator('#example details')
        await comparison.locator('summary').press('Enter')
        await expect(comparison.locator('dl')).toBeVisible()
        await expect(comparison).toContainText(experience === 'applications' ? '#5 · #2' : 'C (8)')
      }
      if (experience === 'scheduling') {
        const proof = page.locator('section[aria-labelledby="proof"]')
        await proof.locator('details summary').click()
        await expect(proof.locator('details code')).toContainText('lease_id = :lease')
        await expect(proof.locator('details code')).toContainText('expires_at > :tick')
      }
      await expect(page.locator('#example').getByRole('table').getByRole('row')).toHaveCount(4)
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
    await expect(page.locator('main a[href*="decisions.test.ts#L7"]')).toBeVisible()
    await page.goto('/en/projects/')
    await page.locator('.project a[href="/en/projects/campaign-archive/"]').click()
    await expect(page.locator('main')).toContainText('SQLite')
    await page.locator('.language a[lang="tr"]').click()
    await expect(page).toHaveURL('/tr/projects/oyun-arsivi/')
    await page.locator('main a[href="/tr/case-studies/is-sahipligi/"]').click()
    await expect(page).toHaveURL('/tr/case-studies/is-sahipligi/')
  })
})

test('the home page, reading sequence and résumé agree on the five featured studies', async ({
  page,
}) => {
  for (const [locale, index] of [
    ['en', 1],
    ['tr', 2],
  ] as const) {
    const paths = cases.map((item) => `/${locale}/case-studies/${item[index]}/`)
    await page.goto(`/${locale}/`)
    await expect(page.locator('#cases h3')).toHaveCount(3)
    expect(
      await page
        .locator(
          `#cases a[href^="/${locale}/case-studies/"]:not([href="/${locale}/case-studies/"])`,
        )
        .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
    ).toEqual(paths.slice(0, 3))
    await page.goto(`/${locale}/case-studies/`)
    const cards = page.locator('main a.study')
    const links = await cards.evaluateAll((items) => items.map((item) => item.getAttribute('href')))
    expect(links.slice(0, paths.length)).toEqual(paths)
    expect(links.at(-1)).toBe(
      `/${locale}/case-studies/${locale === 'en' ? 'portfolio-release' : 'portfoy-yayini'}/`,
    )
    await page.goto(`/${locale}/resume/`)
    const resume = await page
      .locator('article h4 a[href*="/case-studies/"]')
      .evaluateAll((items) => items.map((link) => link.getAttribute('href')))
    expect(resume).toEqual(
      paths.slice(0, 5).map((path) => 'https://portfolio.evrimmutlu.io' + path),
    )
  }
})
