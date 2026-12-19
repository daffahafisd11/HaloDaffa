# HaloDaffa — Daffa Hafisd Prabowo | Developer Portfolio

Portfolio developer full-stack bilingual (**Indonesia** & **English**) milik **Daffa Hafisd Prabowo** yang menggabungkan portofolio editorial modern, Mode Terminal Linux yang aman, Mini Games interaktif, sistem audio opsional, pendamping interaktif **Deva**, serta **Admin Dashboard** terpisah berbasis **PostgreSQL**.

---

## 1. Ringkasan Proyek

**HaloDaffa** dibangun menggunakan arsitektur **Laravel 13 + Inertia.js + React + TypeScript + Tailwind CSS + PostgreSQL** sebagai satu kesatuan aplikasi full-stack tanpa backend terpisah. Halaman publik memakai estetika dark editorial yang terstruktur, sedangkan halaman manajemen konten berada di Admin Dashboard terpisah di `/admin`.

---

## 2. Fitur Utama

- **Pemisahan Portofolio Editorial Soft Light & VS Code-Inspired Workspace**:
  - **Halaman Portofolio Utama** (`/`, `/about`, `/skills`, `/projects`, `/certificates`, `/experience`, `/contact`) menggunakan palet **Soft Light Editorial** yang hangat (`#F6F5F1`, `#EFEEE8`, `#FFFFFF`, teks `#252821`, aksen olive `#68765B` & warm brown `#B18A64`) tanpa layout IDE.
  - **Code Execution Reload Animation** ([DevaLoadingScreen.tsx](file:///d:/laragon/www/HaloDaffa/resources/js/features/deva/components/DevaLoadingScreen.tsx)): Animasi pembuka bertema eksekusi kode dengan syntax highlighting saat halaman dimuat ulang (tidak diulang saat navigasi internal Inertia, menghormati `prefers-reduced-motion`, dan dapat dilewati).
  - **Workspace Khusus** (`/workspace`): Pengalaman interaktif bernuansa VS Code yang terisolasi pada rute `/workspace`, lengkap dengan Activity Bar, Explorer Sidebar (`HALODAFFA`), Editor Tabs, Breadcrumb, Integrated Terminal bawah yang dapat di-resize, dan Status Bar.
- **Portofolio Visual Publik**:
  - **Beranda** (`/`) dengan 7 bagian terstruktur: Hero + animasi Global Spin & Layered Waves, pratinjau Tentang, Keahlian Teknis, Proyek Pilihan, Lini Masa Pengalaman, Galeri Sertifikat, dan ajakan Kontak.
  - **Tentang Saya** (`/about`) yang mempertahankan **JSON Profile Viewer** interaktif langsung dari data database PostgreSQL (`JsonProfileViewer`).
  - **Keahlian Teknis** (`/skills`) dikelompokkan berdasarkan kategori tanpa progress bar persentase palsu.
  - **Proyek & Studi Kasus** (`/projects`, `/projects/{slug}`) lengkap dengan 12 bagian detail (overview, latar belakang, masalah, tujuan, fitur, arsitektur, basis data, stack, galeri screenshot + lightbox, tantangan & solusi, tautan repo/demo). Termasuk data awal **RANUSA**, **Kampung Trimulyo**, dan **Perpus Pintar**.
  - **Sertifikat** (`/certificates`) dengan filter kategori dan modal/lightbox pratinjau penuh.
  - **Pengalaman** (`/experience`) dalam format lini masa.
  - **Kontak** (`/contact`) dengan validasi sisi klien & server, proteksi CSRF, honeypot anti-spam, rate limiting (`throttle:6,1`), serta penyimpanan pesan ke PostgreSQL.
- **Sistem Bilingual Penuh (ID | EN)**:
  - Bahasa Indonesia (`id`) sebagai default; pengunjung dapat beralih ke English (`en`) via `ID | EN` (`POST /locale`) dengan persistensi session, cookie, dan `localStorage`, lengkap dengan pembaruan `html[lang]` dan metadata SEO.
- **Mode Terminal Aman** (`/terminal`):
  - Command interpreter internal (tidak pernah menjalankan OS shell maupun mengekspos env/filesystem server) berbasis data PostgreSQL nyata.
  - Mendukung perintah: `help`, `about`, `whoami`, `skills`, `projects`, `certificates`, `experience`, `contact`, `games`, `neofetch`, `date`, `clear`, `exit`, serta perintah `deva` (`deva hello`, `deva help`, `deva projects`, `deva guide`, `deva hide`, `deva show`, `deva tour`).
- **Pendamping Robot Deva & Audio Web**:
  - Maskot robot orisinal **Deva** dengan 8 state interaksi (`idle`, `greeting`, `thinking`, `speaking`, `navigation`, `success`, `error`, `hidden`), tur terpandu, bantuan kontekstual, dan dapat diminimalkan/dipulihkan.
  - Efek suara berbasis Web Audio API (tanpa autoplay; hanya aktif setelah interaksi pengguna) dengan kontrol volume master dan preferensi per kategori di `localStorage`.
- **Mini Games Interaktif** (`/games`):
  - 4 permainan yang mendukung keyboard desktop maupun kontrol sentuh mobile: **Snake Klasik**, **Ketik Kode**, **Puzzle Terminal**, dan **Memory Match**.
- **Admin Dashboard Terpisah** (`/admin`):
  - Autentikasi admin aman tanpa registrasi publik, rate limiting login (`throttle:5,1`), middleware `auth` + `admin`.
  - Statistik dashboard langsung dari PostgreSQL dan CRUD bilingual penuh untuk Profil/About, Kategori & Keahlian, Proyek & Galeri Gambar, Sertifikat, Pengalaman, Pesan Kontak (read/unread/archived/delete), Pengaturan Situs, Tautan Sosial, Terjemahan, dan Dialog Deva.
- **SEO & Keamanan**:
  - `/sitemap.xml`, `/robots.txt`, Open Graph, Twitter Card, Canonical URL, halaman error kustom (`ErrorPage` untuk 403/404/500/503), serta upload media tervalidasi (`MediaService`, maks 4MB JPG/PNG/WEBP).

---

## 3. Tech Stack

- **Backend**: PHP `^8.3`, Laravel `^13.17`, Inertia Laravel `^3.8`
- **Database**: PostgreSQL (utama di development, testing, dan production)
- **Frontend**: React 19, `@inertiajs/react`, TypeScript, Tailwind CSS v4, Lucide Icons, Framer Motion
- **Testing**: PHPUnit `^12.5` (Laravel Feature Tests dengan PostgreSQL), Vitest `^5.1` + Testing Library

---

## 4. Ringkasan Arsitektur

- `app/Http/Controllers/PublicPortfolioController.php`: Mengirim seluruh data publik bilingual & metadata SEO ke halaman Inertia di `resources/js/Pages/Public/*`.
- `app/Http/Controllers/Admin/*`: Mengelola autentikasi dan operasi CRUD admin ke halaman Inertia di `resources/js/Pages/Admin/*`.
- `app/Http/Middleware/SetLocale.php` & `HandleInertiaRequests.php`: Mengatur bahasa aktif dan membagikan data bersama (settings, social links, dialog Deva, terjemahan DB).
- `app/Services/MediaService.php`: Menangani upload gambar secara aman pada disk `public`.
- `resources/js/features/deva/*` & `resources/js/features/audio/*`: Mesin asisten Deva dan audio Web API yang persisten melalui `PublicLayout`.

---

## 5. Struktur Basis Data PostgreSQL

Tabel yang dibuat melalui migrasi di `database/migrations/`:

- `users` (dilengkapi kolom `is_admin`)
- `profiles` (identitas HaloDaffa, biodata bilingual, workstation JSON, avatar)
- `skill_categories` & `skills`
- `projects` & `project_images` (mendukung soft deletes)
- `certificates`
- `experiences`
- `social_links`
- `contact_messages` (status `unread`/`read`/`archived`, IP, soft deletes)
- `website_settings`
- `translations`
- `deva_dialogues`

---

## 6. Persyaratan Sistem

- PHP **8.3+** dengan ekstensi: `pdo_pgsql`, `pgsql`, `mbstring`, `openssl`, `fileinfo`, `ctype`, `json`, `tokenizer`, `xml`
- Composer **2.x**
- Node.js **20+** & npm **10+**
- PostgreSQL **14+**

---

## 7. Instalasi Awal

```bash
# 1. Masuk ke direktori proyek
cd HaloDaffa

# 2. Instal dependensi PHP dan JavaScript
composer install
npm install

# 3. Salin konfigurasi environment
cp .env.example .env

# 4. Buat application key Laravel
php artisan key:generate

# 5. Buat symlink storage publik untuk upload gambar admin
php artisan storage:link
```

---

## 8. Pengaturan PostgreSQL & Environment (`.env`)

1. Buat database PostgreSQL untuk aplikasi dan pengujian:

```sql
CREATE DATABASE halodaffa;
CREATE DATABASE halodaffa_test;
```

2. Sesuaikan variabel database pada `.env`:

```env
APP_NAME=HaloDaffa
APP_LOCALE=id
APP_FALLBACK_LOCALE=en

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=halodaffa
DB_USERNAME=postgres
DB_PASSWORD=password_postgresql_anda

FILESYSTEM_DISK=public
```

Pastikan pula `phpunit.xml` mengarah ke database pengujian `halodaffa_test` dengan kredensial PostgreSQL lokal Anda.

---

## 9. Migrasi & Seeder Database

```bash
# Menjalankan semua tabel dari database kosong
php artisan migrate

# Mengisi data awal HaloDaffa (bersifat idempotent, aman dijalankan ulang)
php artisan db:seed
```

---

## 10. Membuat Akun Admin Pertama

Aplikasi ini **tidak membuka registrasi admin publik** dan **tidak menyematkan password admin bawaan** di kode. Buat akun admin melalui command Artisan berikut:

```bash
php artisan halodaffa:create-admin
```

Atau dengan opsi non-interaktif:

```bash
php artisan halodaffa:create-admin --name="Daffa Hafisd Prabowo" --email="admin@domainanda.com" --password="PasswordKuatMinimal10Karakter!"
```

Setelah selesai, masuk ke Admin Dashboard melalui `/admin/login`.

---

## 11. Menjalankan Server Development

Untuk menjalankan Laravel + Vite secara bersamaan:

```bash
composer run dev
```

Atau jalankan di dua terminal terpisah:

```bash
php artisan serve
npm run dev
```

---

## 12. Build Frontend & Testing

```bash
# Type-check TypeScript
npx tsc --noEmit

# Build aset produksi Vite
npm run build

# Pengujian frontend (Vitest)
npm test

# Pengujian backend + PostgreSQL (PHPUnit / Laravel Test)
php artisan test
```

---

## 13. Persiapan & Konfigurasi Production

1. Set variabel `.env` production secara aman:
   ```env
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://domain-anda.com
   SESSION_SECURE_COOKIE=true
   LOG_LEVEL=warning
   ```
2. Jalankan build & optimasi cache Laravel:
   ```bash
   composer install --no-dev --optimize-autoloader
   npm ci
   npm run build
   php artisan migrate --force
   php artisan db:seed --force
   php artisan storage:link
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

---

## 14. Panduan Deployment (Nginx + PHP-FPM + PostgreSQL + HTTPS)

1. Arahkan root web server (Nginx/Apache) ke direktori **`public/`** (jangan arahkan ke root proyek).
2. Contoh blok `location` Nginx untuk Laravel:
   ```nginx
   location / {
       try_files $uri $uri/ /index.php?$query_string;
   }
   ```
3. Pastikan direktori `storage/` dan `bootstrap/cache/` dapat ditulis oleh user PHP-FPM (`www-data`).
4. Aktifkan **HTTPS** (misalnya via Certbot / Let's Encrypt atau Cloudflare SSL Full Strict) serta atur `APP_URL=https://...` dan `SESSION_SECURE_COOKIE=true`.
5. Jika menggunakan queue worker (`QUEUE_CONNECTION=database`), jalankan `php artisan queue:work` di bawah Supervisor.

---

## 15. Troubleshooting

- **Gambar upload admin tidak muncul**: Jalankan `php artisan storage:link` dan pastikan `APP_URL` di `.env` sesuai dengan host yang diakses.
- **Error koneksi PostgreSQL (`could not find driver`)**: Aktifkan ekstensi `pdo_pgsql` dan `pgsql` di `php.ini`.
- **Halaman blank setelah update JS**: Jalankan `npm run build` dan bersihkan cache browser atau cache Laravel (`php artisan optimize:clear`).
- **Terkunci setelah salah login admin 5x**: Tunggu 1 menit sesuai batas `throttle:5,1` pada route `/admin/login`.
