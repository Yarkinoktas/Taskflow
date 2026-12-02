# TaskFlow

Node.js ve Express.js ile geliştirilmiş 1. hafta staj projesi. Görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme işlemlerini yapan bir REST API'dir.

## Özellikler
- Express sunucusu ve modüler routing yapısı
- Görev oluşturma, listeleme, detay, güncelleme, silme (CRUD)
- Logger middleware (HTTP metodu, endpoint ve zaman damgası)
- Postman ile test edilmiş REST API

## Kullanılan Teknolojiler
- Node.js
- Express.js
- Postman
- Git ve GitHub

## Kurulum
```
git clone https://github.com/Yarkinoktas/Taskflow.git
cd taskflow
npm install
node server.js
```

## Postman Testleri
`postman/` klasöründeki koleksiyon Postman'e aktarılarak 8 test çalıştırılabilir. Testler başarılı istekleri (201, 200) ve hata durumlarını (400, 404) kapsar.

## Notlar
Veriler bellekte tutulur, sunucu yeniden başlatıldığında sıfırlanır.