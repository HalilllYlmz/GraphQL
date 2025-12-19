# 📚 Full Stack GraphQL Kütüphane Uygulaması

Bu proje, GraphQL öğrenim süreci kapsamında geliştirilmiş Full Stack bir uygulamadır.
Yazarlar ve kitaplar arasında ilişkisel bir veritabanı yapısı kullanır.

## 🚀 Proje Mimarisi

* **Backend:** Node.js, Apollo Server, GraphQL, Prisma ORM
* **Database:** PostgreSQL (Docker üzerinde çalışır)
* **Frontend:** React (Vite + TypeScript), Apollo Client

---

## 🛠️ Kurulum ve Çalıştırma

Projeyi yeni bir bilgisayara klonladıktan sonra şu adımları takip edin:

### 1. Backend (Server) Kurulumu

Önce sunucuyu ve veritabanını ayağa kaldırmalıyız.

```bash
cd server

# 1. Paketleri yükle
npm install

# 2. Docker ile Veritabanını Başlat
docker-compose up -d

# 3. .env Dosyasını Oluştur
# (Güvenlik gereği git'e atılmadı, kök dizine .env dosyası açıp içine şunu yazın:)
# DATABASE_URL="postgresql://admin:password123@localhost:5432/bookdb?schema=public"

# 4. Veritabanı Tablolarını Oluştur
npx prisma db push

# 5. Sunucuyu Başlat
npm run dev
# Veya: npx ts-node index.ts