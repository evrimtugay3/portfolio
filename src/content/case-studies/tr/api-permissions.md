---
caseId: api-permissions
locale: tr
slug: api-yetkileri
status: published
order: 2
title: Tek uç nokta, farklı yetkiler
category: API modernizasyonu
summary: Benzer sorguları ortak bir REST uç noktasında toplarken her uygulamanın erişimini kendi yetki alanıyla nasıl sınırlarız?
tech: [.NET, REST, API Gateway, SQL]
---

## Adreste saklı bir ayrım

İki eski servis aynı başvuru numarasını alıp farklı bilgiler döndürebilir.
Biri başvurunun tamamlanıp tamamlanmadığını söylerken diğeri dosyanın tüm
ayrıntılarını getirebilir. İşlem adını adresten alıp bir parametreye
taşıdığımızda dosyanın tamamını görme yetkisini ayrıca denetlememiz gerekir.

## Benim katkım

Eski entegrasyon servislerini parametre alan ve yetki denetimi yapan REST
uç noktalarında birleştirdim. Parametreli sorgular, denetim kayıtları ve
istekleri servisler arasında izlemeyi sağlayan kimlikler üzerinde çalıştım.
Bir uygulamanın hangi işlemleri yapabileceğini belirlerken uç noktaya
erişimin yanı sıra istediği işlemi de dikkate almak gerekiyordu.

## Yetkileri görünür kılmak

Örnek olarak bir danışma masası düşünelim. Görevlinin başvuru durumunu
görmesi yeterli. Başvuruyu inceleyen uzman ise dosyanın ayrıntılarına da
ihtiyaç duyuyor. İki uygulamayı ortak servise bağlamadan önce bu izinleri
bir tabloya dökerdim. Tablonun ilk iki satırını karşılaştıralım. Aynı
görevli, aynı başvuru için bu kez ayrıntıları istediğinde ne olmalı?

## Karmaşıklık nereye taşınıyor?

Her işlem için ayrı bir adres kullanıldığında işlemleri ilk bakışta ayırt
etmek kolay. Ortak bir adres, benzer sorgular için tek bir sözleşme sağlıyor.
Bunun karşılığında her yeni seçenek için kimlerin o işlemi kullanabileceğini
de değerlendirmek gerekiyor. Bu nedenle sözleşme değiştiğinde yetki
tablosunu da gözden geçirirdim.

## Geçişi nasıl sınardım?

Kurgusal başvurularla aynı sorguları eski ve yeni arayüzlere gönderirdim.
İzin verilen yanıtlardaki alanları ve reddedilen işlemleri karşılaştırırdım.
Bir fark bulursam isteğin izleme kimliğinden yetki kararına ulaşır, denetim
kaydını kontrol ederdim. Böylece başvuru sahibinin kişisel verilerini
kopyalamadan hangi kararın değiştiğini araştırabilirdim.
