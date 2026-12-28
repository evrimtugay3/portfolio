---
caseId: api-permissions
locale: tr
slug: api-yetkileri
status: published
order: 3
title: Eski API istemcisi çalışmaya devam eder mi?
category: API modernizasyonu
summary: Bir kütüphane kataloğunda API yanıtındaki küçük bir değişiklik, yılı yanlış yazan okurun “Kitap bulunamadı” mesajıyla karşılaşmasına yol açabilir.
tech: [.NET, REST, API Gateway, SQL]
---

## Yenilediğim entegrasyonlar

Eski entegrasyon servislerini bir araya getiren, parametre alan ve yetki
denetimi yapan REST uç noktaları tasarlayıp geliştirdim. Vatandaş
portallarında parametreli SQL sorguları, API ağ geçidi entegrasyonu,
denetim kayıtları ve istekleri servisler arasında takip etmeye yarayan
izleme kimlikleri üzerinde de çalıştım.

## Boş liste ne anlama geliyor?

Kurgusal bir kütüphane kataloğunda eski istemci kitap listesini dizi
olarak bekliyor. Yayın yılı olarak 1984 girildiğinde tek kitap bulunuyor.
1985 de geçerli bir yıl ama katalogda o yıl yayımlanmış kitap yok. Servis
HTTP 200 ile boş bir dizi (`[]`) döndürüyor. Ekranda “Kitap bulunamadı”
yazıyor. Yeni API aynı diziyi `{"items":[]}` biçiminde döndürürse durum
kodu değişmese bile eski istemci listeyi okuyamıyor.

## Okur yılı yanlış yazarsa

Okur yıl alanına `19x4` yazıyor. Mevcut sözleşmeye göre servis HTTP 400
döndürüyor ve ekranda “Yılı dört rakamla girin” yazıyor. Bu durumda
HTTP 200 ile boş dizi döndürmek, okura aradığı yılda yayımlanmış bir
kitap olmadığı izlenimini verir. Okur, tek bir karakteri düzelterek
bulabileceği kitabı aramaktan vazgeçebilir.

## Geçişi nasıl planlardım?

İstemci ve servis farklı tarihlerde güncelleniyorsa eski uç noktaya
geçici bir uyarlayıcı eklerdim. Uyarlayıcı, `items` alanındaki listeyi
çıkarıp doğrudan döndürür, doğrulama hatalarını olduğu gibi iletirdi.
Son istemci de yeni sürüme geçtiğinde uyarlayıcıyı kaldırırdım. İki
tarafı birlikte güncellemek ve gerekirse birlikte geri almak mümkünse
tek seferde geçiş yapardım. Böylece ekibin iki farklı yanıt biçimini
desteklemesi gerekmezdi.

## Örnek istemcide ne değişti?

Üç aramayı bu portföy için hazırladığım yerel bir TypeScript testinde
modelledim. Örnek istemci, HTTP 200 dönmesine rağmen yeni yanıt biçimini
okuyamadı. Uyarlayıcıyı ekleyince 1984 için kitabın adını, 1985 için
boş sonuç mesajını, `19x4` içinse yılı düzeltme uyarısını aldı.
Geçişten önce aynı adımları gerçek istemcide de denerdim.

## Yetki ve sayfalama için ayrı bir test

Bağlantısını paylaştığım SQLite testinde bir vatandaş portalı için beş
kurgusal başvuru oluşturdum. Sorgu, her sayfada kayıtları oturum açan kişiye
göre süzüyor. Gönderim zamanı aynı olanları kayıt numarasıyla sıralıyor.
İki sayfada kişinin dört başvurusu birer kez görünüyor. Kurum içi notlar
listeye girmiyor. Vatandaş başkasının başvuru durumunu göremiyor. İnceleme
notunu yalnızca dosyanın atandığı uzman okuyabiliyor.
