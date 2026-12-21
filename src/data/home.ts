import type { Locale } from '../lib/content'

interface HomeCopy {
  intro: string
  years: string
  work: string
  more: string
  experience: string
  highlights: { id: string; title: string; summary: string }[]
  roleLink: string
  caseLink: string
  about: string
  bio: string
  projectLead: string
  caseLead: string
}

export const home = {
  en: {
    intro: 'I build enterprise software, integrate payment systems and modernize legacy APIs.',
    years: '6+ years of experience',
    work: 'View projects',
    more: 'All projects',
    experience: 'Selected experience',
    highlights: [
      {
        id: 'payments',
        title: 'Payment integrations',
        summary:
          'Handling timeouts and preventing duplicate transactions across REST and SOAP services.',
      },
      {
        id: 'documents',
        title: 'Shared file storage',
        summary:
          'Validating uploads, controlling access and moving legacy files into object storage.',
      },
      {
        id: 'modernization',
        title: 'API modernization',
        summary: 'Consolidating legacy operations into permission-aware REST endpoints.',
      },
    ],
    roleLink: 'Experience',
    caseLink: 'Explore the scenario',
    about: 'About me',
    bio: 'I work across .NET services and web interfaces in Ankara. I’m especially interested in what people see when a payment is delayed or an API stops responding.',
    projectLead:
      'A Mandarin study tool and a document service. Each project explores a different question about what happens when a system reaches its limits.',
    caseLead:
      'Engineering decisions, the alternatives I considered and what I could verify. Start with the release checks for this portfolio.',
  },
  tr: {
    intro:
      'Kurumsal yazılımlar geliştiriyor, ödeme sistemlerini entegre ediyor ve eski API’leri modernleştiriyorum.',
    years: '6+ yıl deneyim',
    work: 'Projelerim',
    more: 'Tüm projeler',
    experience: 'Öne çıkan çalışmalar',
    highlights: [
      {
        id: 'payments',
        title: 'Ödeme entegrasyonları',
        summary: 'REST ve SOAP servislerinde zaman aşımı ve mükerrer işlem riskini yönetmek.',
      },
      {
        id: 'documents',
        title: 'Ortak dosya altyapısı',
        summary:
          'Dosya yüklemelerini doğrulamak, erişimi denetlemek ve eski dosyaları nesne depolamaya taşımak.',
      },
      {
        id: 'modernization',
        title: 'API modernizasyonu',
        summary: 'Eski servisleri yetki denetimli REST uç noktalarında birleştirmek.',
      },
    ],
    roleLink: 'Deneyim',
    caseLink: 'Senaryoyu incele',
    about: 'Hakkımda',
    bio: 'Ankara’da .NET servisleri ve web arayüzleri geliştiriyorum. Bir ödeme geciktiğinde veya bir API yanıt vermediğinde kullanıcının ne gördüğüyle özellikle ilgileniyorum.',
    projectLead:
      'Bir Mandarin öğrenme uygulaması ve bir belge servisi. İki projede de sistemin sınırlarına ulaşıldığında ne olduğunu inceliyorum.',
    caseLead:
      'Aldığım teknik kararları, değerlendirdiğim alternatifleri ve doğrulayabildiğim sonuçları anlatıyorum. İlk örnek bu portföyün yayın kontrolleri.',
  },
} satisfies Record<Locale, HomeCopy>
