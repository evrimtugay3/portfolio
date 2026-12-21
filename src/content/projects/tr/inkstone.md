---
projectId: inkstone
locale: tr
slug: inkstone-wenlark
status: published
order: 1
title: Inkstone & Wenlark
category: Dil öğrenimi
summary: Mandarin Çincesi öğrenenler Inkstone ile tarayıcıda alıştırma yapabilir. Wenlark ile Android’de çevrimdışı çalışıp not alabilirler.
tech: [React, TypeScript, IndexedDB, Android]
---

## Yanıt telefona ulaşmazsa ne olur?

Öğrenci dersi bitirirken bağlantı kopuyor. Sunucu defteri kaydetmiş olsa da
Wenlark hâlâ onay bekliyor. Telefon aynı isteği yeniden gönderdiğinde eski
sürüm numarası yüzünden sunucu çakışma bildirebiliyor.

1. Cihaza kaydet
2. Yeniden gönder
3. Sunucudaki kopyayı denetle

## Kaydın doğrulanması

Wenlark defteri, bekleyen değişiklikleri ve son onaylanan sürümü IndexedDB’de
tek kayıtta tutar. Çakışma durumunda sunucudaki kopyayı okur. Hem sürüm
numarası beklenen değerdeyse hem de içerik gönderilen kopyayla eşleşiyorsa
kaydı onaylar.

## Kopyalar farklıysa

İki cihazda aynı defter üzerinde farklı değişiklikler yapılabilir. Kopyalar
uyuşmadığında Wenlark hangi kopyanın korunacağını öğrenciye sorar. Öğrenci,
sunucudaki kopyaya geçmeden önce yerel notlarını dışa aktarabilir. Böylece
notlarını kurtarma imkânı kalır ancak seçimi kendisi yapmak zorundadır.

## Sıradaki test

Planlanan testte telefonlardan biri çevrimdışıyken aynı defter iki telefonda
düzenlenecek. Bağlantı yeniden kurulduğunda çakışma adımları izlenecek ve
dışa aktarılan dosyadan çevrimdışı notların geri alınabildiği doğrulanacak.
