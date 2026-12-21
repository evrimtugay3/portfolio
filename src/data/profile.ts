import type { Locale } from '../lib/content'

export const profileName = 'Evrim Tugay Mutlu'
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
  period: 'December 2020 - present',
  years: '6+ years',
  projects: 'Selected work',
  cases: 'Engineering case studies',
  print: 'Print',
  preview: 'View PDF',
  download: 'Download PDF',
  resume: 'Résumé',
  summary:
    'Full-stack developer with 6+ years of experience building .NET applications for enterprise and public services. My focus is backend integration, payment processing and modernizing legacy APIs.',
  about: {
    title: 'About me',
    lead: 'I’m Evrim, a full-stack .NET developer based in Ankara. I work on the services behind payments, files and public applications, and the screens people use to manage them.',
    workTitle: 'Working across the stack',
    work: 'A payment request times out. Has the payment gone through? The answer matters both to the service deciding whether to retry and to the person looking at the screen. These are the questions I like to work through, from the API contract to the wording of a message.',
    projectsTitle: 'After hours',
    projects:
      'My personal projects give me room to explore React, TypeScript and offline workflows. Away from the keyboard, I run tabletop role-playing games and build fantasy worlds for my players.',
  },
  experience: {
    title: 'Experience',
    lead: 'I’ve worked on enterprise software and public services since December 2020. These are selected contributions across different systems and teams.',
  },
  skills: {
    title: 'Skills',
    lead: 'C# and .NET are at the center of my professional work. I also build web interfaces and use personal projects to explore how applications behave offline.',
  },
  contact: {
    title: 'Get in touch',
    lead: 'For a .NET or full-stack role, send me a message on LinkedIn. I’d love to hear about your team and the engineering problems you’re working on.',
    linkedin: 'Message me on LinkedIn',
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
  period: 'Aralık 2020 - günümüz',
  years: '6+ yıl',
  projects: 'Seçili projeler',
  cases: 'Mühendislik vakaları',
  print: 'Yazdır',
  preview: 'PDF’yi aç',
  download: 'PDF indir',
  resume: 'Özgeçmiş',
  summary:
    'Kurumsal uygulamalar ve kamu hizmetleri için 6 yılı aşkın süredir .NET ile yazılım geliştiriyorum. Ağırlıklı olarak sistem entegrasyonları, ödeme işlemleri ve eski API’lerin modernizasyonu üzerine çalışıyorum.',
  about: {
    title: 'Hakkımda',
    lead: 'Ben Evrim. Ankara’da full-stack .NET geliştiricisi olarak çalışıyorum. Ödeme ve dosya yönetimi gibi işlerde hem arka plandaki servisleri hem de kullanıcıların işlem yaptığı ekranları geliştiriyorum.',
    workTitle: 'Servisten ekrana',
    work: 'Ödeme isteği zaman aşımına uğradı. Peki, para çekildi mi? Yanıt, hem isteği tekrarlayıp tekrarlamayacağına karar veren servis hem de ekran başındaki kişi için önemli. API sözleşmesinden kullanıcıya gösterilen mesaja kadar bu tür soruların peşinden gitmeyi seviyorum.',
    projectsTitle: 'İş dışında',
    projects:
      'Kişisel projelerimde React ve TypeScript ile çevrimdışı çalışabilen uygulamalar geliştiriyorum. Bilgisayar başında olmadığım zamanlarda masaüstü rol yapma oyunları yönetiyor, oyuncularım için fantastik dünyalar tasarlıyorum.',
  },
  experience: {
    title: 'Deneyim',
    lead: 'Aralık 2020’den beri kurumsal yazılımlar ve kamu uygulamaları geliştiriyorum. Bu bölümde farklı ekip ve sistemlerde üstlendiğim çalışmalardan örnekler bulabilirsiniz.',
  },
  skills: {
    title: 'Yetkinlikler',
    lead: 'Profesyonel çalışmalarımın merkezinde C# ve .NET var. Ayrıca web arayüzleri geliştiriyor, kişisel projelerimde uygulamaların çevrimdışı nasıl davrandığını inceliyorum.',
  },
  contact: {
    title: 'İletişim',
    lead: '.NET veya full-stack geliştirici pozisyonları için bana LinkedIn’den yazabilirsiniz. Ekibinizi ve üzerinde çalıştığınız teknik sorunları duymak isterim.',
    linkedin: 'LinkedIn’den mesaj gönderin',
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
    tools: ['ASP.NET Core', 'PostgreSQL', 'REST', 'SOAP'],
    en: {
      title: 'Payment integration',
      summary:
        'Built a .NET service for payment, inquiry and cancellation operations. Used idempotency and transaction tracking to manage duplicate requests after timeouts.',
      detail:
        'When a provider times out, a retry can repeat a payment. I worked on tracking each operation and making repeat requests idempotent.',
    },
    tr: {
      title: 'Ödeme entegrasyonu',
      summary:
        'Ödeme, sorgulama ve iptal işlemleri için bir .NET servisi geliştirdim. Zaman aşımından sonra yinelenen istekleri işlem takibi ve idempotans ile yönettim.',
      detail:
        'Ödeme sağlayıcısından zamanında yanıt gelmediğinde tekrar denemek mükerrer işleme yol açabilir. Her işlemi izleme ve aynı isteğin ikinci kez ödeme oluşturmamasını sağlama üzerine çalıştım.',
    },
  },
  {
    id: 'documents',
    tools: ['C#', 'MinIO', 'PostgreSQL', 'Docker'],
    en: {
      title: 'File and document services',
      summary:
        'Built a shared file service with application-level permissions, content validation and resumable migration jobs.',
      detail:
        'I checked file signatures alongside extensions and MIME types. I also worked on electronic signature workflows, including certificate validation and trusted timestamps.',
    },
    tr: {
      title: 'Dosya ve belge servisleri',
      summary:
        'Uygulama bazında yetki denetimi, içerik doğrulama ve kaldığı yerden devam edebilen veri aktarımı sunan ortak bir dosya servisi geliştirdim.',
      detail:
        'Dosya uzantısını ve MIME türünü dosyanın başındaki baytlarla karşılaştırdım. Elektronik imza süreçlerinde sertifika doğrulama ve güvenilir zaman damgası üzerine de çalıştım.',
    },
  },
  {
    id: 'modernization',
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
    tools: ['Razor', 'DevExtreme', 'Entity Framework Core', 'Oracle'],
    en: {
      title: 'Public service applications',
      summary:
        'Developed web interfaces and backend business rules for registration, licensing and document workflows.',
      detail:
        'I also contributed to an appointment system for citizens and staff, including work on coordinating scheduled jobs across service instances.',
    },
    tr: {
      title: 'Kamu uygulamaları',
      summary:
        'Sicil, ruhsatlandırma ve belge işlemleri için web arayüzleri geliştirdim ve sunucu tarafında iş kurallarını uyguladım.',
      detail:
        'Vatandaşların ve personelin kullandığı randevu sisteminin geliştirilmesine de katkıda bulundum. Zamanlanmış görevlerin birden fazla servis örneği arasında koordinasyonu üzerine çalıştım.',
    },
  },
] as const satisfies readonly ({ id: string; tools: string[] } & Record<Locale, Contribution>)[]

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
      example: 'documents',
    },
    {
      tools: ['Docker', 'Linux', 'Playwright', 'GitHub Actions'],
      en: 'Current practice',
      tr: 'Güncel çalışmalar',
      example: 'case-studies',
    },
  ] as const satisfies readonly ({
    tools: string[]
    example: (typeof contributions)[number]['id'] | 'projects' | 'case-studies'
  } & Record<Locale, string>)[]
