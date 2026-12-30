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
  role: 'Senior Full-Stack .NET Engineer',
  education: 'B.Sc. in Computer Engineering, Çankaya University (2014 - 2020)',
  languagesLabel: 'Languages',
  languages: 'Turkish (native), English (C2)',
  educationLabel: 'Education',
  location: 'Ankara, Türkiye',
  experienceLabel: 'Professional experience',
  locationLabel: 'Location',
  years: '6+ years',
  projects: 'Selected projects',
  cases: 'Engineering case studies',
  print: 'Print',
  preview: 'View PDF',
  download: 'Download PDF',
  resume: 'Résumé',
  summary:
    'I build .NET software for public services and healthcare. In over six years I’ve built citizen portals, integrated payments and modernized legacy systems.',
  about: {
    title: 'About me',
    lead: 'I’m Evrim, a senior full-stack .NET engineer in Ankara. I previously developed queue software for hospitals. Today I build citizen portals, payment integrations and the services that generate and store documents.',
    workTitle: 'Working across the stack',
    work: 'A payment request times out. The person paying wants to know whether to try again. To answer that question, I have to know what the provider can confirm and what our service has already recorded. I enjoy following that decision all the way from the API contract to the wording on a button.',
    projectsTitle: 'After hours',
    projects:
      'I run tabletop role-playing games. The map belongs to everyone, but players keep their own clues. What happens to those clues when a place disappears from the map? My campaign archive explores that question. I also use React and TypeScript to build tools for studying offline.',
  },
  experience: {
    title: 'Experience',
    lead: 'I’ve designed application forms, integrated payment providers and modernized .NET APIs for public services. Here are the decisions I made and the systems I worked on with my teams.',
    earlierLabel: 'Previous roles',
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
  },
}

