# Deniz Haber

Bu proje, Node.js ve React kullanarak geliştirdiğim kişiselleştirilebilir bir haber beslemesi uygulamasıdır. Kullanıcılar kayıt olup giriş yapabilir, ilgi alanlarına göre haber kategorilerini seçebilir ve haber akışını buna göre görüntüleyebilir.

## Kullanılan Teknolojiler

- React
- Vite
- Node.js
- Express.js
- JWT
- bcryptjs
- NewsAPI.org

## Özellikler

- Kullanıcı kaydı ve giriş sistemi
- JWT ile oturum yönetimi
- Şifrelerin hashlenerek saklanması
- Teknoloji, spor, ekonomi, sağlık, bilim ve eğlence kategorileri
- Kullanıcının ilgi alanlarını seçebilmesi
- Anasayfada tüm kategorilerden haber gösterimi
- Kategoriye göre haber filtreleme
- NewsAPI.org üzerinden haber çekme
- API anahtarını `.env` dosyasında saklama
- Form validasyonu ve hata mesajları
- Haberler yüklenirken skeleton görünümü
- Responsive arayüz

## Kurulum

Projeyi indirdikten sonra bağımlılıkları yükleyin:

```bash
npm install
```

`.env.example` dosyasını backend ve frontend için kopyalayın:

```bash
cp .env.example server/.env
cp .env.example client/.env
```

Windows PowerShell için:

```powershell
Copy-Item .env.example server/.env
Copy-Item .env.example client/.env
```

`server/.env` dosyasını kendi bilgilerinize göre düzenleyin:

```env
PORT=4000
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=guclu-ve-uzun-bir-secret
NEWS_API_KEY=NewsAPI.org api anahtariniz
NEWS_COUNTRY=us
```

`client/.env` dosyası:

```env
VITE_API_URL=http://localhost:4000/api
```

## Çalıştırma

Projeyi geliştirme modunda başlatmak için:

```bash
npm run dev
```

Backend varsayılan olarak şu adreste çalışır:

```txt
http://localhost:4000
```

Frontend genelde şu adreste açılır:

```txt
http://localhost:5173
```

Eğer `5173` portu doluysa Vite otomatik olarak başka bir port açabilir. Bu durumda terminalde yazan `Local` adresini kullanmak gerekir.

## Kontrol Komutları

```bash
npm run lint
npm run build
```

## Kullanıcı Verileri

Bu projede kullanıcı verileri basit olması için local JSON dosyasında tutuluyor:

```txt
server/data/users.json
```

Kullanıcı kayıt olduğunda bu dosya otomatik oluşur. Şifreler dosyada düz metin olarak tutulmaz, `bcryptjs` ile hashlenmiş şekilde saklanır.

`server/data/*.json` dosyaları `.gitignore` içinde olduğu için GitHub'a gönderilmez.

## API Bilgisi

Kullanılan temel endpointler:

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/me
PUT  /api/preferences
GET  /api/news
```

Haber çekme örneği:

```http
GET /api/news?categories=technology,sports&q=ai&pageSize=12
Authorization: Bearer <jwt>
```

## Güvenlik Notu

NewsAPI anahtarı frontend tarafında kullanılmıyor. API istekleri backend üzerinden yapılıyor. Böylece API key `.env` dosyasında kalıyor ve GitHub'a gönderilmiyor.

## Not

API anahtarı girilmezse uygulama demo haberlerle çalışabilir. Gerçek haberleri görmek için `server/.env` dosyasına geçerli bir NewsAPI.org anahtarı eklenmelidir.
