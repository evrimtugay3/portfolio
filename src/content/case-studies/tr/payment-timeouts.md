---
caseId: payment-timeouts
locale: tr
slug: odeme-zaman-asimi
status: published
order: 1
title: Ödeme gerçekleşti mi?
category: Ödeme entegrasyonu
summary: Kullanıcı ödeme düğmesine bastı, istek zaman aşımına uğradı. Aynı borcu iki kez tahsil etme riskine girmeden ilk işlemin sonucunu nasıl öğrenebiliriz?
tech: [ASP.NET Core, PostgreSQL, REST, SOAP]
---

## Geliştirdiğim ödeme servisi

Borç oluşturma, ödeme, durum sorgulama ve iptal işlemleri için .NET 9 ile
bir servis tasarlayıp geliştirdim. Servis, REST ve SOAP üzerinden çalışan
sistemleri birbirine bağlıyordu. Aynı istek tekrar geldiğinde mükerrer
tahsilat riskini azaltmak için işlem takibi ve idempotans üzerinde çalıştım.

## Yanıt gelmediğinde

Bir kullanıcının borcunu ödemek istediğini düşünelim. Zaman aşımına uğrayan
istek sağlayıcıya hiç ulaşmamış olabilir. Sağlayıcı parayı tahsil etmiş,
yanıt yolda kaybolmuş da olabilir. Bu örnekte ekranda “Ödemeniz kontrol
ediliyor” mesajını gösterir, ilk işlemin referansıyla durum sorgusu
yapardım. Onay gelirse kullanıcıya makbuzu gösterirdim.

## Kullanıcı tekrar tıklarsa

İki ayrı borcun tutarı aynı olabilir. Bu yüzden her borcu kendi
kimliğiyle izlerdim. Sağlayıcıya istek göndermeden önce her borç için
tek bir ödeme girişimi açar, referansını da aynı veritabanı işleminde
kaydederdim. Kullanıcı ikinci kez tıkladığında ilk girişimin durumunu
görürdü. Sınırlı sayıda sorgudan sonra sonuç hâlâ belirsizse ödemeyi
beklemede tutar ve mutabakat için işaretlerdim.

## Ne zaman yeniden denenebilir?

Sağlayıcı idempotans garantisi veriyorsa ilk isteği aynı anahtarla,
yalnızca bu garantinin geçerli olduğu süre içinde yinelerdim. Yeni bir
ödeme girişimi ayrı bir referans alır ve ikinci bir tahsilata yol
açabilir. Bu seçeneği ancak ilk işlem kesin olarak reddedilmişse ve
borç hâlâ ödenebiliyorsa sunardım.

## Kullanıcı iptal isterse

Sorgu sonucunda ödemenin onaylandığını ve kullanıcının işlemi iptal
etmek istediğini varsayalım. Sağlayıcı iptale izin veriyorsa iptal
talebini onaylanan ödemeyle ilişkilendirir, sonucunu ayrıca izlerdim.
Bu istek de zaman aşımına uğrarsa sağlayıcı sonucu doğrulayana kadar
iptal talebini beklemede tutardım.

## SQLite deneyinde ikinci tıklama

Bu portföy için akışı bellekte çalışan bir SQLite veritabanında
modelledim. Benzersiz indeks, aynı borç için bekleyen veya onaylanmış
tek bir ödeme girişimine izin verdi. Modelde iki tıklamaya karşılık tek
bir ödeme isteği oluştu. Sorguyla ödeme onaylandıktan sonra geciken onay
hiçbir satırı değiştirmedi. Ayrı bir borçta kesin ret sonrası yeni bir
ödeme girişimi açılabildi.

## Sağlayıcıyla neyi sınardım?

Test ortamında sağlayıcının tahsilatı kaydedip yanıtı bekletmesini
sağlardım. Ödeme düğmesine tekrar basar, sorguyla tahsilatı doğrular,
ardından bekleyen yanıtı iletirdim. Sağlayıcının kayıtlarında tek
tahsilat olduğunu ve kullanıcının borç ekranını yeniden açtığında aynı
makbuza ulaşabildiğini kontrol ederdim.