const turkish: typeof english = {
  role: 'Kıdemli Full-Stack .NET Mühendisi',
  education: 'Çankaya Üniversitesi, Bilgisayar Mühendisliği Lisans (2014 - 2020)',
  languagesLabel: 'Diller',
  languages: 'Türkçe (ana dil), İngilizce (C2)',
  educationLabel: 'Eğitim',
  location: 'Ankara, Türkiye',
  experienceLabel: 'Mesleki deneyim',
  locationLabel: 'Konum',
  years: '6+ yıl',
  projects: 'Seçili projeler',
  cases: 'Mühendislik vakaları',
  print: 'Yazdır',
  preview: 'PDF’yi aç',
  download: 'PDF indir',
  resume: 'Özgeçmiş',
  summary:
    'Altı yılı aşkın süredir kamu ve sağlık alanında .NET ile çalışıyorum. Başvuru ekranları ve ödeme servisleri geliştiriyor, eski uygulamaları yeni API’lere taşıyorum.',
  about: {
    title: 'Hakkımda',
    lead: 'Ben Evrim. Ankara’da kıdemli full-stack .NET mühendisi olarak çalışıyorum. Daha önce hastaneler için sıra yönetimi yazılımı geliştirdim. Bugün vatandaş portalları, ödeme entegrasyonları ve belgeleri oluşturup saklayan servisler geliştiriyorum.',
    workTitle: 'Servisten ekrana',
    work: 'Ödeme isteği zaman aşımına uğradığında kullanıcı tekrar denemesi gerekip gerekmediğini bilmek istiyor. Bunu söyleyebilmek için sağlayıcının neyi doğrulayabildiğini ve bizim o ana kadar ne kaydettiğimizi bilmeliyim. İşimin en sevdiğim yanı, serviste aldığım bir kararın ekrandaki düğmeye kadar nasıl yansıdığını görmek.',
    projectsTitle: 'İş dışında',
    projects:
      'Masaüstü rol yapma oyunları yönetiyorum. Harita ortak, ipuçları ise her oyuncunun kendisine ait. Haritadan bir yer silinince özel notlara ne olacağı, oyun arşivimde çözmem gereken bir yazılım problemine dönüşüyor. Ayrıca React ve TypeScript ile çevrimdışı çalışabilen öğrenme araçları geliştiriyorum.',
  },
  experience: {
    title: 'Deneyim',
    lead: 'Kamu hizmetlerinde başvuru ekranlarından ödeme entegrasyonlarına ve eski API’lerin yenilenmesine kadar farklı alanlarda çalıştım. Burada kendi kararlarımı ve ekiplerimle birlikte yürüttüğüm işleri anlatıyorum.',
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
        'Designed and built a .NET payment service for charges, status inquiries and cancellations across REST and SOAP integrations.',
      detail:
        'I designed the transaction tracking and idempotency logic so the caller could check an existing payment after a timeout.',
    },
    tr: {
      title: 'Ödeme entegrasyonu',
      summary:
        'Tahsilat, durum sorgulama ve iptal işlemleri için REST ve SOAP servisleriyle çalışan bir .NET ödeme servisi tasarlayıp geliştirdim.',
      detail:
        'Yanıt geciktiğinde ilk işlemin sorgulanabilmesi için ödeme takibini tasarladım. Yinelenen isteklerde ikinci kez tahsilat riskini azaltmak için idempotans kullandım.',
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
        'Coordinated scheduled jobs across service instances with Coravel and PostgreSQL leases.',
      detail:
        'I contributed to the modernization of an appointment system for citizens and staff. One challenge was deciding which worker could run a scheduled task.',
    },
    tr: {
      title: 'Randevu yönetimi',
      summary: 'Zamanlanmış işleri hangi sürecin üstleneceğini Coravel ve PostgreSQL ile yönettim.',
      detail:
        'Vatandaşların ve personelin kullandığı randevu sisteminin yenilenmesine katkıda bulundum. Bir görevi hangi sürecin üstleneceğini belirlemek bu çalışmanın bir parçasıydı.',
    },
  },
  {
    id: 'applications',
    caseId: 'portal-modernization',
    resume: true,
    tools: ['Razor', 'DevExtreme', 'Entity Framework Core', 'Oracle'],
    en: {
      title: 'Citizen portals',
      summary:
        'Built registration and licensing forms in Razor and JavaScript and validated submissions in .NET.',
      detail:
        'I worked across .NET Framework applications and newer ASP.NET Core services, connecting form submissions to business rules and integrations with other systems.',
    },
    tr: {
      title: 'Vatandaş portalları',
      summary:
        'Razor ve JavaScript ile sicil ve ruhsat başvuru ekranlarını geliştirdim. Gönderilen bilgileri .NET ile sunucuda doğruladım.',
      detail:
        'Eski .NET Framework uygulamaları ve ASP.NET Core servisleri üzerinde çalıştım. Formlardan gelen bilgileri iş kurallarına göre işleyen ve diğer sistemlere aktaran akışlara katkıda bulundum.',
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
        'Built REST endpoints with permission checks and trace IDs alongside existing WCF services.',
      detail:
        'I worked on API gateway integration and audit logging. The service needed to distinguish the operation a caller could perform from the records they could access.',
    },
    tr: {
      title: 'API modernizasyonu',
      summary:
        'Mevcut WCF servisleriyle birlikte çalışan, yetki denetimi ve istek takibi sunan REST API’leri geliştirdim.',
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
        'Designed and built a shared .NET service to turn Word templates into PDFs on Linux.',
      detail:
        'I implemented barcode and QR rendering, worked on field masking and investigated native rendering dependencies in Linux containers. My personal QuestPDF project explores a separate approach to PDF generation.',
    },
    tr: {
      title: 'Raporlama ve belge üretimi',
      summary:
        'Word şablonlarından Linux üzerinde PDF üreten ortak .NET servisini tasarlayıp geliştirdim.',
      detail:
        'Barkod ve karekod üretimini geliştirdim. Hassas alanların maskelenmesi üzerinde çalıştım ve Linux konteynerlerindeki çizim bağımlılıklarını inceledim. Kişisel QuestPDF projemde ise PDF üretimi için farklı bir yaklaşımı inceliyorum.',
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
        'I integrated S3-compatible storage and checked file signatures alongside extensions and MIME types. I kept document generation and storage in separate services.',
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
      tools: ['C#', '.NET Framework', 'ASP.NET Core', 'WCF', 'REST', 'OData', 'SOAP'],
      en: 'Backend and integration',
      tr: 'Backend ve entegrasyon',
      example: 'payments',
    },
    {
      tools: ['PostgreSQL', 'Oracle', 'SQL Server', 'EF6', 'EF Core', 'Dapper', 'MinIO'],
      en: 'Data and storage',
      tr: 'Veri ve depolama',
      example: 'applications',
    },
    {
      tools: ['Razor', 'JavaScript', 'DevExtreme', 'React', 'jQuery'],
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
