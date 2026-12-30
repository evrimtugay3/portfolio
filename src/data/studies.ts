import type { Locale } from '../lib/content'

type Three = readonly [string, string, string]

interface Scenario {
  steps: Three
  labels: Three
  rows: readonly [Three, Three, Three]
  takeaway: string
}

export const studyLabels = {
  en: {
    diagram: 'Illustrative flow',
    example: 'A worked example',
    scope: 'The table shows expected outcomes for a fictional example.',
    detail: 'See the example',
    more: 'All case studies',
    fromWork: 'Professional experience',
    article: 'Read the case study',
    related: 'Related case study',
  },
  tr: {
    diagram: 'Temsili akış',
    example: 'Örnek senaryo',
    scope: 'Tabloda kurgusal bir örnek için beklenen sonuçlar yer alıyor.',
    detail: 'Örneğe geç',
    more: 'Tüm vakalar',
    fromWork: 'Mesleki deneyim',
    article: 'Vakayı oku',
    related: 'İlgili vaka',
  },
} satisfies Record<Locale, Record<string, string>>

const scenarios = {
  'portal-modernization': {
    en: {
      steps: [
        'Open page two of the history',
        'Filter by “In review”',
        'Restart at the first match',
      ],
      labels: ['Action', 'Page requested', 'Visible applications'],
      rows: [
        ['Browse all four records', '2 of 2', 'Two older applications.'],
        ['Filter, keep the page', '2 of 1', 'An empty list despite two matches.'],
        ['Filter, reset the page', '1 of 1', 'Both applications in review.'],
      ],
      takeaway:
        'Changing the filter starts a new search. Returning from a detail view should restore the search you left.',
    },
    tr: {
      steps: [
        'Başvuruların ikinci sayfasını aç',
        '“İncelemede” filtresini seç',
        'İlk eşleşmeden başla',
      ],
      labels: ['İşlem', 'İstenen sayfa', 'Görünen başvurular'],
      rows: [
        ['Dört kaydın tümüne bak', '2 / 2', 'Daha önce gönderilmiş iki başvuru.'],
        ['Filtrele, aynı sayfada kal', '2 / 1', 'İki eşleşme var ama liste boş.'],
        ['Filtrele, ilk sayfaya dön', '1 / 1', 'İncelemedeki iki başvuru da görünüyor.'],
      ],
      takeaway:
        'Filtre değişince yeni bir arama başlar. Ayrıntıdan listeye dönünce ise kişi aramaya kaldığı yerden devam edebilmeli.',
    },
  },
  'payment-timeouts': {
    en: {
      steps: [
        'Record the payment reference',
        'The request times out',
        'Check the original payment',
      ],
      labels: ['Inquiry result', 'What the customer sees', 'Next action'],
      rows: [
        ['Confirmed', 'Payment received', 'Show the original receipt.'],
        [
          'Still unknown',
          'Checking payment',
          'Hold further charges and reconcile unresolved payments.',
        ],
        ['Final decline', 'Payment declined', 'Offer a fresh attempt if allowed.'],
      ],
      takeaway:
        'A late reply should update the original attempt. A duplicate confirmation must leave the receipt and charge count unchanged.',
    },
    tr: {
      steps: [
        'Ödeme referansını kaydet',
        'İstek zaman aşımına uğradı',
        'İlk işlemin durumunu sorgula',
      ],
      labels: ['Sorgu sonucu', 'Ekrandaki mesaj', 'Sonraki adım'],
      rows: [
        ['Onay', 'Ödeme alındı', 'İlk işlemin makbuzunu göster.'],
        [
          'Sonuç belirsiz',
          'Ödemeniz kontrol ediliyor',
          'Yeni tahsilatı beklet. Sonuç netleşmezse mutabakata yönlendir.',
        ],
        ['Kesin ret', 'Ödeme reddedildi', 'İzin veriliyorsa yeni bir deneme sun.'],
      ],
      takeaway:
        'Geciken yanıt ilk girişimle eşleşmeli. Aynı onay tekrar geldiğinde makbuz ve tahsilat sayısı değişmemeli.',
    },
  },
  'api-permissions': {
    en: {
      steps: [
        'Send the same search to both APIs',
        'Compare status and response shape',
        'Check what the old client displays',
      ],
      labels: ['Year entered', 'Expected response', 'What the reader sees'],
      rows: [
        ['1984', '200 · Array with one book', 'One matching title.'],
        ['1985', '200 · Empty array', 'No books found.'],
        ['19x4', '400 · Invalid year', 'Enter a four-digit year.'],
      ],
      takeaway:
        'A successful status alone cannot tell us whether the client can still read a list. A validation error should give the reader a way to fix the search.',
    },
    tr: {
      steps: [
        'Aynı aramayı iki API’de yap',
        'Durum kodunu ve yanıt biçimini karşılaştır',
        'Eski istemcide görünen sonucu kontrol et',
      ],
      labels: ['Girilen yıl', 'Beklenen yanıt', 'Okurun gördüğü'],
      rows: [
        ['1984', '200 · Tek kitaplık dizi', 'Aramayla eşleşen bir kitap.'],
        ['1985', '200 · Boş dizi', 'Kitap bulunamadı.'],
        ['19x4', '400 · Geçersiz yıl', 'Yılı dört rakamla girin.'],
      ],
      takeaway:
        'Başarılı durum kodu, istemcinin listeyi hâlâ okuyabildiğini göstermez. Doğrulama hatası, okura aramayı nasıl düzelteceğini anlatmalı.',
    },
  },
  'report-generation': {
    en: {
      steps: ['Check the reference list', 'Compare rows and totals', 'Inspect the printed page'],
      labels: ['Check', 'Example input', 'What to verify'],
      rows: [
        [
          'Data',
          'Two sessions with equal attendance',
          'Each session appears once with the right count.',
        ],
        [
          'Layout',
          'A long title at a page break',
          'The last row and the next heading are readable.',
        ],
        ['Barcode', 'A fictional session ID', 'The decoded value matches the original ID.'],
      ],
      takeaway:
        'Check the data and the rendered page independently. A correct total can hide a missing session.',
    },
    tr: {
      steps: [
        'Referans listeyi doğrula',
        'Satırları ve toplamı karşılaştır',
        'Basılı sayfayı incele',
      ],
      labels: ['Kontrol', 'Örnek girdi', 'Beklenen sonuç'],
      rows: [
        [
          'Veri',
          'Katılımcı sayıları eşit iki oturum',
          'Her oturum doğru sayıyla bir kez yer alır.',
        ],
        [
          'Sayfa düzeni',
          'Sayfa sonunda uzun bir başlık',
          'Son satır ve sonraki başlık okunabilir.',
        ],
        ['Barkod', 'Kurgusal bir oturum numarası', 'Okutulan değer ilk numarayla eşleşir.'],
      ],
      takeaway:
        'Veriyi ve sayfa düzenini ayrı ayrı denetlemek gerekir. Toplamın tutması eksik bir oturumu gizleyebilir.',
    },
  },
  'job-ownership': {
    en: {
      steps: [
        'A reads the available slots',
        'A pauses and its lease expires',
        'B takes over and saves a new list',
      ],
      labels: ['Event', 'Current owner', 'Expected result'],
      rows: [
        ['A reads the calendar', 'A', 'The morning slot is open.'],
        ['B takes over after a booking', 'B', 'B saves the updated list.'],
        ['A resumes with the old list', 'B', 'Reject the stale write.'],
      ],
      takeaway:
        'After A resumes, the booked slot must stay off the list of available appointments.',
    },
    tr: {
      steps: [
        'A boş saatleri okur',
        'A duraklar, sahiplik süresi dolar',
        'B devralır ve güncel listeyi yazar',
      ],
      labels: ['Olay', 'İşin sahibi', 'Beklenen sonuç'],
      rows: [
        ['A takvimi okur', 'A', 'Sabah için boş bir saat var.'],
        ['Randevu alınır, B işi devralır', 'B', 'B güncel listeyi kaydeder.'],
        ['A eski listeyle geri döner', 'B', 'A’nın yazma isteği reddedilir.'],
      ],
      takeaway:
        'A kaldığı yerden devam ettiğinde, alınan randevu yeniden boş saatler arasında görünmemeli.',
    },
  },
  'file-intake': {
    en: {
      steps: [
        'The upload is named receipt.pdf',
        'Its opening bytes indicate PNG',
        'Request a PDF export',
      ],
      labels: ['Application', 'Uploaded file', 'Expected result'],
      rows: [
        ['Authorized', 'Valid test PDF', 'Save the file and verify it on download.'],
        ['Authorized', 'PNG named receipt.pdf', 'Reject the format mismatch.'],
        ['No upload permission', 'Same valid PDF', 'Deny the upload.'],
      ],
      takeaway:
        'Changing the file can resolve a format mismatch. The application still needs permission to store it.',
    },
    tr: {
      steps: [
        'Dosyanın adı makbuz.pdf',
        'İlk baytlar PNG biçiminde',
        'PDF olarak dışa aktarılmasını iste',
      ],
      labels: ['Uygulama', 'Gönderilen dosya', 'Beklenen sonuç'],
      rows: [
        ['Yetkili', 'Geçerli örnek PDF', 'Kaydet, indirip içeriğini doğrula.'],
        ['Yetkili', 'makbuz.pdf adlı PNG', 'Biçim uyuşmazlığı nedeniyle reddet.'],
        ['Yükleme yetkisi yok', 'Aynı geçerli PDF', 'Yükleme isteğini reddet.'],
      ],
      takeaway:
        'Dosyayı doğru biçimde göndermek tür uyuşmazlığını giderebilir. Uygulamanın kayıt yetkisi ayrıca denetlenir.',
    },
  },
} satisfies Record<string, Record<Locale, Scenario>>

