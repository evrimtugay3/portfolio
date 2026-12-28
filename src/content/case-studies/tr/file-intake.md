---
caseId: file-intake
locale: tr
slug: dosya-kabulu
status: published
order: 6
title: Dosyanın adıyla içeriği uyuşmadığında
category: Dosya yönetimi
summary: Ortak dosya servisinde gelen belgenin türünü ve uygulamanın yükleme yetkisini nasıl değerlendiririm? Yanlış adlandırılmış bir belge üzerinden iki kararı inceliyorum.
tech: [ASP.NET Core, PostgreSQL, MinIO, S3]
---

## Ortak dosya servisi

Birden fazla kurumsal uygulamanın kullandığı merkezi bir dosya yönetim servisi
geliştirdim. Uygulama bazında yetkilendirme, dosya yükleme ve indirme ile S3
uyumlu nesne depolama entegrasyonu üzerinde çalıştım. Gelen dosyaları
değerlendirirken izin verilen uzantıları, bildirilen MIME türünü ve dosya
biçimini tanımaya yardımcı olan başlangıç baytlarını kontrol ettim.

## Mevcut dosyaların taşınması

Dosya aktarımını kesinti sonrası kaldığı yerden devam edecek şekilde
tasarladım. Bunu bugün sınamak için örnek bir dosya kaydedildikten sonra,
ilerleme bilgisi yazılmadan aktarımı durdururdum. Yeniden başlattığımda
kaynak ve hedef listelerini dosya boyutları ve yinelenen kayıtlar dahil
karşılaştırırdım. Bu kontrol, yeni bir dosyayı kabul etme testinden ayrı.

## Kurgusal bir belge yükleme örneği

Bir formun PDF biçiminde makbuz kabul ettiğini düşünelim. Uygulama
`makbuz.pdf` adlı bir dosya gönderiyor ve MIME türünü `application/pdf`
olarak bildiriyor. Dosyanın ilk baytları ise PNG biçiminin imzasıyla eşleşiyor.
Bu örnekte yüklemeyi reddeder, gönderenden makbuzu PDF olarak dışa aktarıp
yeniden denemesini isterdim.

## Uzantıyla MIME türü neden uyuşuyor?

İstemci, MIME türünü dosyanın adına bakarak belirleyebilir. Bu durumda dosyayı
yeniden adlandırmak, içerik aynı kaldığı hâlde istekteki iki bilgiyi birden
değiştirebilir. Dosyanın başlangıç baytlarını okumak ek bir karşılaştırma
olanağı sağlar. İmza beklenen biçimle eşleşse bile belgenin geri kalanı
hakkında sınırlı bilgi verir.

## Belgeyi hangi uygulama kaydedebilir?

Gönderenin bu kez geçerli bir PDF hazırladığını varsayalım. Dosyayı gönderen
uygulamanın bu işlem için yükleme yetkisine de sahip olması gerekir. Örnekte
bu iki kararı ayrı ele alırdım. Belgeyi doğru biçimde dışa aktarmak tür
uyuşmazlığını giderebilir. Uygulamanın erişim yetkileri aynı kalır.

## İki kararı nasıl sınardım?

Yetkili bir test uygulamasından önce bu deney için hazırlanmış bir PDF
gönderirdim. Belgeyi geri indirip içeriğini doğrulayarak başarılı bir yükleme
için karşılaştırma noktası elde ederdim. Ardından aynı uygulamayla yanlış
adlandırılmış PNG dosyasını, yetkisiz bir uygulamayla da ilk PDF dosyasını
göndermeyi denerdim. Reddedilen her istekte ret gerekçesini ve yeni bir
belgenin indirmeye açılmadığını kontrol ederdim.
