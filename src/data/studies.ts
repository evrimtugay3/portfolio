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
        'Check permission for the operation',
        'Limit the query to permitted records',
        'Return only the allowed fields',
      ],
      labels: ['Caller', 'Request', 'Expected response'],
      rows: [
        ['Citizen', 'Status of own application', 'Return the current status.'],
        [
          'Same citizen',
          'Status of another person’s application',
          'Deny access without disclosing any details.',
        ],
        [
          'Assigned reviewer',
          'Review an assigned case',
          'Return only the fields required for review.',
        ],
      ],
      takeaway:
        'The first two requests ask for the same operation. Changing the application number changes which record the service must authorize.',
    },
    tr: {
      steps: [
        'İşlem yetkisini denetle',
        'Sorguyu izin verilen kayıtlarla sınırla',
        'Yalnızca izin verilen alanları döndür',
      ],
      labels: ['İsteyen', 'Talep', 'Beklenen yanıt'],
      rows: [
        ['Vatandaş', 'Kendi başvurusunun durumu', 'Güncel durumu döndür.'],
        ['Aynı vatandaş', 'Başka birinin başvuru durumu', 'Bilgi paylaşmadan erişimi reddet.'],
        [
          'Görevli uzman',
          'Atandığı dosyayı inceleme',
          'Yalnızca inceleme için gereken alanları döndür.',
        ],
      ],
      takeaway:
        'İlk iki istekte kişi ve işlem aynı. Başvuru numarası değiştiğinde yeni kayıt için de erişim yetkisi denetlenmeli.',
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
