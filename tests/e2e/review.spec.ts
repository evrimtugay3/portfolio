import { expect, test } from '@playwright/test'

test('featured work leads to a runnable example and keeps the section across locales', async ({
  page,
}) => {
  await page.goto('/en/')
  const featured = page.locator('#cases')
  await page.locator('.hero a[href="#cases"]').click()
  await expect(featured).toBeInViewport()
  await expect(featured.getByRole('heading', { level: 3 })).toHaveCount(3)
  await expect(page.locator('#work h3')).toHaveCount(2)
  const payment = featured.getByRole('link').filter({
    has: page.getByRole('heading', { name: 'Did the payment go through?', exact: true }),
  })
  await expect(payment).toHaveAttribute('href', '/en/case-studies/payment-timeouts/')
  await payment.click()
  await expect(page.locator('main a[href*="/tests/unit/decisions.test.ts#L7"]')).toBeVisible()
  await page.getByRole('link', { name: 'See the example' }).click()
  const tr = page.locator('.language a[lang="tr"]')
  await expect(tr).toHaveAttribute('href', /\/odeme-zaman-asimi\/#example$/)
  await tr.click()
  await expect(page).toHaveURL('/tr/case-studies/odeme-zaman-asimi/#example')
  await expect(page.locator('#example')).toBeInViewport()
  await page.goto('/tr/experience/#payments')
  await expect(page.locator('.language a[lang="en"]')).toHaveAttribute(
    'href',
    /\/en\/experience\/#payments$/,
  )
  await page.goto('/tr/experience/#unknown')
  await expect(page.locator('.language a[lang="en"]')).toHaveAttribute(
    'href',
    /\/en\/experience\/$/,
  )
})

test('the résumé and release article link back to reviewed public work', async ({ page }) => {
  for (const locale of ['en', 'tr']) {
    await page.goto(`/${locale}/resume/`)
    const home = `https://portfolio.evrimmutlu.io/${locale}/`
    await expect(page.locator(`article address a[href="${home}"]`)).toHaveCount(1)
    await expect(page.locator(`article h4 a[href^="${home}projects/"]`)).toHaveCount(2)
    await page.goto(`/${locale}/skills/`)
    await page.locator('main a[href*="/case-studies/"]').click()
    await expect(page.locator('#simulation')).toBeVisible()
    await expect(page.locator('main a[href$="/scripts/test-nginx.mjs"]')).toHaveCount(1)
    await expect(page.locator('main a[href$="/actions/runs/51120585418"]')).toHaveCount(1)
    await expect(
      page.locator('main a[href="https://github.com/evrimtugay3/portfolio"]'),
    ).toHaveCount(1)
  }
})
