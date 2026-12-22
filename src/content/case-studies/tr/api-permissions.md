---
caseId: api-permissions
locale: tr
slug: api-yetkileri
status: published
order: 2
title: Tek uç nokta, farklı yetkiler
category: API modernizasyonu
summary: Vatandaş kendi başvurusunun durumunu görmek istiyor. Kayıt sayısı arttıkça ortak bir REST servisi hangi kayıtları ve alanları döndüreceğini nasıl belirlemeli?
tech: [.NET, REST, API Gateway, SQL]
---

## Bu başvuruyu kim görebilir?

Bir vatandaşın ruhsat başvurusunu takip ettiğini düşünelim. Başvurusunun
hangi aşamada olduğunu öğrenmek istiyor. Dosyayı incelemekle görevli
uzmanın ise ek belgelere de ihtiyacı var. İki istekte başvuru numarası
aynı olabilir. Servis, o kayıt üzerinde kimin hangi işlemi yapabileceğini
ayrıca belirlemeli.

## Benim katkım

Vatandaş portalları geliştiriyor, büyük veri kümeleriyle çalışıyorum. Eski entegrasyon servislerini parametre alan ve yetki denetimi
yapan REST uç noktalarında birleştirdim. API ağ geçidi entegrasyonu,
parametreli sorgular, denetim kayıtları ve istekleri servisler arasında
takip etmeyi sağlayan izleme kimlikleri üzerinde de çalıştım.

## Erişimi nasıl sınırlandırırdım?

Bu örnekte oturum açan kişinin talep ettiği işlem için yetkisini kontrol
eder, veritabanı sorgusunu erişebildiği kayıtlarla sınırlandırırdım.
Vatandaş kendi başvurusunun durumunu görebilir. Uzman ise kendisine
atanan dosyada inceleme için gereken alanlara erişebilir. Her işlem için
yanıta girecek alanları önceden seçerdim. Böylece dosyaya bir kurum içi
not eklendiğinde vatandaşın gördüğü bilgiler değişmez.

## Uzun başvuru listeleri

Başvuru geçmişinin her sayfasında kayıtları aynı vatandaşa göre süzer,
yalnızca özet alanlarını getirir ve sayfa boyutuna üst sınır koyardım.
Başvuruları gönderim zamanına göre sıralar, aynı anda gelenleri benzersiz
kayıt numarasıyla ayırırdım. Sonraki sayfa, son kaydın zamanı ve numarası
kullanılarak açılır. Uzun bir listede kaldığınız yerden ilerlemek kolaylaşır.
Bunun karşılığında istediğiniz sayfa numarasına doğrudan atlayamazsınız.

## Yerel testte sayfa geçişi

Portföy için SQLite’ta beş kurgusal başvuru oluşturdum. Üçünün gönderim
zamanı aynıydı ve bunlardan biri başka bir vatandaşa aitti. İki sayfada
kişinin kendi dört başvurusu birer kez göründü. Kurum içi notlar listeye
girmedi. Ayrı bir sorguda inceleme notuna yalnızca dosyanın atandığı uzman
erişebildi. Bu test erişim ve sıralama kurallarını sınadı. Büyük veri
kümelerinde performansı ayrıca ölçmek gerekir.

## Geçişi nasıl sınardım?

Kurgusal başvurularla eski ve yeni servislerin yanıtlarını karşılaştırırdım.
Başkasının kaydına erişimin reddedildiğini, kurum içi notların yanıta
girmediğini ve aynı anda yapılan başvuruların sayfa geçişinde kaybolmadığını
kontrol ederdim. Bir fark görürsem vatandaşın bilgilerini kopyalamadan
isteğin izleme kimliğiyle denetim kaydındaki yetki kararına ulaşırdım.
