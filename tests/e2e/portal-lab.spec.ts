import { expect, test } from '@playwright/test'

const paths = ['/en/case-studies/portal-modernization/', '/tr/case-studies/vatandas-portali/']

test('changing the filter starts on page one, returning from details keeps the list and focus', async ({
  page,
}) => {
  for (const path of paths) {
    await page.goto(path + '#portal-lab')
    const lab = page.locator('#portal-lab')
    const rows = lab.getByRole('listitem')
    const pager = lab.locator('fieldset').getByRole('status')
    const review = lab.getByRole('button', { name: /^(In review|İncelemede)$/ })
    const all = lab.getByRole('button', { name: /^(All|Tümü)$/ })
    const record = lab.getByRole('button', { name: /#2/ })
    const back = lab.getByRole('button', { name: /Back to list|Listeye dön/ })
    await expect(rows).toHaveText([/#2/, /#1/])
    await record.press('Enter')
    await expect(lab.getByRole('heading', { name: /#2/ })).toBeFocused()
    await back.press('Enter')
    await expect(record).toBeFocused()
    await expect(pager).toContainText('2 / 2')
    await expect(all).toHaveAttribute('aria-pressed', 'true')
    await review.press('Space')
    await expect(rows).toHaveText([/#5/, /#2/])
    await record.press('Enter')
    await back.press('Enter')
    await expect(record).toBeFocused()
    await expect(review).toHaveAttribute('aria-pressed', 'true')
    await expect(pager).toContainText('1 / 1')
    const next = lab.getByRole('button', { name: /Next page|Sonraki sayfa/ })
    await expect(next).toBeDisabled()
    await all.press('Enter')
    await expect(rows).toHaveText([/#5/, /#4/])
    await next.press('Enter')
    await expect(rows).toHaveText([/#2/, /#1/])
    await lab.getByRole('button', { name: /Previous page|Önceki sayfa/ }).press('Enter')
    await expect(pager).toContainText('1 / 2')
  }
})

test('a late reply cannot overwrite newer results, even after replay and reset', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') })
  await page.clock.pauseAt(new Date('2026-01-01T00:01:00Z'))
  for (const path of paths) {
    await page.goto(path + '#portal-lab')
    const lab = page.locator('#portal-lab')
    const rows = lab.getByRole('listitem')
    const run = lab.getByRole('button', { name: /Delay A’s reply|A yanıtını geciktir/ })
    await run.press('Enter')
    await page.clock.fastForward(500)
    await expect(lab.locator('[data-first]')).toHaveText(/Waiting|Bekleniyor/)
    await expect(lab.locator('[data-second]')).toHaveText(/Applied|Uygulandı/)
    await expect(rows).toHaveText([/#5/, /#2/])
    await page.clock.fastForward(1100)
    await expect(lab.locator('[data-first]')).toHaveText(/Ignored|Atlandı/)
    await expect(rows).toHaveText([/#5/, /#2/])
    await lab.getByRole('button', { name: /Run again|Yeniden dene/ }).press('Enter')
    await lab.getByRole('button', { name: /Reset|Sıfırla/ }).press('Enter')
    await page.clock.fastForward(2000)
    await expect(rows).toHaveText([/#2/, /#1/])
    await expect(run).toBeEnabled()
  }
})

test.describe('portal without scripts', () => {
  test.use({ javaScriptEnabled: false })
  test('both outcomes are readable without inactive buttons', async ({ page }) => {
    for (const path of paths) {
      await page.goto(path)
      const lab = page.locator('#portal-lab')
      await expect(lab.getByRole('button')).toHaveCount(0)
      await expect(lab.locator('[data-fallback]')).toBeVisible()
      await expect(lab.locator('[data-fallback]')).toContainText(/#2.*#1.*#5.*#2/s)
    }
  })
})
