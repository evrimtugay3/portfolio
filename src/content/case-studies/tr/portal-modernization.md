---
caseId: portal-modernization
locale: tr
slug: vatandas-portali
status: published
order: 3
title: Başvurum listede neden yok?
category: Vatandaş portalının yenilenmesi
summary: Durum filtresini değiştirince başvuru listeden kayboluyor. Sorunun izini ekrandaki sayfa seçiminden kayıtları getiren sorguya kadar sürüyorum.
tech: [ASP.NET Core, Razor, JavaScript, Entity Framework Core]
---

## Ekrandan servise üstlendiğim işler

Vatandaş portallarında sicil ve ruhsat başvuru ekranlarını tasarlayıp
geliştirdim. Formdan gelen bilgileri denetleyen kuralları .NET ile uyguladım.
Hem .NET Framework uygulamalarında hem ASP.NET Core servislerinde çalıştım.
Bir ekranı yenilerken neleri kontrol edeceğimi anlatmak için kurgusal
başvurularla ayrı bir örnek hazırladım.

## Sorgu doğru, liste boş

Başvurularınızın ikinci sayfasındasınız. Durum filtresinde “İncelemede”
seçeneğini işaretleyince liste boşalıyor. Oysa bu durumda iki başvurunuz
var ve ikisi de ilk sayfaya sığıyor. Ekran, yeni filtreyi eski sayfa
numarasıyla göndermiş. Servis istenen sayfayı döndürüyor ama siz
başvuruyu yeniden yapmanız gerektiğini düşünebilirsiniz.

## Hangi durumda başa dönmeli?

Filtre değiştiğinde ilk sayfayı açardım. Bunu her listeye dönüşte yapsaydım
başvuru ayrıntısını inceleyip geri gelen kişi de kaldığı yeri kaybederdi.
Bu yüzden ayrıntıdan dönerken filtreyi ve listedeki konumu korur, kayda
erişim yetkisini yeniden denetlerdim.

## Sayfaları nasıl ayırmalı?

Servis önce kişinin görebileceği kayıtları belirlemeli, ardından filtreyi
uygulayıp sonucu sayfalara ayırmalı. Aynı anda gönderilen başvuruları
sıralarken ikinci ölçüt olarak benzersiz kayıt numarasını kullanırdım.
Yoksa veriler hiç değişmese bile aynı kayıt iki sayfada görünebilir.

## Geçişten önce neyi sınardım?

Eski ve yeni ekranda aynı örnek hesabın görebildiği kayıtları ve yapabildiği
işlemleri karşılaştırırdım. Önceki sorgunun yanıtını geciktirip yeni
sonucu ekrandan silip silmediğine de bakardım. Aşağıda filtreyi değiştirip bir kaydı açabilir,
listeye geri dönebilir ve önceki isteğin yanıtını geciktirebilirsiniz.
SQLite testi ise kayıt erişimini ve sıralamayı ayrı ele alıyor.
