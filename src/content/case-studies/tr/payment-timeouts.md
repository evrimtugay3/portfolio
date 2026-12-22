---
caseId: payment-timeouts
locale: tr
slug: odeme-zaman-asimi
status: published
order: 1
title: Ödeme gerçekleşti mi?
category: Ödeme entegrasyonu
summary: Ödeme isteği zaman aşımına uğradı. Kullanıcıya yeniden ödeme seçeneği mi sunmalı, yoksa ilk işlemin sonucunu mu sorgulamalıyız?
tech: [ASP.NET Core, PostgreSQL, REST, SOAP]
---

## Yanıt gelmediğinde

Kullanıcı bir borcu ödemek için düğmeye basıyor. Bekleme süresi doluyor.
İstek sağlayıcıya hiç ulaşmamış olabilir. Sağlayıcı ödemeyi almış, yanıt
dönüş yolunda kaybolmuş da olabilir. Kullanıcının gördüğü ekran aynı.
İkinci durumda yeni bir ödeme talebi aynı borcun iki kez tahsil edilmesine
yol açabilir.

## Benim katkım

Borç oluşturma, ödeme, işlem sorgulama ve iptal süreçleri için .NET 9
ile bir entegrasyon servisi geliştirdim. REST ve SOAP entegrasyonlarında
işlemleri takip etme ve yinelenen isteklerde mükerrer tahsilat riskini
azaltma üzerine çalıştım. En zor kararlardan biri, sağlayıcıdan kesin
sonuç alınamadığında çağrıyı yapan uygulamaya hangi yanıtı vereceğimizdi.

## Yeniden deneme için önerim

İki ayrı borcun tutarı aynı olabilir. Her borcu kendi kimliğiyle izler ve
aynı borç için yalnızca bir ödemenin beklemede olmasına izin verirdim.
Sağlayıcıya istek göndermeden önce ödeme girişimini ve referansını tek
bir veritabanı işleminde kaydederdim. Kullanıcı tekrar düğmeye bastığında
bekleyen işlemin durumunu görürdü. Sağlayıcı idempotans anahtarıyla
tekrarı açıkça destekliyorsa aynı isteği yalnızca belirttiği süre içinde,
ilk anahtarı koruyarak yinelerdim.

## Kullanıcı ne görür?

Zaman aşımında “Ödemeniz kontrol ediliyor” mesajını gösterir, ilk işlemin
referansıyla durum sorgusu yapardım. Onay gelirse makbuzu gösterirdim.
Kesin ret durumunda yeni bir denemeye izin verilebilir. Sınırlı sayıda
sorgudan sonra sonuç hâlâ belirsizse işlemi beklemede tutar ve mutabakat
için işaretlerdim. Kullanıcı biraz bekler ama yeniden ödeme yapıp
yapmayacağına karar vermek zorunda kalmadan sayfadan ayrılabilir.

## Yerel testte ikinci tıklama

Portföy için bellekte çalışan küçük bir SQLite örneği hazırladım. Benzersiz
indeks, aynı borç için bekleyen veya onaylanan tek bir ödeme girişimine
izin verdi. İlk yanıt kaybolduğunda ikinci tıklama modelde yeni bir gönderim
oluşturmadı. Sorguyla ödeme onaylandıktan sonra gecikmiş yanıt hiçbir
satırı değiştirmedi. Ayrı bir borçta kesin ret sonrası yeni deneme yapılabildi.

## Sağlayıcıyla nasıl sınardım?

Test ortamındaki sağlayıcının tahsilatı kaydedip yanıtı bekletmesini
sağlardım. Aynı ödeme isteğini tekrar gönderir, durum sorgusuna onay
geldikten sonra gecikmiş ilk yanıtı iletirdim. Sağlayıcının kayıtlarında
tek tahsilat görünmeli. Kullanıcı borç ekranını yeniden açtığında ilk
işlemin makbuzuna ulaşabilmeli.
