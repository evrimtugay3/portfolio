---
caseId: job-ownership
locale: tr
slug: is-sahipligi
status: published
order: 3
title: Görev devredildi. Sonucu kim kaydedebilir?
category: Dağıtık sistemler
summary: Duraklayan bir süreç eski randevu listesiyle geri dönüyor. Küçük bir veritabanı deneyiyle dolu bir saatin nasıl yeniden boş görünebildiğini inceliyorum.
tech: [ASP.NET Core, Coravel, PostgreSQL, xUnit]
---

## Görevim

Vatandaşların ve personelin kullandığı bir randevu sisteminin yenilenmesine
katkıda bulundum. Coravel ve PostgreSQL ile birden fazla servis örneği
arasında arka plan işlerinin koordinasyonu üzerinde çalıştım. Bu düzende bir
süreç işi belirli bir süre için üstleniyor. Bu süreli sahipliğe teknik olarak
“lease” deniyor.

## Kurgusal bir görev devri

Boş randevu saatlerini güncelleyen bir iş düşünelim. A süreci takvimi okuduktan
sonra duraklıyor. Bu sırada bir kullanıcı randevu alıyor. A’nın sahiplik süresi
dolunca B süreci işi devralıp güncel listeyi yayımlıyor. A kaldığı yerden
devam edip eski listeyi yazabilirse dolu olan saat yeniden boş görünebilir.

## Süreyi belirlerken

Sahiplik süresi kısa tutulursa bir süreç çöktüğünde diğeri işi daha erken
devralabilir. Ancak yavaşlayan bir sürecin sahipliğini yenilemesi için de daha
az zamanı kalır. Süreyi uzatmak devir anını geciktirir. Her iki durumda da
süreli sahiplik tek başına, eski sahibin kaldığı yerden devam edip güncelliğini
yitirmiş bir sonucu kaydetmesini engelleyemez.

## Sonucu kabul etme koşulu

Bu örnekte her görev devrinde yeni bir sahiplik kimliği üretirdim. Süreç,
listeyi kaydederken bu kimliği de gönderirdi. Kimliğin hâlâ geçerli olduğunu
ve sürenin dolmadığını, listeyi yazan veritabanı işleminin içinde denetlerdim.
Kontrol ayrı yapılırsa kontrol ile kayıt arasında işin sahibi değişebilir.
