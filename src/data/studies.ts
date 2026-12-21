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
  'payment-timeouts': {
    en: {
      steps: [
        'Send a payment request',
        'No reply before the timeout',
        'Check the original transaction',
      ],
      labels: ['Inquiry result', 'What the user sees', 'Next action'],
      rows: [
        ['Payment confirmed', 'Payment received', 'Show the original receipt.'],
        ['Still unknown', 'Checking payment', 'Keep the reference for follow-up.'],
        ['Definitively declined', 'Payment declined', 'Offer a new attempt if allowed.'],
      ],
      takeaway:
        'A late reply belongs to the original payment. The test should also check the final receipt against that reference.',
    },
    tr: {
      steps: ['Ödeme talebini gönder', 'Süre doldu, yanıt gelmedi', 'İlk işlemin durumunu sorgula'],
      labels: ['Sorgu sonucu', 'Ekrandaki mesaj', 'Sonraki adım'],
      rows: [
        ['Ödeme onaylandı', 'Ödeme alındı', 'İlk işlemin makbuzunu göster.'],
        ['Sonuç belirsiz', 'Ödemeniz kontrol ediliyor', 'Takip için aynı referansı sakla.'],
        ['Kesin ret', 'Ödeme reddedildi', 'İzin veriliyorsa yeniden deneme seçeneği sun.'],
      ],
      takeaway:
        'Geciken yanıt ilk ödemeye aittir. Testte makbuzun aynı referansa bağlı olduğunu da kontrol ederdim.',
    },
  },
  'api-permissions': {
    en: {
      steps: [
        'Reception requests a record',
        'The operation changes to “details”',
        'Check permission for that operation',
      ],
      labels: ['Caller', 'Requested operation', 'Expected response'],
      rows: [
        ['Reception', 'Read status', 'Return the application status.'],
        ['Reception', 'Read details', 'Deny access to the full record.'],
        ['Reviewer', 'Read details', 'Return the fields allowed for review.'],
      ],
      takeaway:
        'The first two requests have the same caller and application number. Only the operation changes.',
    },
    tr: {
      steps: [
        'Danışma başvuruya erişir',
        'İşlem “ayrıntı” olarak değişir',
        'İlgili işlem için yetki denetlenir',
      ],
      labels: ['İsteyen', 'İşlem', 'Beklenen yanıt'],
      rows: [
        ['Danışma', 'Durumu sorgula', 'Başvuru durumunu döndür.'],
        ['Danışma', 'Ayrıntıları getir', 'Dosya ayrıntılarına erişimi reddet.'],
        ['Uzman', 'Ayrıntıları getir', 'İnceleme yetkisinin kapsadığı alanları döndür.'],
      ],
      takeaway:
        'İlk iki istekte başvuru numarası ve isteği yapan taraf aynı. Yalnızca istenen işlem değişiyor.',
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
export const projectReading: Readonly<Partial<Record<string, CaseId>>> = {
  inkstone: 'payment-timeouts',
  questpdf: 'file-intake',
  'campaign-archive': 'job-ownership',
}

export function isProfessionalCase(id: string): id is CaseId {
  return Object.hasOwn(scenarios, id)
}

export function scenarioFor(id: CaseId, locale: Locale): Scenario {
  return scenarios[id][locale]
}
