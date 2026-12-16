# 🎣 FishGear — Sistem Informasi E-Commerce Toko Alat Pancing

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)

**FishGear** adalah aplikasi web *e-commerce* perlengkapan memancing yang dirancang untuk mendigitalkan proses penjualan dari toko fisik menjadi platform daring dengan model satu penjual (*Admin*) ke banyak pembeli (*User*). Platform ini memudahkan pemancing mencari alat pancing berdasarkan kebutuhan teknis (kategori, medan/lokasi mancing, merek, dan rentang harga) sekaligus mempermudah pemilik toko dalam mengelola inventaris, transaksi, ongkos kirim, pembayaran otomatis, hingga laporan keuangan.

---

## ✨ Fitur Utama

### 👤 Pembeli (*User*)
* **Autentikasi & Verifikasi OTP:** Registrasi akun baru dengan verifikasi kode OTP melalui email, login, serta pemulihan kata sandi (*Lupa Password*).
* **Katalog & Filter Teknis Lanjutan:** Penjelajahan katalog publik tanpa login dengan filter spesifik berdasarkan **Kategori** (Joran, Reel, Senar, Umpan, Kail, Aksesoris), **Lokasi Mancing** (Air Tawar, Air Asin/Laut, Kolam), **Merek**, dan **Rentang Harga**.
* **Paket Promo / Bundle Hemat:** Pembelian paket siap mancing (*Bundle*) dengan perhitungan potongan diskon otomatis saat ditambahkan ke keranjang.
* **Keranjang & Checkout Terintegrasi:** Pengelolaan kuantitas barang, pengisian alamat pengiriman, estimasi ongkos kirim otomatis melalui **RajaOngkir API**, dan pembayaran daring otomatis via **Midtrans Payment Gateway** (QRIS, Virtual Account, E-Wallet, Kartu) maupun unggah bukti transfer manual.
* **Pelacakan Pesanan & Ulasan:** Pantau progres status pesanan secara *real-time* (*Menunggu Pembayaran $\rightarrow$ Diproses $\rightarrow$ Dikirim + Nomor Resi $\rightarrow$ Selesai*) serta pemberian rating dan ulasan produk.

### 🛠️ Pemilik Toko (*Admin*)
* **Dashboard Ringkasan Bisnis:** Visualisasi metrik penjualan harian, grafik tren penjualan, dan daftar produk terlaris.
* **Manajemen Produk & Kategori (CRUD):** Pengelolaan stok, harga, deskripsi, spesifikasi teknis, status produk, serta manajemen promo/bundle dengan tombol *toggle* aktif/non-aktif instan.
* **Manajemen Pesanan & Pengiriman:** Verifikasi bukti pembayaran pembeli, pembaruan status pesanan, dan input nomor resi pengiriman.
* **Laporan Penjualan Dinamis:** Filter laporan berdasarkan periode tanggal, tampilan tabel dan diagram batang, serta fitur ekspor laporan ke **PDF** dan **Excel (CSV)**.

---

## 🏗️ Arsitektur & Teknologi yang Digunakan

* **Backend:** PHP (Laravel Framework)
* **Frontend:** Blade / Modern Web UI, Tailwind CSS, Vite
* **Database:** MySQL / Relational Database (11 Tabel Terintegrasi)
* **Integrasi API Eksternal:**
  * **Midtrans API (Sandbox):** Pemrosesan transaksi pembayaran daring dan status pembayaran otomatis.
  * **RajaOngkir API:** Perhitungan estimasi tarif ongkos kirim dan layanan ekspedisi.

---

## 🗄️ Struktur Basis Data

Sistem ini menggunakan **11 tabel relasional** yang saling terhubung:
1. `admin` — Data pengelola toko dan kredensial autentikasi admin.
2. `store_location` — Informasi profil dan koordinat lokasi toko fisik.
3. `pelanggan` — Data profil pembeli beserta status verifikasi OTP email.
4. `kategori` — Kategori perlengkapan pancing (Joran, Reel, Senar, Umpan, Kail, Aksesoris).
5. `produk` — Katalog barang beserta stok, harga, merek, lokasi mancing, dan spesifikasi teknis.
6. `promo` — Penawaran diskon dan paket *bundle* siap mancing.
7. `keranjang` — Penyimpanan item belanja sementara milik pelanggan.
8. `orders` — Data utama (*header*) transaksi pesanan, ongkir, status, dan nomor resi.
9. `detail_order` — Rincian item produk dan subtotal pada setiap pesanan.
10. `history_order` — Log riwayat perubahan status pesanan beserta stempel waktu.
11. `ulasan` — Rating (1–5) dan komentar ulasan produk dari pembeli.

---

## 🚀 Panduan Instalasi & Menjalankan Proyek (Lokal)

1. **Clone repositori ini:**
   ```bash
   git clone [https://github.com/Rafael-257-cyber/PPL-E_4_toko-pancing.git](https://github.com/Rafael-257-cyber/PPL-E_4_toko-pancing.git)
   cd PPL-E_4_toko-pancing
   ```

2. **Instal dependensi PHP dan JavaScript:**
   ```bash
   composer install
   npm install
   ```

3. **Konfigurasi file environment (`.env`):**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Sesuaikan konfigurasi database (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`) serta kunci API **Midtrans** dan **RajaOngkir** di file `.env`.

4. **Migrasi & Seeding Database:**
   ```bash
   php artisan migrate --seed
   ```

5. **Jalankan server pengembangan:**
   ```bash
   # Terminal 1
   php artisan serve

   # Terminal 2
   npm run dev
   ```
