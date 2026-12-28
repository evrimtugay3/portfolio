import type { Locale } from '../lib/content'

type Job = { role: string; field: string; period: string; scope: string }

// These are the original roles, distinct from the profile headline.
export const career = [
  {
    en: {
      role: 'Full-Stack Developer',
      field: 'Public services',
      period: 'Sep 2021 - Present',
      scope:
        'I modernize .NET Framework and WCF applications alongside ASP.NET Core APIs. I designed the shared reporting and file services used by these applications.',
    },
    tr: {
      role: 'Full-Stack Geliştirici',
      field: 'Kamu hizmetleri',
      period: 'Eyl 2021 - Devam ediyor',
      scope:
        '.NET Framework ve WCF uygulamalarını ASP.NET Core API’leriyle birlikte çalışacak şekilde yeniliyorum. Bu uygulamaların kullandığı ortak rapor ve dosya servislerini tasarladım.',
    },
  },
  {
    en: {
      role: 'Full-Stack Developer',
      field: 'Healthcare and network monitoring',
      period: 'Dec 2020 - Sep 2021',
      scope:
        'Built hospital queue and counter software with .NET Core, Dapper and SQL Server. Contributed to a React micro-frontend for network monitoring.',
    },
    tr: {
      role: 'Full-Stack Geliştirici',
      field: 'Sağlık ve ağ izleme',
      period: 'Ara 2020 - Eyl 2021',
      scope:
        '.NET Core, Dapper ve SQL Server ile hastane sıra ve banko yazılımları geliştirdim. Ağ izleme ürününün React tabanlı mikro ön yüzüne katkıda bulundum.',
    },
  },
  {
    en: {
      role: 'Backend .NET Developer Intern',
      field: 'Agriculture',
      period: 'Jul 2018 - Sep 2018',
      scope: 'Developed backend features with .NET Core MVC, Dapper and Oracle.',
    },
    tr: {
      role: '.NET Backend Geliştirici Stajyeri',
      field: 'Tarım',
      period: 'Tem 2018 - Eyl 2018',
      scope: '.NET Core MVC, Dapper ve Oracle ile sunucu tarafında geliştirme yaptım.',
    },
  },
  {
    en: {
      role: 'Part-Time Python Developer',
      field: 'Data analytics',
      period: 'Oct 2017 - Apr 2018',
      scope: 'Built a Python analytics component using TensorFlow, NumPy and pandas.',
    },
    tr: {
      role: 'Yarı Zamanlı Python Geliştirici',
      field: 'Veri analizi',
      period: 'Eki 2017 - Nis 2018',
      scope: 'TensorFlow, NumPy ve pandas ile Python tabanlı bir analiz bileşeni geliştirdim.',
    },
  },
  {
    en: {
      role: 'Java Test Developer Intern',
      field: 'Quality assurance',
      period: 'Jun 2017 - Sep 2017',
      scope: 'Contributed to automated tests in Java.',
    },
    tr: {
      role: 'Java Test Geliştirici Stajyeri',
      field: 'Kalite güvence',
      period: 'Haz 2017 - Eyl 2017',
      scope: 'Java ile test otomasyonu çalışmalarına katkıda bulundum.',
    },
  },
] as const satisfies readonly Record<Locale, Job>[]

export const careerFor = (locale: Locale) =>
  [career[0][locale], ...career.slice(1).map((job) => job[locale])] as const
