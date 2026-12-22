import type { Locale } from '../lib/content'

import type { CaseId } from './studies'

export const profileName = 'Evrim Tugay Mutlu'
// Printed résumés must always lead back to the public site, including local exports.
export const portfolioOrigin = 'https://portfolio.evrimmutlu.io'
export const profileLinks = {
  github: 'https://github.com/evrimtugay3',
  linkedin: 'https://www.linkedin.com/in/evrim-mutlu/',
}

export function profileUrlLabel(url: string) {
  return url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
}

const english = {
  role: 'Full-Stack .NET Developer',
  education: 'Computer Engineering',
  educationLabel: 'Education',
  location: 'Ankara, Türkiye',
  experienceLabel: 'Professional experience',
  locationLabel: 'Location',
  period: 'Since December 2020',
  years: '6+ years',
  projects: 'Selected work',
  cases: 'Engineering case studies',
  print: 'Print',
  preview: 'View PDF',
  download: 'Download PDF',
  resume: 'Résumé',
  summary:
    'Full-stack .NET developer with 6+ years of experience. I build citizen portals, integrate payment providers and modernize legacy APIs for public services.',
  about: {
    title: 'About me',
    lead: 'I’m Evrim, a full-stack .NET developer in Ankara. I work on the services behind payments and document processing, and on the screens people use to apply for public services.',
    workTitle: 'Working across the stack',
    work: 'A payment request times out. Has the payment gone through? The answer matters both to the service deciding whether to retry and to the person looking at the screen. These are the questions I like to work through, from the API contract to the wording of a message.',
    projectsTitle: 'After hours',
    projects:
      'I run tabletop role-playing games. The map belongs to everyone, but players keep their own clues. What happens to those clues when a place disappears from the map? My campaign archive explores that question. I also use React and TypeScript to build tools for studying offline.',
  },
  experience: {
    title: 'Experience',
    lead: 'I develop citizen portals, from licensing forms to .NET services that handle large datasets. These are selected contributions across teams, grouped by engineering problem.',
    earlier:
      'From December 2020 to September 2021, I worked on queue management with .NET and SQL Server and contributed to a React interface for a network monitoring product.',
    earlierLabel: 'Earlier work',
  },
  skills: {
    title: 'Skills',
    lead: 'C# and .NET are at the center of my professional work. I also build web interfaces and use personal projects to explore how applications behave offline.',
  },
  contact: {
    title: 'Get in touch',
    lead: 'For a .NET or full-stack role, send me a message on LinkedIn. I’d love to hear about your team and the engineering problems you’re working on.',
    linkedin: 'View my LinkedIn profile',
    github: 'Explore my code on GitHub',
    copy: 'Copy email',
    copied: 'Email copied',
    manual: 'Select the email address to copy it manually.',
  },
}

const turkish: typeof english = {
  role: 'Full-Stack .NET Geliştirici',
  education: 'Bilgisayar Mühendisliği',
  educationLabel: 'Eğitim',
  location: 'Ankara, Türkiye',
  experienceLabel: 'Mesleki deneyim',
  locationLabel: 'Konum',
  period: 'Aralık 2020’den beri',
  years: '6+ yıl',
  projects: 'Seçili projeler',
  cases: 'Mühendislik vakaları',
  print: 'Yazdır',
  preview: 'PDF’yi aç',
  download: 'PDF indir',
  resume: 'Özgeçmiş',
  summary:
    '6 yılı aşkın süredir .NET ile yazılım geliştiriyorum. Vatandaş portalları geliştiriyor, ödeme sistemlerini entegre ediyor ve kamu hizmetlerindeki eski API’leri yeniliyorum.',
  about: {
    title: 'Hakkımda',
    lead: 'Ben Evrim. Ankara’da full-stack .NET geliştiricisi olarak çalışıyorum. Ödeme ve belge işlemlerini yürüten servisler ile vatandaşların başvuru yaptığı ekranlar geliştiriyorum.',
    workTitle: 'Servisten ekrana',
    work: 'Ödeme isteği zaman aşımına uğradı. Peki, para çekildi mi? Yanıtı bilmeden isteği tekrarlamak riskli. Böyle durumlarda hem servisin hangi bilgiyi döndürebileceğini hem de kullanıcının ekranda ne görmesi gerektiğini birlikte düşünmeyi seviyorum.',
    projectsTitle: 'İş dışında',
    projects:
      'Masaüstü rol yapma oyunları yönetiyorum. Harita ortak, ipuçları ise her oyuncunun kendisine ait. Haritadan bir yer silinince özel notlara ne olacağı, oyun arşivimde çözmem gereken bir yazılım problemine dönüşüyor. Ayrıca React ve TypeScript ile çevrimdışı çalışabilen öğrenme araçları geliştiriyorum.',
  },
  experience: {
    title: 'Deneyim',
    lead: 'Vatandaş portallarında ruhsat başvuru ekranlarından büyük veri kümelerini işleyen .NET servislerine kadar farklı katmanlarda çalışıyorum. Aşağıda ekiplerimle yürüttüğüm çalışmaları çözdüğümüz sorunlara göre grupladım.',
    earlier:
      'Aralık 2020 ile Eylül 2021 arasında .NET ve SQL Server ile sıra ve banko yönetimi üzerine çalıştım. Bir ağ izleme ürününün React arayüzüne de katkıda bulundum.',
    earlierLabel: 'Önceki çalışmalarım',
  },
  skills: {
    title: 'Yetkinlikler',
    lead: 'Profesyonel çalışmalarımın merkezinde C# ve .NET var. Ayrıca web arayüzleri geliştiriyor, kişisel projelerimde uygulamaların çevrimdışı nasıl davrandığını inceliyorum.',
  },
  contact: {
    title: 'İletişim',
    lead: '.NET veya full-stack geliştirici pozisyonları için bana LinkedIn’den yazabilirsiniz. Ekibinizi ve üzerinde çalıştığınız teknik sorunları duymak isterim.',
    linkedin: 'LinkedIn profilimi açın',
    github: 'GitHub’daki çalışmalarımı inceleyin',
    copy: 'E-postayı kopyala',
    copied: 'E-posta kopyalandı',
    manual: 'E-posta adresini seçip elle kopyalayabilirsiniz.',
  },
}

