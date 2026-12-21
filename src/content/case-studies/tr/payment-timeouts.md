---
caseId: payment-timeouts
locale: tr
slug: odeme-zaman-asimi
status: published
order: 1
title: Ödeme gerçekleşti mi?
category: Ödeme entegrasyonu
summary: Ödeme sağlayıcısından beklenen yanıt gelmedi. Yeniden ödeme yapmak üzere olan kullanıcıya hangi bilgiyi güvenle gösterebiliriz?
tech: [ASP.NET Core, PostgreSQL, REST, SOAP]
---

## Tek tıklama, iki olasılık

Kullanıcı ödeme düğmesine basıyor. Uygulama yanıt beklerken süre doluyor.
İstek, sağlayıcı işlemi başlatmadan önce kesilmiş olabilir. Sağlayıcı
ödemeyi almış, yanıt dönüş yolunda kaybolmuş da olabilir. Kullanıcı her
iki durumda da onay bekliyor. İkinci durumda “Tekrar öde” düğmesine basarsa
aynı borç için iki kez ödeme riski var.

## Benim katkım

Borç oluşturma, ödeme, işlem sorgulama ve iptal süreçleri için bir .NET
entegrasyon servisi geliştirdim. REST ve SOAP entegrasyonlarında işlem takibi
ve yinelenen isteklerin ikinci bir tahsilata yol açmasını önleme üzerinde
çalıştım. Özellikle dış servisten kesin bir sonuç alınamadığında, tekrarlanan
isteğin ilk ödemeyle ilişkisini korumak gerekiyordu.

## Hangi istek tekrar sayılır?

Aynı tutarda iki ödeme düşünelim. Kullanıcı iki ayrı borcu kapatıyor olabilir.
Yalnızca tutarı karşılaştırırsak geçerli bir ikinci ödemeyi engelleyebiliriz.
Bu örnekte her ödemeye ayrı bir referans veriyorum. Aynı ödeme yeniden
denendiğinde referansı koruyorum. Böylece önceki işlemin durumunu sorgularken
yeni bir ödeme talebiyle karıştırmıyorum.

## Beklemenin bedeli

Aşağıdaki örnekte sonuç belirsizken kullanıcıya “Ödemeniz kontrol ediliyor”
mesajını gösterirdim. Durum sorgusu ek bir çağrı gerektirir ve kullanıcı
biraz daha bekleyebilir. Karşılığında, ilk yanıt geciktiği için ikinci bir
ödeme isteği gönderilmez. Sorgudan da kesin yanıt alınamazsa belirsizlik
devam eder.

## Nasıl sınardım?

Test için hazırladığım bir sağlayıcıya ödemeyi kaydettirip yanıtın
uygulamaya ulaşmasını engellerdim. Durum sorgusu sürerken aynı isteği
tekrarlar, ilk yanıtı gecikmeli olarak iletirdim. Sonra sağlayıcının kaç
tahsilat kaydettiğini ve uygulamanın kullanıcıya hangi sonucu gösterdiğini
kontrol ederdim. Sadece HTTP çağrılarını sayarak mükerrer tahsilat olup
olmadığını anlayamazdım.
