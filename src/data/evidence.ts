import type { Locale } from '../lib/content'
import type { CaseId } from './studies'
import { profileLinks } from './profile'

export const repository = profileLinks.github + '/portfolio'
const firstRelease = '7d0d84c92f556c64592791e0fdb07a59e45f22d1'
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
  'portal-modernization': [historyTest],
  'api-permissions': [historyTest],
  'job-ownership': [
    {
      en: 'Ownership test',
      tr: 'Görev devri testi',
      href: source + 'tests/unit/ownership.test.ts',
    },
    { en: 'SQL statement', tr: 'SQL sorgusu', href: source + 'src/examples/save-availability.sql' },
  ],
  'portfolio-release': [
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
