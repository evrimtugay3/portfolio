---
caseId: portfolio-release
locale: tr
slug: portfoy-yayini
status: published
order: 5
title: Sağlık kontrolü neyi gözden kaçırabilir?
category: Yayın süreci
summary: Bu portföyde İngilizce ve Türkçe sayfaları birlikte sınadım. Bir dosya eksik olduğunda veya sunucu yanlış dilde yanıt verdiğinde ne olduğunu deneyebilirsiniz.
tech: [Astro, TypeScript, React, Playwright]
---

## Bir yazı, iki adres

Bu yazının İngilizce ve Türkçe adresleri farklı sözcüklerle bitiyor. İki
Markdown dosyası aynı yazı kimliğini taşıyor. Her dosyada kendi diline özgü
adres de yer alıyor. Derleme sırasında dosyalar kimliğe göre eşleştiriliyor.
Yayına alınacak her sürümün adresinin benzersiz olduğu ve diğer dildeki
karşılığının da yayına hazır olduğu denetleniyor.

## Yerel testin sonucu

Entegrasyon testi, sitenin geçici bir kopyasına yayın için işaretlenmiş
örnek bir İngilizce yazı ekledi. Astro derlemesi Türkçe çevirinin eksik
olduğunu bildirerek durdu. Aynı kimlikle Türkçe dosya eklenince ikinci
derleme başarılı oldu. Test asıl içerik dosyalarını değiştirmedi.

## Sayfa hâlâ yanlış dilde olabilir

Derleme testi, iki örnek sayfanın kendi adreslerini ve birbirlerine verdikleri
çeviri bağlantılarını denetliyor. Playwright, oluşturulan
sayfaları açıp dil etiketini adresle karşılaştırıyor. Yine de Türkçe olarak
işaretlenmiş bir sayfada İngilizce bir paragraf kalabilir. Bunu fark etmek
için metni ayrıca okumak gerekiyor.

## Bu kararın bedeli

Bir yazı tek dilde taslak olarak kalabilir. Yayına almak için iki çevirinin
de hazır olması gerekiyor. Bu koşul yayını geciktirebilir. Buna karşılık,
okurun dil değiştirdiğinde açacağı sayfanın adresi derleme sırasında
oluşturulan dizinde yer alıyor.

## Sunucuda sınanacaklar

Sıradaki prova ayrı bir Nginx ortamında yapılacak. Derleme çıktısının bir
kopyasında Türkçe HTML dosyası eksik olacak. Diğerinde Türkçe adreste
İngilizce içerik gösterilecek. Sağlık kontrolü ile doğrudan sayfa isteklerinin
yanıtları karşılaştırılacak. Ardından önceki sürüme dönülüp sürüm kimliği ve
iki sayfa kontrol edilecek. Bu sunucu yanıtları ve geri dönüş adımları henüz
doğrulanmadı.
