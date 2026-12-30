---
projectId: inkstone
locale: tr
slug: inkstone-wenlark
status: published
order: 4
resumeSummary: Çevrimdışı Android not defterinde yanıt kaybından sonra eşitlemeyi sınadım.
title: Inkstone & Wenlark
category: Dil öğrenimi
summary: Mandarin Çincesi öğrenenler Inkstone ile tarayıcıda alıştırma yapabilir. Wenlark ile Android’de çevrimdışı çalışıp not alabilirler.
tech: [React, TypeScript, IndexedDB, Android]
---

## Yanıt telefona ulaşmazsa ne olur?

Trende Mandarin Çincesi çalışan bir öğrenci defterine bir kelimenin okunuşunu yazıyor. Sunucu değişikliği kaydettiği sırada telefonun bağlantısı kopuyor. Wenlark hâlâ onay bekliyor. Bağlantı geri gelince telefon aynı değişikliği yeniden gönderiyor. Sunucuda daha yeni bir sürüm olduğu için çakışma çıkıyor. Peki bu yeni sürüm ilk gönderimden mi, başka bir cihazdaki düzenlemeden mi kaynaklandı?

1. Değişikliği cihaza kaydet
2. Yeniden gönder
3. Sunucudaki kopyayla karşılaştır

## Tarayıcıda ve telefonda çalışma

İki uygulama da ders ekranlarında React ve TypeScript kullanıyor. Tarayıcıda çalışan Inkstone, her profilin ilerlemesini bir Python servisi aracılığıyla SQLite’ta saklıyor. Öğrenci ders içeriğini çevrimdışı kullanmak üzere indirebiliyor. Android’de Wenlark dersleri uygulamayla birlikte sunuyor. Öğrenci isterse defterini PostgreSQL kullanan ayrı bir .NET servisi üzerinden eşitleyebiliyor.

## İlk kaydı doğrulamak

Wenlark defteri, bekleyen değişiklik bilgisini ve son onaylanan sürümü IndexedDB’ye tek kayıt olarak yazıyor. Bir çakışma çıktığında uygulama sunucudaki kopyayı okuyor. Önceki kaydı onaylaması için hem sürüm numarasının beklenen değerde olması hem de içeriğin gönderilen kopyayla eşleşmesi gerekiyor. Hangi değişikliğin kaydedildiğini anlamak için tek başına sürüm numarası yeterli olmuyor.

## Kopyalar farklıysa

Defterin tamamı tek bir sürüm numarası taşıyor. Aynı hesaba bağlı iki cihazda farklı notlar düzenlendiğinde bile çakışma çıkabiliyor. Bu durumda hangi kopyayı kullanacağına öğrenci karar veriyor. Sunucudaki kopyaya geçmeden önce cihazındaki notları dışa aktarabiliyor.

## Kurtarma adımını sınamak

Yerelde çalıştırılan seçili Node.js testleri geçti. Inkstone’da yarım kalan içerik güncellemeleri ve profillerin birbirinden ayrı tutulması, Wenlark’ta ise yanıt kaybolduktan sonra kaydın yeniden denenmesi sınandı. Sıradaki test için iki telefon gerekiyor. Biri çevrimdışıyken her telefonda farklı bir not düzenlenecek. Bağlantı geri geldiğinde dışa aktarılan dosyada çevrimdışı yazılan notun korunup korunmadığı kontrol edilecek.
