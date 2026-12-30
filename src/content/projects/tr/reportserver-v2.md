---
projectId: reportserver-v2
locale: tr
slug: reportserver-v2
status: published
order: 3
title: ReportServer V2
category: Belge ve rapor üretimi
summary: Word şablonlarını Linux üzerinde PDF’ye dönüştüren ortak .NET servisini geliştirdim. Barkod, karekod ve hassas alanların maskelenmesi üzerinde çalıştım.
resumeSummary: Linux üzerinde Word şablonlarından barkodlu ve karekodlu PDF raporları ürettim.
tech: [C#, ASP.NET Core, Word, PDF, Linux]
---

## Tek şablondan farklı raporlar

Kısa bir adla tek sayfaya sığan form, uzun bir adla ikinci sayfaya taşabilir.
ReportServer V2’de Word şablonuna verinin yerleştirilmesinden kullanıcının
açıp yazdırdığı PDF’ye kadar belge üretiminin farklı adımlarında çalıştım.

## Sayfa düzenini tek yerde yönetmek

Word şablonlarını doldurup PDF üreten ortak .NET servisini geliştirdim.
Barkod ve karekod üretimini ekledim, hassas alanların maskelenmesi üzerinde
çalıştım. Şablon sayesinde sayfa düzeni değiştiğinde her uygulamada raporu
yeniden çizmek gerekmiyor. Bunun karşılığında tek bir şablon değişikliğinin
birden fazla uygulamadaki çıktıyı etkileyebileceğini hesaba katmak gerekiyor.

1. Word şablonunu doldur
2. Metni ve kodları yerleştir
3. PDF’yi üret

## Aynı şablon Linux ortamında

Linux konteynerlerinde belgeyi oluşturan yerel kütüphanelerin bağımlılıklarını
inceledim. Farklı bir yazı tipi satır sonunu değiştirebilir, bir kaydı sonraki
sayfaya itebilir veya barkoda ayrılan alanı daraltabilir. Bir değişikliği
sınarken iki ortamda aynı girdiyi kullanır, sayfaların son satırlarını,
Türkçe karakterleri ve kodlardan okunan değerleri karşılaştırırdım.

## PDF açılıyor, peki doğru belge mi?

Aşağıdaki örnekte önce basılı belge numarasıyla karekoddan okunan değeri
karşılaştırıyorum. Sonra ikisini de kaynaktaki numarayla kontrol ediyorum.
Birbiriyle eşleşen iki değer de başka bir belgeye ait olabilir. Bu kontrol,
basılı sayfanın fiziksel bir okuyucuda ne kadar iyi okunabildiğini ölçmez.

## Belgeyi üretmek ve teslim etmek

Rapor üretimini dosya saklama işinden ayırdım. Kullanıcı raporu indiremiyorsa
iki ayrı sorunun peşine düşebilirim. Beklenen belge üretildi mi? Üretildiyse
aynı dosya depoya ulaştı mı? İlgili vakadaki örnek PDF’lerde ise yalnızca
toplamları kontrol ederek fark edemeyeceğiniz bir satır hatasını gösteriyorum.
