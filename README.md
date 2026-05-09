# Laundry Management App

Aplikasi frontend statis untuk manajemen operasional laundry berdasarkan `PRD-Laundry-Management.md`.

## Struktur

```text
.
|-- index.html
|-- assets/
|   |-- css/
|   |   `-- styles.css
|   |-- data/
|   |   |-- mysql_laundry_management.sql
|   |   `-- schema.sql
|   `-- js/
|       `-- app.js
|-- docs/
|   `-- STRUCTURE.md
`-- PRD-Laundry-Management.md
```

## Menjalankan

Buka `index.html` langsung di browser. Aplikasi memakai Tailwind CSS dan Alpine.js dari CDN.

## Integrasi API

Frontend sudah terhubung ke endpoint pada [assets/js/postman_collection.json](assets/js/postman_collection.json).

- Default API Base URL: `http://localhost:3000`
- URL bisa diganti dari form login.
- Login mengirim payload JSON `{ "email": "...", "password": "..." }` ke `/api/auth/login`.
- Token login disimpan di `localStorage` dan dikirim sebagai `Authorization: Bearer <token>`.
- CRUD memakai endpoint `/api/orders`, `/api/payments`, dan `/api/resources/:resource`.

## Database

Gunakan [assets/data/mysql_laundry_management.sql](assets/data/mysql_laundry_management.sql) untuk MySQL 8.0. File ini berisi schema, seed data, view laporan, dan contoh query CRUD sesuai PRD.