export const profile: Record<Locale, typeof english> = { en: english, tr: turkish }

type Contribution = { title: string; summary: string; detail: string }

export const contributions = [
  {
    id: 'payments',
    caseId: 'payment-timeouts',
    resume: true,
    tools: ['ASP.NET Core', 'PostgreSQL', 'REST', 'SOAP'],
    en: {
      title: 'Payment integration',
      summary:
        'Built a .NET service for payments, inquiries and cancellations. Worked on idempotency and transaction tracking to reduce the risk of duplicate charges.',
      detail:
        'The service connected REST and SOAP systems. When a provider took too long to reply, the calling application still needed a way to check the original operation.',
    },
    tr: {
      title: 'Ödeme entegrasyonu',
      summary:
        'Ödeme, sorgulama ve iptal işlemleri için bir .NET servisi geliştirdim. Mükerrer tahsilat riskini azaltmak için işlem takibi ve idempotans üzerinde çalıştım.',
      detail:
        'Servis, REST ve SOAP üzerinden çalışan sistemleri birbirine bağlıyordu. Sağlayıcıdan zamanında yanıt gelmediğinde çağrıyı yapan uygulamanın ilk işlemi sorgulayabilmesi gerekiyordu.',
    },
  },
  {
    id: 'documents',
    caseId: 'file-intake',
    resume: true,
    tools: ['C#', 'MinIO', 'PostgreSQL', 'Docker'],
    en: {
      title: 'File and document services',
      summary:
        'Built a shared file service with application-level permissions, content validation and resumable migration jobs.',
      detail:
        'I integrated S3-compatible object storage and checked file signatures alongside extensions and MIME types. Migration jobs could resume after an interruption.',
    },
    tr: {
      title: 'Dosya ve belge servisleri',
      summary:
        'Uygulama bazında yetki denetimi, içerik doğrulama ve kaldığı yerden devam edebilen veri aktarımı sunan ortak bir dosya servisi geliştirdim.',
      detail:
        'S3 uyumlu nesne depolamayı servise entegre ettim. Dosya uzantısını ve bildirilen MIME türünü, dosyanın başındaki baytların işaret ettiği biçimle karşılaştırdım.',
    },
  },
  {
    id: 'modernization',
    caseId: 'api-permissions',
    resume: true,
    tools: ['.NET', 'REST', 'SQL', 'API Gateway'],
    en: {
      title: 'API modernization',
      summary:
        'Consolidated legacy integrations into parameterized REST endpoints with permission checks.',
      detail:
        'I worked on audit logging and trace identifiers so that teams could follow a request across service boundaries.',
    },
    tr: {
      title: 'API modernizasyonu',
      summary:
        'Eski entegrasyon servislerini parametre alan ve yetki denetimi yapan REST uç noktalarında birleştirdim.',
      detail:
        'Ekiplerin bir isteği servisler arasında takip edebilmesi için denetim kayıtları ve izleme kimlikleri üzerinde çalıştım.',
    },
  },
  {
    id: 'applications',
    caseId: null,
    resume: true,
    tools: ['Razor', 'DevExtreme', 'Entity Framework Core', 'Oracle'],
    en: {
      title: 'Citizen portals',
      summary:
        'Built registration and licensing forms and implemented the .NET business rules behind them.',
      detail:
        'I worked across .NET Framework applications and newer ASP.NET Core services, connecting form submissions to business rules and integrations with other systems.',
    },
    tr: {
      title: 'Vatandaş portalları',
      summary:
        'Sicil, ruhsatlandırma ve belge işlemleri için web arayüzleri geliştirdim ve sunucu tarafında iş kurallarını uyguladım.',
      detail:
        'Eski .NET Framework uygulamaları ve ASP.NET Core servisleri üzerinde çalıştım. Formlardan gelen bilgileri iş kurallarına göre işleyen ve diğer sistemlere aktaran akışlara katkıda bulundum.',
    },
  },
  {
    id: 'scheduling',
    caseId: 'job-ownership',
    resume: true,
    tools: ['ASP.NET Core', 'Coravel', 'PostgreSQL', 'xUnit'],
    en: {
      title: 'Appointment scheduling',
      summary:
        'Worked on coordinating scheduled jobs across service instances using Coravel and PostgreSQL leases.',
      detail:
        'I contributed to the modernization of an appointment system for citizens and staff. One challenge was deciding which worker could run a scheduled task.',
    },
    tr: {
      title: 'Randevu yönetimi',
      summary:
        'Coravel ve PostgreSQL ile zamanlanmış görevlerin birden fazla servis örneği arasında koordinasyonu üzerine çalıştım.',
      detail:
        'Vatandaşların ve personelin kullandığı randevu sisteminin yenilenmesine katkıda bulundum. Bir görevi hangi sürecin üstleneceğini belirlemek bu çalışmanın bir parçasıydı.',
    },
  },
  {
    id: 'signatures',
    caseId: null,
    resume: false,
    tools: ['CAdES', 'PDF'],
    en: {
      title: 'Electronic signatures',
      summary:
        'I contributed to document workflows that connect electronic signatures with payment and administrative steps.',
      detail:
        'My work included certificate validation, trusted timestamps and integrity checks for signed documents.',
    },
    tr: {
      title: 'Elektronik imza',
      summary:
        'Elektronik imza, ödeme ve idari işlemlerin bir arada yürütüldüğü belge süreçlerine katkıda bulundum.',
      detail:
        'İmzalı belgelerde sertifika doğrulama, güvenilir zaman damgası ve belge bütünlüğünün kontrolü üzerine çalıştım.',
    },
  },
  {
    id: 'reporting',
    caseId: null,
    resume: false,
    tools: ['.NET', 'Spire.Doc', 'Spire.PDF', 'SkiaSharp', 'Docker', 'Linux'],
    en: {
      title: 'Report and document generation',
      summary:
        'I developed shared reporting services that process Word documents, produce PDFs and render QR codes and barcodes.',
      detail:
        'I worked on Linux-based document processing and sensitive data masking. My personal QuestPDF project explores a separate approach to PDF generation.',
    },
    tr: {
      title: 'Raporlama ve belge üretimi',
      summary:
        'Word belgelerini işleyen, PDF çıktıları hazırlayan, karekod ve barkod üreten ortak raporlama servisleri geliştirdim.',
      detail:
        'Linux üzerinde belge işleme ve hassas verilerin maskelenmesi üzerine çalıştım. Kişisel QuestPDF projemde ise PDF üretimi için farklı bir yaklaşımı inceliyorum.',
    },
  },
] as const satisfies readonly ({
  id: string
  caseId: CaseId | null
  resume: boolean
  tools: string[]
} & Record<Locale, Contribution>)[]

