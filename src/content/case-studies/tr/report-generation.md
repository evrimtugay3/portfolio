---
caseId: report-generation
locale: tr
slug: rapor-uretimi
status: published
order: 5
title: PDF açılıyor. Rapor doğru mu?
category: Raporlama ve belge üretimi
summary: Atölyenin katılım raporunda hem satır sayısı hem toplam doğru. Yine de bir oturum eksik. Rapor üreten servisi yenilerken bunu nasıl yakalarız?
tech: [.NET, Word, PDF, Linux]
---

## Geliştirdiğim servisler

Linux üzerinde Word belgelerini işleyen, PDF çıktısı hazırlayan, karekod
ve barkod üreten ortak .NET servisleri geliştirdim. Hassas alanların
maskelenmesi üzerinde de çalıştım. Rapor üreten bir servisteki değişikliği
nasıl değerlendireceğimi anlatmak için kurgusal bir atölye örneği hazırladım.

## Toplam neden tutuyor?

Atölyeyi düzenleyen kişi, her oturuma kaç kişinin katıldığını görmek
istiyor. Sabah ve akşam oturumlarına eşit sayıda kişi katılmış. Akşam
satırı yerine sabah oturumu ikinci kez yazılırsa hem satır sayısı hem de
genel toplam doğru çıkar. Raporu okuyan kişi ise akşam oturumunun hiç
yapılmadığını düşünebilir.

## Neleri karşılaştırırdım?

Önce elle doğruladığım kısa bir liste hazırlardım. Rapordan okuduğum
oturum numaralarını, katılımcı sayılarını ve her satırın kaç kez geçtiğini
bu listeyle karşılaştırırdım. Yalnızca benzersiz numaralara bakmak bazı
tekrarları gizleyebilir. Belgede yer almaması gereken alanları da
çıkarılan metinde arardım.

## Metnin doğru olması yeterli mi?

Uzun bir başlık son satırı yazdırılabilir alanın dışına itebilir. O satır
PDF’den okunan metinde hâlâ vardır. Türkçe karakterler içeren, ikinci
sayfaya taşan bir örnek hazırlayıp son satıra, tekrarlanan başlığa ve
barkodun çevresindeki boşluğa bakardım. Barkodun değerini de ayrıca
okutup denetlerdim.

## Yeni sürüme ne zaman geçerdim?

Bir başlığın iki satıra taşması sorun yaratmayabilir. Eksik oturum ise
raporun anlamını değiştirir. İçerik uyuşmazlığında geçişi durdurur,
görsel farkları aynı yazı tipleriyle yeniden incelerdim. Aşağıdaki
karşılaştırma bellekteki örnek satırlarla sınırlı. PDF üretimini sınamıyor.
