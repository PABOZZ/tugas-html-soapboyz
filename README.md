# Tugas Web Programming - Soapboyz Laundry

**Nama:** Muh. Dzaky Mushaddaq
**NIM:** 1302223082

## Deskripsi Proyek
Proyek ini adalah sistem antarmuka (UI) untuk manajemen operasional "Soapboyz Laundry". Pada tugas ini, struktur proyek telah dimigrasikan dari HTML/CSS statis menjadi aplikasi modern berbasis **React (Vite)**.

## Alasan Pemilihan Tailwind CSS
Dalam proyek ini, saya memilih menggunakan **Tailwind CSS** sebagai *framework* penataan gaya (*styling*) dengan alasan utama berikut:
1. **Utility-First & Kecepatan:** Tailwind memungkinkan pembuatan desain secara langsung di dalam file HTML/JSX tanpa perlu bolak-balik membuat *class* di file CSS terpisah. Ini sangat mempercepat proses *development*.
2. **Responsivitas yang Mudah:** Pembuatan desain yang responsif untuk berbagai ukuran layar (Desktop dan Mobile) menjadi sangat praktis hanya dengan menambahkan *prefix* seperti `md:` atau `lg:` pada *class* utilitasnya.
3. **Desain Konsisten:** Tailwind menyediakan sistem ukuran, warna, dan spasi yang sudah terstandarisasi, sehingga hasil antarmuka (UI) terlihat jauh lebih konsisten, rapi, dan modern.

## Cara Menjalankan Proyek (Lokal)
1. Pastikan Node.js sudah terinstal.
2. Buka terminal di direktori proyek ini.
3. Jalankan perintah `npm install` untuk mengunduh semua *dependencies*.
4. Jalankan perintah `npm run dev` untuk menyalakan *server* lokal.
5. Buka tautan `http://localhost:5173/` di *browser*.

## Implementasi AJAX dan API Eksternal (Tugas Pekan 7)

**1. Endpoint API yang Dipakai:**
Saya menggunakan API *mock* publik dari JSONPlaceholder dengan *endpoint* `https://jsonplaceholder.typicode.com/users`. Alasan pemilihan *endpoint* ini adalah karena struktur datanya (berisi objek profil, nama, email, dan alamat kota) sangat relevan untuk disimulasikan sebagai "Data Member Loyal" pada sistem manajemen Soapboyz Laundry.

**2. Pola Penanganan Loading & Error:**
Saya menggunakan 3 *state* React untuk mengontrol siklus *fetch* data, yaitu `members` (untuk menyimpan data), `loading` (boolean), dan `error` (menyimpan pesan *error*). 
- **Fungsi Penanganan:** Saya menempatkan logika `fetch()` asinkron di dalam fungsi `fetchMembers()`. 
- **Loading:** Pada awal fungsi, `setLoading(true)` dipanggil. Di UI, ini direspons dengan merender komponen indikator "*Sedang memuat data...*".
- **Error & Interaksi:** Jika *response* tidak ok atau koneksi gagal, blok `catch (err)` akan menangkap *error* dan menyimpannya di *state* `error`. Hal ini memicu *conditional rendering* yang menampilkan pesan kegagalan beserta tombol **"Coba Lagi"**. Tombol ini diberi *event handler* `onClick={fetchMembers}` untuk memanggil ulang API jika ditekan.
- **Pembersihan:** Blok `finally` memastikan `setLoading(false)` dijalankan apapun hasil akhirnya.

## Soapboyz Laundry - Fullstack Web Application (Tugas Bab 9)

**Deskripsi Proyek:**
Soapboyz Laundry adalah aplikasi manajemen pesanan layanan cuci sepatu berbasis web. Pada tahap ini, aplikasi telah dikembangkan menjadi arsitektur *fullstack* yang menghubungkan *frontend* **React + Tailwind CSS** dengan *backend* **NestJS (struktur MVC)**.

**Fitur Backend & Integrasi:**
- **Resource Utama (`orders`):** Mengelola data pesanan (`id`, `customerName`, `service`, `price`, `status`, `isPaid`).
- **Arsitektur MVC & CRUD:** Implementasi `OrdersController` dan `OrdersService` dengan penyimpanan *array* di memori untuk operasi `GET`, `POST`, `PATCH`, dan `DELETE`.
- **Validasi & Exception Handling:** Menggunakan `CreateOrderDto` & `UpdateOrderDto` dengan `ValidationPipe` global, serta penanganan *error* `NotFoundException` (404) dan `ConflictException` (409).
- **Dokumentasi Pengujian:** Seluruh *screenshot* pengujian REST Client dan alur CRUD *frontend* tersimpan di folder `docs/screenshots/`.

## Soapboyz Laundry - Integrasi PostgreSQL & Prisma ORM (Tugas Bab 10)

**Deskripsi Proyek:**
Soapboyz Laundry adalah aplikasi manajemen pesanan layanan cuci sepatu berbasis web dengan arsitektur *fullstack* yang menghubungkan *frontend* **React + Tailwind CSS** dengan *backend* **NestJS** dan basis data **PostgreSQL** menggunakan **Prisma ORM**.

**Pembaruan & Fitur Bab 10:**
- **Basis Data & ORM:** Menggunakan **PostgreSQL 18** lokal (`soapboyz_laundry`) yang terhubung melalui **Prisma ORM v6**.
- **Model & Migrasi:** Entitas utama `Order` (`id`, `customerName`, `service`, `price`, `status`, `isPaid`, `createdAt`) didefinisikan pada `backend/prisma/schema.prisma` dan dimigrasikan menggunakan `npx prisma migrate dev`.
- **Persistensi Data (`PrismaService`):** Menggantikan penyimpanan *array* sementara dengan injeksi `PrismaService` ke `OrdersService` tanpa mengubah kode *controller*, sehingga seluruh operasi CRUD (`GET`, `POST`, `PATCH`, `DELETE`) tersimpan permanen di database meskipun server di-*restart*.
- **Query Lanjutan (Statistik):** Endpoint `GET /orders/stats` memanfaatkan `prisma.order.count()` dan filter `where` untuk menghitung ringkasan total pesanan, status pengerjaan, dan status pembayaran.

**Cara Menjalankan Proyek:**
1. **Backend (`backend/`):**
   ```bash
   cd backend
   npm install
   npx prisma migrate dev
   npm run start:dev