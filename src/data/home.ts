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
    intro:
      'I build citizen portals, design payment and document services, and modernize legacy .NET applications.',
    years: '6+ years of experience',
    work: 'View projects',
    more: 'All projects',
    experience: 'Selected experience',
    highlights: [
      {
        id: 'payments',
        title: 'Payment integrations',
        summary:
          'I built a .NET service to take payments, check their status and handle cancellations.',
      },
      {
        id: 'documents',
        title: 'Shared file storage',
        summary: 'I designed file migrations that could resume after an interruption.',
      },
      {
        id: 'modernization',
        title: 'API modernization',
        summary: 'I brought legacy integrations into REST endpoints with permission checks.',
      },
    ],
    roleLink: 'Experience',
    about: 'About me',
    bio: 'I’m based in Ankara. When I design a service, I think about the next screen. If a payment reply is late, can the person at the keyboard tell whether to wait or try again?',
    projectLead:
      'A phone goes offline as a notebook syncs. A PDF service reaches capacity. A shared record disappears. Each project explores what happens next.',
    caseLead:
      'From a late payment reply to an outdated appointment list, I explain decisions from my work with fictional examples. The final case shows how I test this portfolio before release.',
  },
  tr: {
    intro:
      'Vatandaş portalları geliştiriyor, ödeme ve belge servisleri tasarlıyorum. Eski .NET uygulamalarını yeni API’lerle çalışacak şekilde yeniliyorum.',
    years: '6+ yıl deneyim',
    work: 'Projelerim',
    more: 'Tüm projeler',
    experience: 'Öne çıkan çalışmalar',
    highlights: [
      {
        id: 'payments',
        title: 'Ödeme entegrasyonları',
        summary:
          'Ödeme almak, işlem durumunu sorgulamak ve iptalleri yönetmek için bir .NET servisi geliştirdim.',
      },
      {
        id: 'documents',
        title: 'Ortak dosya altyapısı',
        summary: 'Dosya aktarımını kesinti sonrasında kaldığı yerden sürecek şekilde tasarladım.',
      },
      {
        id: 'modernization',
        title: 'API modernizasyonu',
        summary: 'Eski entegrasyonları yetki denetimi yapan REST uç noktalarında topladım.',
      },
    ],
    roleLink: 'Deneyim',
    about: 'Hakkımda',
    bio: 'Ankara’da yaşıyorum. Bir servis tasarlarken kullanıcının bir sonraki adımını da düşünüyorum. Ödeme yanıtı gecikirse ekrandaki mesajdan beklemesi mi, yeniden denemesi mi gerektiğini anlayabilir mi?',
    projectLead:
      'Defter eşitlenirken telefonun bağlantısı kopuyor. Belge servisi kapasitesine ulaşıyor. Ortak bir kayıt siliniyor. Üç kişisel projemde bundan sonra ne olduğunu anlatıyorum.',
    caseLead:
      'Geciken ödeme yanıtından güncelliğini yitiren randevu listesine kadar, işimde aldığım kararları kurgusal örneklerle anlatıyorum. Son vakada bu sitenin yayın kontrollerini deneyebilirsiniz.',
  },
} satisfies Record<Locale, HomeCopy>
