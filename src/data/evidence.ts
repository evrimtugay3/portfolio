import type { Locale } from '../lib/content'
import type { CaseId } from './studies'
import { profileLinks } from './profile'

export const repository = profileLinks.github + '/portfolio'
const firstRelease = '7d0d84c92f556c64592791e0fdb07a59e45f22d1'
const phaseTen = `${repository}/blob/26e5ce5a41405926118cd6295681debc843aa028/tests/unit/`
const source = `${repository}/blob/${firstRelease}/`

type Reference = { href: string } & Record<Locale, string>
type Work = CaseId | 'portfolio-release' | 'inkstone'

const historyTest: Reference = {
  en: 'Access and pagination test',
  tr: 'Yetki ve sayfalama testi',
  href: source + 'tests/unit/decisions.test.ts#L41',
}

// Pin the examples to the reviewed code. A private project has no implicit public URL.
export const evidence: Partial<Record<Work, Reference[]>> = {
  'payment-timeouts': [
    {
      en: 'Payment retry test',
      tr: 'Yeniden ödeme testi',
      href: source + 'tests/unit/decisions.test.ts#L7',
    },
  ],
  'portal-modernization': [
    {
      en: 'Filter reset test',
      tr: 'Filtre ve sayfa testi',
      href: phaseTen + 'portal-and-report.test.ts#L10',
    },
    historyTest,
  ],
  'api-permissions': [
    {
      en: 'Client compatibility test',
      tr: 'İstemci uyumluluk testi',
      href: phaseTen + 'catalog.test.ts#L22',
    },
    historyTest,
  ],
  'report-generation': [
    {
      en: 'Missing row test',
      tr: 'Eksik satır testi',
      href: phaseTen + 'portal-and-report.test.ts#L17',
    },
  ],
  'job-ownership': [
    {
      en: 'Ownership test',
      tr: 'Görev devri testi',
      href: source + 'tests/unit/ownership.test.ts',
    },
    { en: 'SQL statement', tr: 'SQL sorgusu', href: source + 'src/examples/save-availability.sql' },
  ],
  'portfolio-release': [
    {
      en: 'Bilingual release checks',
      tr: 'İki dilde yayın kontrolleri',
      href: repository + '/actions/runs/52300839733',
    },
    { en: 'Portfolio source', tr: 'Portföyün kaynak kodu', href: repository },
    {
      en: 'Nginx recovery test',
      tr: 'Nginx geri dönüş testi',
      href: source + 'scripts/test-nginx.mjs',
    },
    {
      en: 'First release build',
      tr: 'İlk sürümün derlemesi',
      href: repository + '/actions/runs/51120585418',
    },
  ],
  inkstone: [
    {
      en: 'Inkstone web source',
      tr: 'Inkstone web kaynak kodu',
      href: profileLinks.github + '/inkstone',
    },
  ],
}