export type CaseId = keyof typeof scenarios
type Shortcut = { href: string; en: string; tr: string }
export const shortcuts: Partial<Record<CaseId, Shortcut>> = {
  'payment-timeouts': {
    href: '#payment-flow',
    en: 'Trace a payment',
    tr: 'Ödemeyi adım adım izle',
  },
  'job-ownership': { href: '#postgres', en: 'PostgreSQL experiment', tr: 'PostgreSQL deneyi' },
  'portal-modernization': { href: '#portal-lab', en: 'Try the portal', tr: 'Portalı dene' },
  'api-permissions': { href: '#decision', en: 'Migration decision', tr: 'Geçiş kararı' },
  'report-generation': { href: '#decision', en: 'Explore the services', tr: 'Servisleri incele' },
}
const professionalReading = {
  umurbey: 'job-ownership',
  'minio-fileserver': 'file-intake',
  'reportserver-v2': 'report-generation',
} satisfies Record<string, CaseId>

export type ProfessionalProject = keyof typeof professionalReading

export function isProfessionalProject(id: string): id is ProfessionalProject {
  return Object.hasOwn(professionalReading, id)
}

export const projectReading: Readonly<Partial<Record<string, CaseId>>> = {
  ...professionalReading,
  inkstone: 'payment-timeouts',
  questpdf: 'report-generation',
  'campaign-archive': 'job-ownership',
}

export function isProfessionalCase(id: string): id is CaseId {
  return Object.hasOwn(scenarios, id)
}

export function scenarioFor(id: CaseId, locale: Locale): Scenario {
  return scenarios[id][locale]
}
