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

Servis her istekte belgenin tamamını bellekte oluşturur. Uzun bir rapor tek
başına sorun çıkarmasa da benzer raporlar aynı anda istendiğinde bellek
tüketimi hızla artabilir.

1. JSON isteğini oku
2. Belgeyi doğrula
3. PDF oluştur

## Üretim öncesi kontroller

API, QuestPDF sayfa düzenini oluşturmaya başlamadan önce metin ve tablo
sınırlarını denetler. Aynı anda üretilebilecek belge sayısını da sınırlar.
Kapasite dolduğunda çağrıyı yapan uygulamadan daha sonra yeniden denemesini
ister.

## Yeniden deneme sorumluluğu

Uygulama belge içeriğini gönderir ve aynı isteğin yanıtında PDF dosyasını
alır. Serviste ayrıca bir iş kuyruğu yönetmek gerekmez. Bunun karşılığında
isteğin ne zaman tekrarlanacağına ve ne zaman vazgeçileceğine çağrıyı yapan
uygulama karar verir.

## Sıradaki test

Çıktı boyutu ancak PDF oluştuktan sonra denetlenir. Planlanan yük testinde
birden fazla istemci aynı anda uzun tablolar içeren raporlar isteyecek.
Son boyut kontrolünde reddedilen belgeler de dâhil olmak üzere üretim
sırasındaki en yüksek bellek kullanımı ölçülecek.
