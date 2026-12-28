---
caseId: portfolio-release
locale: tr
slug: portfoy-yayini
status: published
order: 7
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

## Sağlık kontrolünden geçen hatalı sürüm

Ayrı bir Nginx konteynerinde iki hatayı bilerek eklediğim bir kopyayı
denedim. Sağlık kontrolü 200 döndü. Bir Türkçe sayfanın HTML dosyası
eksikti. Boş klasör hâlâ durduğu için Nginx ilk denemede 403 döndürdü.
Yönlendirmeyi doğrudan dizindeki HTML dosyasını kontrol edecek şekilde
değiştirip deneyi tekrarladım. Eksik sayfa bu kez 404 döndürdü. İkinci
Türkçe adreste ise 200 yanıtıyla İngilizce bir belge geldi. Bu hatayı
sayfanın dil etiketini kontrol ederek yakaladım.

## Çalışan sürüme dönüş

Test, ilk Docker imajını yeniden derlemeden başlattı. Sürüm kimliğini,
iki dildeki sayfaları, bir stil dosyasını ve özgeçmiş indirmelerini
doğruladı. Bu deneyi yerel ortamda yaptım. Canlı sunucuda geri dönüş
için ayrıca yönlendirme, TLS ve sunucudaki sürüm geçmişi de önemli.

## İlk canlı yayın

22 Aralık 2026’da siteyi, başka uygulamalarımın da çalıştığı VPS’te
yayımladım. GitHub Actions HTML dosyalarını üretti ve Nginx imajını
sınadı. Onaydan sonra yayın aracı doğrulanan dosyalardan sunucuda
çalışacak imajı oluşturdu. Caddy, HTTPS bağlantısını karşılıyor ve
isteği özel bir Docker ağı üzerinden Nginx’e iletiyor. Sayfaları sunmak
için sunucuda Node.js çalıştırmam gerekmiyor.

## Okura hangi sürüm ulaştı?

HTTPS üzerinden açtığım Türkçe ve İngilizce 32 sayfanın tamamı derlemeden
çıkan dosyalarla birebir eşleşti. İkisi mobil cihazları taklit eden beş
tarayıcı profilinin her birinde 11 Playwright testi geçti. Diğer sitelerim
de beklenen durum kodlarını döndürdü. İlk yayında geri dönebileceğim eski
bir canlı sürüm yoktu. Geri dönüşü yalnızca yukarıdaki deneyde sınadım.

## 36 sayfalık sonraki sürüm

28 Aralık 2026’da yayımlanan `26e5ce5` sürümüne iki dilde ikişer vaka
eklendi. Canlı sürüm kimliği ana daldaki derlemeyle eşleşti. Sunucudan
HTTPS ile alınan 36 yerelleştirilmiş sayfa ve diğer 40 dosya yayın
paketiyle birebir aynıydı. Masaüstü ve mobil Playwright kontrolleri
paket üzerinde çalıştı. Canlı ortamda geri dönüş yapılmadı.
