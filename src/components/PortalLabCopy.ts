import type { Locale } from '../lib/content'

const english = {
  heading: 'What should stay on screen?',
  scope: 'This simulation runs in your browser with four fictional applications.',
  fallback:
    'After you open application #2 and return to the list, “All” stays selected. Page two still shows #2 and #1.',
  list: 'Application history',
  guide: 'Open a record and return to the list. Then change the filter.',
  filter: 'Application status',
  all: 'All',
  review: 'In review',
  received: 'Received',
  records: {
    1: 'Sign permit',
    2: 'Market stall permit',
    4: 'Address change',
    5: 'License renewal',
  },
  reviewing: 'A reviewer is checking your documents. You can track the decision here.',
  waiting: 'Your application is in the queue. You can use this number to track it.',
  page: 'Page',
  previous: 'Previous page',
  next: 'Next page',
  back: 'Back to list',
  race: 'What if the first reply arrives last?',
  setup:
    'The portal asks for page two of all applications (A), then immediately requests those in review (B).',
  run: 'Delay A’s reply',
  running: 'Waiting for A…',
  replay: 'Run again',
  reset: 'Reset',
  first: 'First request',
  second: 'Second request',
  pending: 'Waiting',
  accepted: 'Arrived first · Applied',
  ignored: 'Arrived last · Ignored',
  progress: 'B returned #5 and #2. A is still pending.',
  result:
    'A returned #2 and #1. Only the latest request can update the list, so B’s results stay on screen (#5 and #2).',
}

export const portalCopy = {
  en: english,
  tr: {
    heading: 'Ekranda hangi kayıtlar kalmalı?',
    scope: 'Bu simülasyon tarayıcınızda dört kurgusal başvuruyla çalışır.',
    fallback:
      'İkinci sayfadaki #2 numaralı başvurunun ayrıntısından listeye dönünce “Tümü” filtresi seçili kalır. İkinci sayfada yine #2 ve #1 görünür.',
    list: 'Başvuru geçmişi',
    guide: 'Bir kaydı açıp listeye dönün. Ardından filtreyi değiştirin.',
    filter: 'Başvuru durumu',
    all: 'Tümü',
    review: 'İncelemede',
    received: 'Alındı',
    records: {
      1: 'Tabela izni',
      2: 'Pazar yeri izni',
      4: 'Adres değişikliği',
      5: 'Ruhsat yenileme',
    },
    reviewing: 'Görevli belgelerinizi inceliyor. Sonucu buradan takip edebilirsiniz.',
    waiting: 'Başvurunuz sıraya alındı. Bu numarayla durumunu takip edebilirsiniz.',
    page: 'Sayfa',
    previous: 'Önceki sayfa',
    next: 'Sonraki sayfa',
    back: 'Listeye dön',
    race: 'İlk yanıt gecikirse ne olur?',
    setup:
      'Portal önce tüm başvuruların ikinci sayfasını (A), hemen ardından incelemedeki başvuruları (B) ister.',
    run: 'A yanıtını geciktir',
    running: 'A bekleniyor…',
    replay: 'Yeniden dene',
    reset: 'Sıfırla',
    first: 'İlk istek',
    second: 'İkinci istek',
    pending: 'Bekleniyor',
    accepted: 'Önce geldi · Uygulandı',
    ignored: 'Sonra geldi · Atlandı',
    progress: 'B yanıtıyla #5 ve #2 geldi. A henüz yanıt vermedi.',
    result:
      'A yanıtıyla #2 ve #1 geldi. Listeyi yalnızca son istek güncelleyebildiği için ekranda B’nin getirdiği #5 ve #2 kaldı.',
  },
} satisfies Record<Locale, typeof english>
