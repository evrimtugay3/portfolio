import { locales, type Locale } from './content'

export const sections = [
  'home',
  'projects',
  'case-studies',
  'experience',
  'skills',
  'about',
  'resume',
  'contact',
] as const
export type Section = (typeof sections)[number]

export function pagePath(locale: Locale, section: Section) {
  return section === 'home' ? `/${locale}/` : `/${locale}/${section}/`
}

export function localePaths() {
  return locales.map((locale) => ({ params: { locale }, props: { locale } }))
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'tr' : 'en'
}
