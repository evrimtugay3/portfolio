---
projectId: questpdf
locale: tr
slug: questpdf-servisi
status: published
order: 2
title: QuestPDF Service
category: Belge üretimi
summary: Bu .NET API’si, JSON ile gelen metin ve tabloları baskıya hazır PDF belgelerine dönüştürür. Farklı uygulamalar aynı sayfa düzenini kullanabilir.
tech: ['C#', ASP.NET Core, QuestPDF, Docker]
---

## Üretim kapasitesi dolduğunda ne olur?

Vardiya sonunda birkaç kişinin aynı anda rapor ekranından PDF istediğini düşünün. Her raporda kısa bir giriş metni ve uzun bir tablo var. QuestPDF Service her istekte belgenin tamamını bellekte oluşturuyor. Aynı anda üretilebilecek belge sayısı üst sınıra ulaştığında API, çağrıyı yapan uygulamadan daha sonra yeniden denemesini istiyor.

1. JSON isteğini oku
2. Metni ve tabloları doğrula
3. PDF’yi bellekte oluştur

## Raporu kim isteyebilir?

Bu bağımsız proje, farklı uygulamalarda çalışan geliştiricilere yapılandırılmış belgeleri yazdırmak için ortak bir yol sunuyor. ASP.NET Core API’si isteği gönderen uygulamanın kimliğini doğruluyor. Ekran başındaki kişinin hangi raporlara erişebileceğine o uygulama karar veriyor.

## Ortak sayfa düzeni

Uygulama metin bloklarını, tabloları ve bölüm seçeneklerini JSON biçiminde gönderiyor. Servis, QuestPDF sayfa düzenini oluşturmaya başlamadan önce içerik sınırlarını denetliyor. Yazı tiplerinin uygulamayla birlikte paketlenmesi, sunucuda kurulu yazı tiplerine bağımlılığı azaltıyor. Yeni bir sayfa düzeni seçeneği eklemek için ortak serviste değişiklik yapmak gerekiyor.

## İsteği kim tekrarlıyor?

İşlem başarılı olduğunda uygulama aynı isteğin yanıtında PDF dosyasını alıyor. Böylece serviste bir arka plan kuyruğu veya belge arşivi yönetmek gerekmiyor. İsteği gönderen uygulama, denemeler arasındaki bekleme süresini belirliyor. Otomatik denemeleri ne zaman durdurup kullanıcıya yeniden deneme seçeneği sunacağına da kendisi karar veriyor.

## Hangi kontroller yapıldı?

İncelenen sürümün GitHub Actions iş akışı başarıyla tamamlandı. Temel işlev testleri yanıt türünü, PDF dosyasının ilk baytlarını, geçersiz girdileri ve istemci yetkisini denetliyor. Sayfa geçişleri ile Türkçe karakterlerin görünümü için örnek bir rapor üzerinde görsel kontrol gerekiyor.

## En yüksek bellek kullanımı

Servis çıktı boyutunu PDF oluştuktan sonra kontrol ediyor. Son aşamada reddedilen belgeler de sayfalar hazırlanırken bellek tüketebiliyor. Planlanan yük testinde birden fazla istemci aynı anda uzun tablolar içeren raporlar isteyecek. Boyut sınırını aşan istekler de deneye katılarak en yüksek bellek kullanımı ölçülecek.
