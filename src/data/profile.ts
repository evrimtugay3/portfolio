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
    'I’ve spent over six years building .NET software, from citizen portal forms and payment integrations to REST APIs and document services.',
  about: {
    title: 'About me',
    lead: 'I’m Evrim, a full-stack .NET developer in Ankara. I work on the services behind payments and document processing, and on the screens people use to apply for public services.',
    workTitle: 'Working across the stack',
    work: 'A payment request times out. The person paying wants to know whether to try again. To answer that question, I have to know what the provider can confirm and what our service has already recorded. I enjoy following that decision all the way from the API contract to the wording on a button.',
    projectsTitle: 'After hours',
    projects:
      'I run tabletop role-playing games. The map belongs to everyone, but players keep their own clues. What happens to those clues when a place disappears from the map? My campaign archive explores that question. I also use React and TypeScript to build tools for studying offline.',
  },
  experience: {
    title: 'Experience',
    lead: 'I’ve designed application forms, integrated payment providers and modernized .NET APIs for public services. Here are the decisions I made and the systems I worked on with my teams.',
    earlier:
      'From December 2020 to September 2021, I worked on queue management with .NET and SQL Server and contributed to a React interface for a network monitoring product.',
    earlierLabel: 'Earlier work',
  },
  skills: {
    title: 'Skills',
    lead: 'I use C# and .NET for services, Razor and JavaScript for portal screens, and SQL for data access. My personal projects include offline tools built with React and TypeScript.',
  },
  contact: {
    title: 'Get in touch',
    lead: 'I’m interested in senior full-stack roles where I can work on .NET services and the interfaces they support. Tell me about your team on LinkedIn.',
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
    'Altı yılı aşkın süredir .NET ile çalışıyorum. Vatandaş portallarında başvuru ekranları, ödeme entegrasyonları, REST API’leri ve belge servisleri geliştirdim.',
  about: {
    title: 'Hakkımda',
    lead: 'Ben Evrim. Ankara’da full-stack .NET geliştiricisi olarak çalışıyorum. Ödeme ve belge işlemlerini yürüten servisler ile vatandaşların başvuru yaptığı ekranlar geliştiriyorum.',
    workTitle: 'Servisten ekrana',
    work: 'Ödeme isteği zaman aşımına uğradığında kullanıcı tekrar denemesi gerekip gerekmediğini bilmek istiyor. Bunu söyleyebilmek için sağlayıcının neyi doğrulayabildiğini ve bizim o ana kadar ne kaydettiğimizi bilmeliyim. İşimin en sevdiğim yanı, serviste aldığım bir kararın ekrandaki düğmeye kadar nasıl yansıdığını görmek.',
    projectsTitle: 'İş dışında',
    projects:
      'Masaüstü rol yapma oyunları yönetiyorum. Harita ortak, ipuçları ise her oyuncunun kendisine ait. Haritadan bir yer silinince özel notlara ne olacağı, oyun arşivimde çözmem gereken bir yazılım problemine dönüşüyor. Ayrıca React ve TypeScript ile çevrimdışı çalışabilen öğrenme araçları geliştiriyorum.',
  },
  experience: {
    title: 'Deneyim',
    lead: 'Kamu hizmetlerinde başvuru ekranlarından ödeme entegrasyonlarına ve eski API’lerin yenilenmesine kadar farklı alanlarda çalıştım. Burada kendi kararlarımı ve ekiplerimle birlikte yürüttüğüm işleri anlatıyorum.',
    earlier:
      'Aralık 2020 ile Eylül 2021 arasında .NET ve SQL Server ile sıra ve banko yönetimi üzerine çalıştım. Bir ağ izleme ürününün React arayüzüne de katkıda bulundum.',
    earlierLabel: 'Önceki çalışmalarım',
  },
  skills: {
    title: 'Yetkinlikler',
    lead: 'Servislerde C# ve .NET, portal ekranlarında Razor ile JavaScript, veri erişiminde SQL kullanıyorum. Kişisel projelerimde React ve TypeScript ile çevrimdışı çalışan araçlar da geliştiriyorum.',
  },
  contact: {
    title: 'İletişim',
    lead: '.NET servisleriyle kullanıcı arayüzlerini birlikte ele alabileceğim kıdemli full-stack geliştirici pozisyonlarıyla ilgileniyorum. Bana LinkedIn’den ulaşabilirsiniz.',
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
    id: 'applications',
    caseId: 'portal-modernization',
    resume: true,
    tools: ['Razor', 'DevExtreme', 'Entity Framework Core', 'Oracle'],
    en: {
      title: 'Citizen portals',
      summary:
        'Designed and built registration and licensing forms for citizen portals and implemented server-side validation in .NET.',
      detail:
        'I worked across .NET Framework applications and newer ASP.NET Core services, connecting form submissions to business rules and integrations with other systems.',
    },
    tr: {
      title: 'Vatandaş portalları',
      summary:
        'Vatandaş portallarında sicil ve ruhsat başvuru ekranlarını tasarlayıp geliştirdim. Sunucu tarafındaki doğrulama kurallarını .NET ile uyguladım.',
      detail:
        'Eski .NET Framework uygulamaları ve ASP.NET Core servisleri üzerinde çalıştım. Formlardan gelen bilgileri iş kurallarına göre işleyen ve diğer sistemlere aktaran akışlara katkıda bulundum.',
    },
  },
  {
    id: 'payments',
    caseId: 'payment-timeouts',
    resume: true,
    tools: ['ASP.NET Core', 'PostgreSQL', 'REST', 'SOAP'],
    en: {
      title: 'Payment integration',
      summary:
        'Designed and built a .NET payment service for charges, status inquiries and cancellations across REST and SOAP integrations.',
      detail:
        'I worked on idempotency and transaction tracking so a caller could check the original payment when a provider was slow to reply.',
    },
    tr: {
      title: 'Ödeme entegrasyonu',
      summary:
        'Tahsilat, durum sorgulama ve iptal işlemleri için REST ve SOAP servisleriyle çalışan bir .NET ödeme servisi tasarlayıp geliştirdim.',
      detail:
        'Sağlayıcıdan yanıt geciktiğinde ilk ödemenin durumunu sorgulayabilmek için işlem takibi üzerinde çalıştım. Yinelenen isteklerde mükerrer tahsilat riskini azaltmak için idempotansı ele aldım.',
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
        'Consolidated legacy integrations into REST endpoints with permission checks. Worked on trace IDs to help teams follow requests across services.',
      detail:
        'I worked on API gateway integration and audit logging. The service needed to distinguish the operation a caller could perform from the records they could access.',
    },
    tr: {
      title: 'API modernizasyonu',
      summary:
        'Eski entegrasyonları yetki denetimi yapan REST uç noktalarında birleştirdim. Servisler arası istek takibi için izleme kimlikleri üzerinde çalıştım.',
      detail:
        'API ağ geçidi entegrasyonu ve denetim kayıtları üzerinde çalıştım. İşlem yetkisiyle o işlemde erişilebilecek kayıtların kapsamını ayrı ele almak gerekiyordu.',
    },
  },
  {
    id: 'reporting',
    caseId: 'report-generation',
    resume: true,
    tools: ['.NET', 'Spire.Doc', 'Spire.PDF', 'SkiaSharp', 'Docker', 'Linux'],
    en: {
      title: 'Report and document generation',
      summary:
        'Developed shared .NET services that process Word documents, generate PDFs and render QR codes and barcodes on Linux.',
      detail:
        'I also worked on masking sensitive fields in documents. My personal QuestPDF project explores a separate approach to PDF generation.',
    },
    tr: {
      title: 'Raporlama ve belge üretimi',
      summary:
        'Linux üzerinde Word belgelerini işleyen, PDF çıktısı hazırlayan, karekod ve barkod üreten ortak .NET servisleri geliştirdim.',
      detail:
        'Belgelerdeki hassas alanların maskelenmesi üzerinde de çalıştım. Kişisel QuestPDF projemde ise PDF üretimi için farklı bir yaklaşımı inceliyorum.',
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
        'Zamanlanmış görevleri servis örnekleri arasında koordine etmek için Coravel ve PostgreSQL’de süreli görev sahipliği üzerinde çalıştım.',
      detail:
        'Vatandaşların ve personelin kullandığı randevu sisteminin yenilenmesine katkıda bulundum. Bir görevi hangi sürecin üstleneceğini belirlemek bu çalışmanın bir parçasıydı.',
    },
  },
  {
    id: 'documents',
    caseId: 'file-intake',
    resume: false,
    tools: ['C#', 'MinIO', 'PostgreSQL', 'Docker'],
    en: {
      title: 'File and document services',
      summary:
        'Built a shared file service with application-level permissions and format checks. Designed migration jobs that could resume after interruptions.',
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
      example: 'applications',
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
          ? ['Access control', 'File validation', 'xUnit', 'Integration testing']
          : ['Yetki denetimi', 'Dosya doğrulama', 'xUnit', 'Entegrasyon testleri'],
      en: 'Security and testing',
      tr: 'Güvenlik ve test',
      example: 'documents',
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