export const skillGroupsFor = (locale: Locale) =>
  [
    {
      tools: ['C#', '.NET', 'ASP.NET Core', 'REST', 'SOAP'],
      en: 'Backend and integration',
      tr: 'Backend ve entegrasyon',
      example: 'payments',
    },
    {
      tools: ['SQL', 'PostgreSQL', 'Oracle', 'Entity Framework Core', 'MinIO'],
      en: 'Data and storage',
      tr: 'Veri ve depolama',
      example: 'documents',
    },
    {
      tools: ['JavaScript', 'Razor', 'jQuery', 'DevExtreme'],
      en: 'Web applications',
      tr: 'Web uygulamaları',
      example: 'applications',
    },
    {
      tools: ['React', 'TypeScript', 'IndexedDB', 'Web Workers'],
      en: 'Personal projects',
      tr: 'Kişisel projeler',
      example: 'projects',
    },
    {
      tools:
        locale === 'en'
          ? ['JWT', 'SSO', 'File validation', 'xUnit', 'Integration testing']
          : ['JWT', 'SSO', 'Dosya doğrulama', 'xUnit', 'Entegrasyon testleri'],
      en: 'Security and testing',
      tr: 'Güvenlik ve test',
      example: 'scheduling',
    },
    {
      tools: ['Astro', 'Docker', 'Nginx', 'Linux', 'Playwright', 'GitHub Actions'],
      en: 'Portfolio delivery',
      tr: 'Portföyün yayını',
      example: 'case-studies',
    },
  ] as const satisfies readonly ({
    tools: string[]
    example: (typeof contributions)[number]['id'] | 'projects' | 'case-studies'
  } & Record<Locale, string>)[]
