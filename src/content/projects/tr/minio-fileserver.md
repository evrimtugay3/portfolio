---
projectId: minio-fileserver
locale: tr
slug: minio-fileserver
status: published
order: 2
title: MinIO Fileserver
category: Dosya yönetimi ve aktarım
summary: Yüklenen dosyaları denetleyip MinIO’da saklayan ortak bir .NET servisi geliştirdim. Toplu aktarımları kesintiden sonra kaldığı yerden devam edecek şekilde tasarladım.
resumeSummary: Dosya türünü denetledim ve aktarımın kesintiden sonra sürmesini sağladım.
tech: [ASP.NET Core, MinIO, S3, PostgreSQL]
---

## Birden fazla uygulama, tek dosya servisi

Dosya yükleme ve indirme işlemlerini ortak bir .NET servisinde topladım.
Uygulama bazında erişim denetimini bu serviste yaptım. Dosyaları saklamak
için MinIO’nun S3 uyumlu API’sini kullandım. Böylece her istemcinin depolama
ayrıntılarını bilmesi gerekmedi. Öte yandan, yükleme denetiminde yapılacak
bir değişiklik artık servisi kullanan bütün uygulamaları ilgilendiriyordu.

## Dosyanın içinde ne var?

Bir görselin uzantısı PDF olabilir, tarayıcı da dosyayı PDF olarak tanıtabilir.
Bu yüzden uzantı ve bildirilen MIME türüyle birlikte dosyanın başındaki
imza baytlarını da denetledim. Bu kontroller biçim uyuşmazlıklarını
yakalar. Belgenin tüm sayfalarının okunabildiğini veya içeriğinin güvenli
olduğunu tek başına göstermez.

1. Bildirilen türü denetle
2. Dosya imzasını oku
3. Kabul edilen dosyayı sakla

## Aktarım yarıda kalırsa

Aktarımı kesintiden sonra kaldığı yerden sürdürecek şekilde tasarladım.
Başa dönmek, tamamlanan dosyaları tekrar göndermek demekti. Kaldığı
yerden devam etmenin de bir zorluğu var. Dosya hedefe ulaştıktan hemen
sonra işlem durursa son ilerleme kaydı geride kalabilir.

## Yeniden göndermeden önce

Bunu sınamak için örnek aktarımı tam o anda durdurup kaynakla hedefi
karşılaştırırdım. Hedefte bulunmayan dosyayı yeniden gönderirdim. İçerik
aynıysa ilerleme kaydını güncellemek yeterli olurdu. Aynı adla farklı
içerik bulursam üzerine yazmadan önce incelemeye alırdım. Her dosyayı
yeniden okumanın maliyeti nedeniyle önce sonucu belirsiz kayıtlara bakardım.

## Rapor servisinin işi nerede bitiyor?

Belge üretimiyle dosya saklamayı ayrı servislerde tuttum. Örneğin PDF
hazırsa ve yükleme sırasında bağlantı kesildiyse önce eldeki çıktının
yeniden kullanılıp kullanılamayacağını kontrol ederim. Şablonu yeniden
işlemek, bu arada değişmiş verilerle farklı bir rapor üretebilir.
