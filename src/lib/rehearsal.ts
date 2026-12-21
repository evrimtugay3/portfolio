export const scenarios = ['complete', 'missing', 'wrongLanguage'] as const
export type Scenario = (typeof scenarios)[number]

type PageResponse = { status: 200; language: 'en' | 'tr' } | { status: 404 }

// Synthetic responses only. The health endpoint never reads the article.
const turkishPages = {
  complete: { status: 200, language: 'tr' },
  missing: { status: 404 },
  wrongLanguage: { status: 200, language: 'en' },
} as const satisfies Record<Scenario, PageResponse>

export function checkTranslation(page: PageResponse): Scenario {
  if (page.status === 404) return 'missing'
  return page.language === 'tr' ? 'complete' : 'wrongLanguage'
}

export function simulate(scenario: Scenario) {
  const page = turkishPages[scenario]
  const translated = page.status === 404 ? '404' : `200 · ${page.language}`
  return {
    responses: ['200 OK', '200 · en', translated] as const,
    outcome: checkTranslation(page),
  }
}
