import type { Locale } from '../lib/content'
import type { Scenario } from '../lib/rehearsal'

interface PreviewText {
  title: [string, string]
  label: string
  lead: string
  action: string
  explanation: string
  heading: string
  note: string
  options: Record<Scenario, string>
  checks: [string, string, string]
  feedback: Record<Scenario, string>
}

export const preview = {
  en: {
    title: ['A healthy server.', 'A missing page.'],
    label: 'Portfolio project · Release engineering',
    lead: 'A server can pass a health check while the Turkish version of an article is missing. How could we catch that before release?',
    action: 'Try the simulation',
    explanation:
      'The health endpoint can respond without reading a single page. Open both language versions and check the language of each article, even when both return 200.',
    heading: 'Release rehearsal',
    note: 'Pick a scenario to compare expected responses. This simulation runs locally and sends no requests.',
    options: {
      complete: 'Both pages ready',
      missing: 'Missing file',
      wrongLanguage: 'Wrong language',
    },
    checks: ['Health check', 'English page', 'Turkish page'],
    feedback: {
      complete: 'Both pages match their expected language. Continue to the next check.',
      missing:
        'Keep the current release. The Turkish page is missing even though the server responds.',
      wrongLanguage:
        'Keep the current release. The Turkish URL returns 200 but serves the English article.',
    },
  },
  tr: {
    title: ['Sunucu çalışıyor.', 'Sayfa kayıp.'],
    label: 'Portföy projesi · Yayın süreci',
    lead: 'Sağlık kontrolü başarılı olsa bile bir yazının Türkçe sürümü eksik kalabilir. Bunu yayından önce nasıl yakalarız?',
    action: 'Simülasyonu dene',
    explanation:
      'Sunucu tek bir sayfa bile okumadan sağlık kontrolüne yanıt verebilir. Her iki adres de 200 dönse bile yazının iki sürümünü açıp her birinin dilini kontrol etmek gerekir.',
    heading: 'Yayın provası',
    note: 'Beklenen yanıtları karşılaştırmak için bir senaryo seç. Bu simülasyon yerel olarak çalışır ve sunucuya istek göndermez.',
    options: {
      complete: 'İki sayfa da hazır',
      missing: 'Eksik dosya',
      wrongLanguage: 'Yanlış dil',
    },
    checks: ['Sağlık kontrolü', 'İngilizce sayfa', 'Türkçe sayfa'],
    feedback: {
      complete: 'İki sayfa da beklenen dilde. Bir sonraki kontrole geçilebilir.',
      missing: 'Mevcut sürüm yayında kalsın. Sunucu yanıt veriyor ama Türkçe sayfa eksik.',
      wrongLanguage: 'Mevcut sürüm yayında kalsın. Türkçe adres 200 dönüyor ama yazı İngilizce.',
    },
  },
} satisfies Record<Locale, PreviewText>

export type SimulationText = Pick<PreviewText, 'heading' | 'options' | 'checks' | 'feedback'>
