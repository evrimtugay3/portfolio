import { expect, test, type Locator } from '@playwright/test'

const professional = [
  {
    title: 'Umurbey',
    slug: 'umurbey',
    en: { topic: /appointment/i, study: 'job-ownership' },
    tr: { topic: /randevu/i, study: 'is-sahipligi' },
  },
  {
    title: 'MinIO Fileserver',
    slug: 'minio-fileserver',
    en: { topic: /\bfiles?\b/i, study: 'file-intake' },
    tr: { topic: /dosya/i, study: 'dosya-kabulu' },
  },
  {
    title: 'ReportServer V2',
    slug: 'reportserver-v2',
    en: { topic: /\breports?\b/i, study: 'report-generation' },
    tr: { topic: /rapor/i, study: 'rapor-uretimi' },
  },
] as const

function destinations(links: Locator) {
  return links.evaluateAll((items) => items.map((link) => link.getAttribute('href')))
}

test('professional projects lead the home page, project list and résumé in both languages', async ({
  page,
}) => {
  for (const locale of ['en', 'tr'] as const) {
    const index = `/${locale}/projects/`
    const featured = professional.map(({ slug }) => index + slug + '/')
    const inkstone = index + 'inkstone-wenlark/'
    const selected = [...featured, inkstone]
    await page.goto(`/${locale}/`)
    await expect(page.locator('.hero a.primary')).toHaveAttribute('href', '#work')
    await expect(page.locator('#work, #cases').first()).toHaveId('work')
    const work = page.locator('#work')
    await expect(work.locator('h3')).toHaveText(professional.map(({ title }) => title))
    expect(await destinations(work.locator('.project h3 a'))).toEqual(featured)
    const personal = work.locator(`a[href="${inkstone}"]`)
    await expect(personal).toBeVisible()
    await expect(personal).toContainText('Inkstone & Wenlark')
    await expect(work.locator('a[href*="questpdf"]')).toHaveCount(0)

    await work.locator(`a[href="${index}"]`).click()
    await expect(page).toHaveURL(index)
    expect(await destinations(page.locator('main .project a'))).toEqual([
      ...selected,
      index + (locale === 'en' ? 'questpdf-service/' : 'questpdf-servisi/'),
      index + (locale === 'en' ? 'campaign-archive/' : 'oyun-arsivi/'),
    ])

    await page.goto(`/${locale}/resume/`)
    expect(await destinations(page.locator('article a[href*="/projects/"]'))).toEqual(
      selected.map((path) => 'https://portfolio.evrimmutlu.io' + path),
    )
  }
})

test.describe('professional projects without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  for (const project of professional) {
    test(`${project.title} has a translated example and related case`, async ({ page }) => {
      for (const locale of ['en', 'tr'] as const) {
        const { topic, study } = project[locale]
        await page.goto(`/${locale}/projects/${project.slug}/#solution`)
        await expect(page.locator('h1')).toHaveText(project.title)
        await expect(
          page.locator('.article-copy p').filter({ hasText: topic }).first(),
        ).toBeVisible()
        await expect(page.locator(`main a[href="/${locale}/case-studies/${study}/"]`)).toBeVisible()
        const solution = page.locator('#solution')
        await expect(solution).toBeInViewport()
        const example = solution.locator('details').first()
        await example.locator('summary').press('Enter')
        await expect(example).toHaveAttribute('open')
        await expect(example.locator('summary + *')).toBeVisible()
      }
    })
  }
})
