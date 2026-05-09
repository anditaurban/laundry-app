# Struktur Aplikasi

## `index.html`

Shell utama aplikasi, halaman login, layout responsive, navigasi role-aware, dashboard, order, customer, layanan, karyawan, pembayaran, pickup/delivery, laporan, promo, dan pengaturan.

## `assets/js/app.js`

State Alpine.js untuk login API, token, authorization menu berbasis role, filter, pencarian, pembuatan invoice, CRUD order/customer/layanan/staff/promo, update status order, pembayaran, dan delivery tracking.

## `assets/js/postman_collection.json`

Referensi endpoint REST API yang dipakai frontend: auth, orders, payments, generic resources, dan reports.

## `assets/css/styles.css`

Polish visual di luar utility Tailwind: scrollbar, print invoice, dan state focus.

## `assets/data/schema.sql`

Skema database awal sesuai PRD, termasuk tabel pendukung untuk outlet, staff, delivery, promo, dan membership.

## `assets/data/mysql_laundry_management.sql`

Skema MySQL 8.0 lengkap, seed data, view KPI/laporan keuangan, dan contoh query CRUD untuk authentication, customer, layanan, order, pembayaran, staff, delivery, expense, promo, pengaturan, dan notifikasi WhatsApp.
