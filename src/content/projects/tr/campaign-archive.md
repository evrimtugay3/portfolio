---
projectId: campaign-archive
locale: tr
slug: oyun-arsivi
status: published
order: 3
title: Oyun arşivi
category: Ortak çalışma araçları
summary: Masaüstü rol yapma oyununda ekip aynı haritayı ve karakter arşivini kullanır. Oyun yöneticisi bir yeri sildiğinde her oyuncunun özel notları kendi günlüğüne taşınır.
tech: [JavaScript, Node.js, SQLite]
---

## Ortak bir yere eklenen notlar kime ait?

Bir grup oyuncunun Eski Değirmen’i araştırdığını düşünün. Oyunculardan biri gizli bir kapıyla ilgili ipucunu, diğeri değirmenciye verdiği sözü not ediyor. Haritadaki değirmeni herkes görüyor ama her oyuncu yalnızca kendi notlarını okuyabiliyor. Oyun yöneticisi değirmeni arşivden kaldırdığında oyuncular bir sonraki oturumda bu notlara nasıl ulaşacak?

1. Silme yetkisini denetle
2. Özel notları günlüklere taşı
3. Ortak kaydı sil

## Her oyuncunun kendi günlüğü var

Node.js servisi silme isteğini gönderen kişinin rolünü denetler. Her notta o notu yazan oyuncunun kimliği de tutulur. Silme işlemini oyun yöneticisi başlatsa bile servis, notu hangi günlüğe aktaracağını belirlerken notun sahibine bakar. Böylece değirmen haritadan kalktıktan sonra oyunculardan biri kapıyla ilgili ipucunu, diğeri verdiği sözü kendi günlüğünde bulur.

## Aktarım yarıda kalırsa

Servis, notların aktarımını ve ortak kaydın silinmesini tek bir SQLite işlemi içinde yürütür. Günlüklerden birine yazarken hata oluşursa o ana kadar yapılan değişiklikler de geri alınır. Örneğin servis değirmenciye verilen sözü ikinci günlüğe yazamazsa gizli kapıyla ilgili ipucu da ilk oyuncunun günlüğünde kalmaz. Her iki not da değirmene bağlı kalır. Yerel bir testte aktarım sırasında kasıtlı olarak hata oluşturuldu ve silme işleminin geri alındığı doğrulandı. Ortak kayıt yerinde kaldığı için oyun yöneticisi işlemi yeniden deneyebilir.

## Eski bir kopyayla düzenleme riski

Oyun yöneticisinin ekranında değirmenin eski açıklaması açıkken düzenleme yetkisi olan başka bir kullanıcı aynı açıklamayı güncelleyebilir. İstemci kayıt sürümünü gönderdiğinde servis eski sürüme dayanan güncellemeyi reddeder. Sürüm bilgisini göndermek isteğe bağlıdır. Bu bilgiyi göndermeyen bir istemci, arada yapılan düzenlemenin üzerine yazabilir.
