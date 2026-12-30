---
projectId: umurbey
locale: tr
slug: umurbey
status: published
order: 1
title: Umurbey
category: Vatandaş portalı
summary: Başvuru ekranlarını geliştirdim. Randevu sisteminde zamanlanmış bir işi hangi sürecin üstleneceğini PostgreSQL’de süreli bir kayıtla belirledim.
resumeSummary: Başvuru formları geliştirdim. Randevu görevlerini PostgreSQL ile koordine ettim.
tech: [ASP.NET Core, Razor, Oracle, PostgreSQL, Coravel]
---

## Başvurunun iki tarafı

Formu gönderen kişi başvurusunun kayda geçip geçmediğini bilmek istiyor.
İşlemi yürüten personelin ise o başvuruyu uzun bir listede bulması gerekiyor.
Umurbey’de kayıt ve ruhsat ekranlarından, başvuruları doğrulayan ve listeleyen
.NET servislerine kadar her iki tarafta da çalıştım.

## Tarayıcıya ne kadar veri gelmeli?

Razor ve JavaScript ile geliştirdiğim formlarda kullanıcıya anında geri
bildirim verdim. API’ye ulaşan verileri sunucuda da doğruladım. Uzun
listelerde DevExtreme’in filtre ve sayfa bilgisini sunucuya göndermesini
sağladım. Böylece tarayıcı yalnızca istenen sayfanın kayıtlarını alabiliyordu.

1. Kullanıcı filtreyi seçer
2. Sunucu eşleşen kayıtları bulur
3. Ekrana tek sayfa döner

## Eski ekranları çalışır tutmak

Mevcut WCF entegrasyonlarının yanına REST uçları ekledim. Oracle üzerinde
çalışan süreçler devam ederken istemciler yeni API’ye ayrı zamanlarda
geçebildi. Bunun bedeli, iki sözleşmenin de bakımını üstlenmekti.
Böyle bir geçişte özellikle boş arama sonucuna dikkat ederim. Eski ekranın
beklediği yanıt biçimi yeni servisin döndürdüğünden farklı olabilir.

## Randevu görevini hangi sunucu çalıştırır?

Randevu servisi birden fazla sunucuda çalışırken aynı göreve birden fazla
süreç talip olabilir. Görevleri Coravel ile zamanladım. Hangi
sürecin işi üstlenebileceğini PostgreSQL’de süreli bir sahiplik kaydıyla
belirledim. Süreç durursa süre dolduğunda bir diğeri işi devralabilir.

## Süre dolduktan sonra

Kısa süre, devir için beklemeyi azaltır ama uzun süren bir iş bitmeden
sahiplik sona erebilir. Süreyi uzatmak ise devir işlemini geciktirir. Benim
sınayacağım durum, duraklayan sürecin devirden sonra geri dönüp eski
randevu listesini yayımlamaya çalışması. Aşağıdaki örnek bu riski gösteriyor.
