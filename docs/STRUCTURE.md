# Struktur Aplikasi

## `index.html`

Shell utama aplikasi, halaman login, layout responsive, navigasi role-aware, dashboard, order, customer, layanan, karyawan, pembayaran, pickup/delivery, laporan, promo, dan pengaturan.

## `assets/js/app.js`

State Alpine.js untuk data dummy, login demo, authorization menu berbasis role, filter, pencarian, pembuatan invoice, CRUD ringan, perubahan status order, pembayaran, dan ringkasan laporan.

## `assets/css/styles.css`

Polish visual di luar utility Tailwind: scrollbar, print invoice, dan state focus.

## `assets/data/schema.sql`

Skema database awal sesuai PRD, termasuk tabel pendukung untuk outlet, staff, delivery, promo, dan membership.
