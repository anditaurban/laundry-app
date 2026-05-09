# PRD - Web Aplikasi Manajemen Laundry

## 1. Overview Produk

Web aplikasi manajemen laundry adalah sistem berbasis web untuk membantu
operasional bisnis laundry mulai dari pencatatan order, manajemen
pelanggan, laporan keuangan, hingga delivery tracking.

### Tujuan Produk

-   Mempermudah operasional laundry
-   Mengurangi human error
-   Mempercepat proses transaksi
-   Mempermudah monitoring bisnis

------------------------------------------------------------------------

## 2. User Roles

### Admin

Hak akses penuh terhadap seluruh sistem.

### Kasir

Mengelola order dan pembayaran.

### Operator

Mengelola proses laundry.

### Owner

Melihat laporan dan analytics.

------------------------------------------------------------------------

## 3. Fitur Utama

## Dashboard

### Fitur:

-   Statistik order
-   Pendapatan
-   Order aktif
-   Order selesai
-   Customer baru

### KPI:

-   Total order
-   Total omset
-   Total pelanggan

------------------------------------------------------------------------

## Manajemen Order

### Create Order

Field: - Invoice otomatis - Nama customer - Nomor HP - Alamat - Berat
laundry - Layanan - Harga/kg - Total harga - Catatan

### Status Order

-   Diterima
-   Dicuci
-   Dikeringkan
-   Disetrika
-   Siap diambil
-   Selesai
-   Diantar

### Fitur tambahan

-   Search order
-   Filter status
-   Print invoice
-   Edit order
-   Cancel order

------------------------------------------------------------------------

## Manajemen Pelanggan

### Fitur:

-   Tambah customer
-   Edit customer
-   Histori transaksi
-   Membership
-   Point reward

Data: - Nama - Telepon - Alamat - Total transaksi

------------------------------------------------------------------------

## Manajemen Layanan

### Fitur:

-   Tambah layanan
-   Edit layanan
-   Hapus layanan

Jenis layanan: - Cuci Kering - Cuci Setrika - Setrika Saja - Dry
Cleaning - Express

Data: - Nama layanan - Harga - Durasi

------------------------------------------------------------------------

## Manajemen Karyawan

### Fitur:

-   Data staff
-   Shift kerja
-   Role management

Data: - Nama - Kontak - Role

------------------------------------------------------------------------

## Pembayaran

### Payment Method:

-   Cash
-   Transfer
-   QRIS
-   E-wallet

### Status:

-   Paid
-   Unpaid
-   Partial

------------------------------------------------------------------------

## Pickup & Delivery

### Fitur:

-   Request pickup
-   Jadwal pickup
-   Delivery tracking
-   Status delivery

Status: - Pickup - Process - Delivery - Completed

------------------------------------------------------------------------

## Laporan

### Laporan Keuangan:

-   Harian
-   Mingguan
-   Bulanan
-   Tahunan

### Export:

-   PDF
-   Excel

------------------------------------------------------------------------

## Notifikasi

### WhatsApp:

-   Order diterima
-   Order selesai
-   Reminder pickup

------------------------------------------------------------------------

## Promo & Voucher

### Fitur:

-   Diskon
-   Voucher
-   Cashback

------------------------------------------------------------------------

## Pengaturan Sistem

### Pengaturan:

-   Profil outlet
-   Harga layanan
-   Printer invoice
-   Template invoice

------------------------------------------------------------------------

## 4. Database Schema

### users

-   id
-   name
-   email
-   password
-   role

### customers

-   id
-   name
-   phone
-   address

### services

-   id
-   name
-   price
-   duration

### orders

-   id
-   invoice
-   customer_id
-   service_id
-   weight
-   total
-   status

### payments

-   id
-   order_id
-   method
-   amount
-   status

### expenses

-   id
-   title
-   amount
-   date

------------------------------------------------------------------------

## 5. Non Functional Requirements

### Security

-   Authentication
-   Authorization
-   Encrypted password

### Performance

-   Fast loading
-   Responsive UI

### Scalability

-   Multi outlet support

------------------------------------------------------------------------

## 6. Tech Stack

Frontend: - HTML - Tailwind CSS - Alpine.js
