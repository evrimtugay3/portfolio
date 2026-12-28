import type { Locale } from '../lib/content'

export function paymentFlow(locale: Locale) {
  const t = (en: string, tr: string) => (locale === 'en' ? en : tr)
  const actors = {
    client: [t('Portal', 'Portal'), t('Bill view', 'Borç ekranı')],
    service: [t('Service', 'Servis'), t('Attempt log', 'İşlem kaydı')],
    provider: [t('Provider', 'Sağlayıcı'), t('Charge record', 'Tahsilat kaydı')],
  } as const
  const outcomes = {
    confirmed: t('Confirmed', 'Onay'),
    review: t('Reconciliation', 'Mutabakat'),
    declined: t('Final decline', 'Kesin ret'),
    cancel: t('Cancellation', 'İptal'),
  }
  type Path = keyof typeof outcomes
  type Actor = keyof typeof actors
  const step = (
    from: Actor,
    to: Actor,
    message: string,
    detail: string,
    state: string,
    paths?: Path[],
    lost = false,
  ) => ({ from, to, message, detail, state, paths, lost })

  const pending = t('P1 pending', 'P1 beklemede')
  const paid = t('P1 paid', 'P1 ödendi')
  const cancelling = t('P1 paid · C1 pending', 'P1 ödendi · C1 beklemede')
  const steps = [
    step(
      'client',
      'service',
      t('Pay bill', 'Borcunu öde'),
      t(
        'The portal sends the bill ID. In one transaction the service reserves the only open attempt for this bill and saves its reference, P1.',
        'Portal borç numarasını iletir. Servis tek bir veritabanı işleminde bu borç için bir ödeme girişimi açar ve P1 referansını kaydeder.',
      ),
      pending,
    ),
    step(
      'service',
      'provider',
      t('Charge P1', 'P1 tahsilatı'),
      t(
        'The service sends one charge request. Replaying it with the same key would require a provider guarantee of idempotency that still covers this request.',
        'Servis tek bir tahsilat isteği gönderir. Aynı isteği aynı anahtarla yinelemek için sağlayıcının idempotans garantisi hâlâ geçerli olmalı.',
      ),
      pending,
    ),
    step(
      'provider',
      'service',
      t('No reply', 'Yanıt yok'),
      t(
        'The service times out. The provider may already have collected the money. The portal shows “Checking payment”.',
        'Servis zamanında yanıt alamaz. Sağlayıcı parayı tahsil etmiş olabilir. Portalda “Ödemeniz kontrol ediliyor” mesajı görünür.',
      ),
      pending,
      undefined,
      true,
    ),
    step(
      'client',
      'service',
      t('Pay again', 'Tekrar tıkla'),
      t(
        'The second click finds P1 by bill ID. The service returns its pending status and sends no second charge request.',
        'İkinci tıklamada servis borç numarasıyla P1 kaydını bulur. İşlemin beklemede olduğunu bildirir ve ikinci bir tahsilat isteği göndermez.',
      ),
      pending,
    ),
    step(
      'service',
      'provider',
      t('Check P1', 'P1 sorgusu'),
      t(
        'The service asks the provider to look up the original reference. This request only reads the status.',
        'Servis ilk işlemin referansıyla sağlayıcıya başvurur. Bu istek yalnızca P1’in durumunu sorgular.',
      ),
      pending,
    ),
    step(
      'provider',
      'service',
      t('Paid', 'Ödendi'),
      t(
        'The provider confirms collection. The service marks P1 paid only if it is still pending. A duplicate confirmation cannot create a second receipt.',
        'Sağlayıcı tahsilatı doğrular. Servis yalnızca beklemedeki P1 kaydını “ödendi” olarak günceller. Aynı onay tekrar gelirse ikinci makbuz oluşmaz.',
      ),
      paid,
      ['confirmed', 'cancel'],
    ),
    step(
      'service',
      'client',
      t('Receipt', 'Makbuz'),
      t(
        'The portal shows the receipt for P1. Reopening the bill retrieves the same receipt.',
        'Portal P1 işleminin makbuzunu gösterir. Kullanıcı borç ekranını tekrar açtığında aynı makbuza ulaşır.',
      ),
      paid,
      ['confirmed'],
    ),
    step(
      'provider',
      'service',
      t('Unknown', 'Belirsiz'),
      t(
        'The last scheduled inquiry is inconclusive. The service stops automatic checks and flags P1 for reconciliation.',
        'Son planlı sorguda da sonuç belirsizdir. Servis otomatik sorguları durdurur ve P1’i mutabakat için işaretler.',
      ),
      pending,
      ['review'],
    ),
    step(
      'service',
      'client',
      t('Checking', 'İncelemede'),
      t(
        'The customer still sees “Checking payment”. A reviewer must match P1 against the provider’s records before resolving it. A fresh payment stays blocked.',
        'Ekranda hâlâ “Ödemeniz kontrol ediliyor” yazar. Görevli P1’i sağlayıcının kayıtlarıyla karşılaştırıp sonucu doğrulayana kadar yeni ödeme yapılamaz.',
      ),
      pending,
      ['review'],
    ),
    step(
      'provider',
      'service',
      t('Declined', 'Kesin ret'),
      t(
        'The provider confirms a final decline. The service closes P1 and checks whether the bill is still payable.',
        'Sağlayıcı kesin ret bildirir. Servis P1’i kapatır ve borcun hâlâ ödenebilir olup olmadığını kontrol eder.',
      ),
      t('P1 declined', 'P1 reddedildi'),
      ['declined'],
    ),
    step(
      'service',
      'client',
      t('Retry option', 'Yeni deneme'),
      t(
        'This bill is still payable. The portal offers another attempt. Only a new click will create P2 with a fresh reference.',
        'Bu borç hâlâ ödenebilir. Portal yeniden ödeme seçeneğini gösterir. Ancak kullanıcı tekrar tıklarsa P2 referansıyla yeni bir girişim açılır.',
      ),
      t('P1 declined', 'P1 reddedildi'),
      ['declined'],
    ),
    step(
      'client',
      'service',
      t('Cancel P1', 'P1’i iptal et'),
      t(
        'After seeing the receipt the customer requests cancellation. This example assumes the provider allows it. The service links a new cancellation record, C1, to P1.',
        'Makbuzu gören kullanıcı iptal ister. Bu örnekte sağlayıcının iptale izin verdiğini varsayıyoruz. Servis C1 iptal kaydını P1 ile ilişkilendirir.',
      ),
      cancelling,
      ['cancel'],
    ),
    step(
      'service',
      'provider',
      t('Send C1', 'C1 talebi'),
      t(
        'The service sends C1 with the original payment reference. Sending the request leaves the confirmed payment intact.',
        'Servis C1 talebini ilk ödemenin referansıyla gönderir. Talebi göndermek, onaylanmış ödemenin durumunu değiştirmez.',
      ),
      cancelling,
      ['cancel'],
    ),
    step(
      'provider',
      'service',
      t('No reply', 'Yanıt yok'),
      t(
        'The cancellation also times out. The service keeps C1 pending until the provider confirms its outcome. The portal still shows the original payment and a separate cancellation request.',
        'İptal isteği de zaman aşımına uğrar. Sağlayıcı sonucu doğrulayana kadar C1 beklemede kalır. Portal ilk ödemeyi ve iptal talebini ayrı ayrı gösterir.',
      ),
      cancelling,
      ['cancel'],
      true,
    ),
  ]
  return {
    actors,
    outcomes,
    steps,
    title: t('Follow a single payment', 'Bir ödemenin izini sürün'),
    scope: t(
      'This independent model uses fictional records. It sends no requests to a payment provider.',
      'Bu bağımsız modeldeki kayıtlar kurgusaldır. Ödeme sağlayıcısına istek gönderilmez.',
    ),
    branch: t('What happens after the inquiry?', 'Sorgudan sonra ne olur?'),
    diagram: t('Message sequence', 'Mesaj sırası'),
    state: t('Service record', 'Servis kaydı'),
    next: t('Next step', 'Sonraki adım'),
    previous: t('Previous step', 'Önceki adım'),
    step: t('Step', 'Adım'),
  }
}
