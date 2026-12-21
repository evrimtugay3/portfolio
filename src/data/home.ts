import type { Locale } from '../lib/content'

interface HomeCopy {
  intro: string
  years: string
  work: string
  more: string
  experience: string
  highlights: { id: string; title: string; summary: string }[]
  roleLink: string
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
        summary: 'Tracking uncertain payment outcomes and reducing the risk of duplicate charges.',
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
    about: 'About me',
    bio: 'I work across .NET services and web interfaces in Ankara. I’m especially interested in what people see when a payment is delayed or an API stops responding.',
    projectLead:
      'A phone goes offline as a notebook syncs. A PDF service reaches capacity. A shared record disappears. Each project explores what happens next.',
    caseLead:
      'Four engineering problems from my work on .NET services, illustrated with fictional examples. The final case takes you through the release checks I built for this portfolio.',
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
    about: 'Hakkımda',
    bio: 'Ankara’da .NET servisleri ve web arayüzleri geliştiriyorum. Bir ödeme geciktiğinde veya bir API yanıt vermediğinde kullanıcının ne gördüğüyle özellikle ilgileniyorum.',
    projectLead:
      'Defter eşitlenirken telefonun bağlantısı kopuyor. Belge servisi kapasitesine ulaşıyor. Ortak bir kayıt siliniyor. Üç kişisel projemde bundan sonra ne olduğunu anlatıyorum.',
    caseLead:
      '.NET servisleri üzerinde çalışırken karşılaştığım dört mühendislik sorununu kurgusal örneklerle anlatıyorum. Son vakada bu portföy için geliştirdiğim yayın kontrollerini deneyebilirsiniz.',
  },
} satisfies Record<Locale, HomeCopy>
