---
caseId: job-ownership
locale: tr
slug: is-sahipligi
status: published
order: 5
title: Hangi sürecin sonucu kaydedilmeli?
category: Dağıtık sistemler
summary: Bir arka plan işini başka bir süreç devralıyor. İlk süreç eski randevu listesiyle geri döndüğünde dolu bir saat yeniden boş görünebilir mi?
tech: [ASP.NET Core, Coravel, PostgreSQL, xUnit]
---

## Randevu sistemindeki katkım

Vatandaşların ve personelin kullandığı bir randevu sisteminin
yenilenmesine katkıda bulundum. Birden fazla servis örneği arasından
zamanlanmış bir işi hangisinin üstleneceğini belirlemek için ekiple
birlikte Coravel ve PostgreSQL üzerinde çalıştım. Bu düzende bir süreç
işi belirli bir süre için üstleniyor. Bu süreli sahipliğe “lease” deniyor.

## İki süreç, iki farklı sonuç

Boş randevu saatlerini güncelleyen bir iş düşünelim. A süreci sabah
için boş bir saat görüyor ve duraklıyor. A’nın sahiplik süresi doluyor.
Bir kullanıcı o saate randevu alıyor. B süreci işi devralıp takvimi
okuyor ve listeyi güncelliyor. Ardından A kaldığı yerden devam ediyor.
A elindeki eski listeyi kaydederse dolu saat yeniden boş görünebilir.

## Sahiplik süresi ne kadar olmalı?

Süre kısa tutulursa bir süreç çöktüğünde diğeri işi daha erken
devralabilir. Ancak yavaşlayan bir sürecin sahipliğini yenilemesi için
de daha az zamanı kalır. Süreyi uzatmak devri geciktirir. Hangi süreyi
seçersek seçelim, A kendi süresi dolduktan sonra çalışmaya devam
edebilir. Servis o anda A’nın sonucunu kabul edip etmeyeceğine karar
vermeli.

## Kayıt anında sahiplik denetimi

Bu örnekte iş her devralındığında yeni bir sahiplik kimliği üretirdim.
Süreç, sonucu kaydederken bu kimliği de gönderirdi. Randevu saatinin
boş olup olmadığını kaydeden SQL `UPDATE` komutunda hem kimliği hem
de sürenin dolup dolmadığını kontrol ederdim. Kontrolü ayrı bir sorguyla
yaparsam sonucu kaydedene kadar işi başka bir süreç devralabilir.

## İki koşula neden ihtiyaç var?

A’nın süresi dolduğu anda veritabanında hâlâ A’nın kimliği kayıtlı
olabilir. B henüz işi devralmamış olsa bile süre denetimi A’nın
güncellemesini engeller. B işi devraldığında kayıtlı bitiş zamanı
artık B’ye aittir. A’nın isteği süre denetiminden geçer ama kimlikler
eşleşmediği için yine reddedilir. Her iki durumda da A’nın elindeki
kopyayı kullanmazdım.
