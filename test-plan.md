# Test Plan – QA Testing Engineer Study Case

**Versi:** 1.0  
**Tanggal:** 2026-05-28  
**Dibuat oleh:** [Ihsan Triyadi]  
**Status:** Draft

---

## 1. Scope

### 1.1 Yang Akan Diuji

#### Target 1 – SauceDemo (Web UI)
| Area | Fitur |
|------|-------|
| Authentication | Login dengan semua akun yang tersedia, logout |
| Product List | Tampilan produk, sorting (A-Z, Z-A, harga), navigasi ke detail |
| Product Detail | Informasi produk, tombol add to cart dari halaman detail |
| Shopping Cart | Tambah item, hapus item, badge counter, continue shopping |
| Checkout | Input form (step 1), ringkasan order (step 2), konfirmasi selesai (step 3) |
| Cross-user Behavior | Perbedaan behavior antar akun (problem_user, performance_glitch_user) |

#### Target 2 – Restful-Booker (REST API)
| Endpoint | Metode |
|----------|--------|
| `/auth` | POST – generate token |
| `/booking` | GET – list semua booking |
| `/booking` | POST – buat booking baru |
| `/booking/{id}` | GET – detail booking |
| `/booking/{id}` | PUT – update booking |
| `/booking/{id}` | DELETE – hapus booking |

### 1.2 Yang Tidak Diuji (Out of Scope)

| Item | Alasan |
|------|--------|
| Performance / Load Testing | Di luar scope studi kasus ini |
| Security Testing (OWASP, penetration) | Di luar scope studi kasus ini |
| Mobile Testing | Tidak ada requirement mobile |
| PATCH `/booking/{id}` | Tidak tercantum sebagai deliverable utama; akan diuji sebagai exploratory jika waktu memungkinkan |
| Registrasi akun baru di SauceDemo | Fitur tidak tersedia di aplikasi ini |
| Integrasi CI/CD | Optional/bonus, tidak wajib |

---

## 2. Pendekatan Testing

### 2.1 Jenis Testing

| Jenis | Target | Deskripsi |
|-------|--------|-----------|
| **Functional Testing** | UI + API | Memastikan setiap fitur bekerja sesuai spesifikasi |
| **Negative Testing** | UI + API | Input tidak valid, credential salah, token expired/tidak ada |
| **Boundary/Edge Case Testing** | UI + API | Input kosong, karakter spesial, field melebihi batas, ID tidak ada |
| **Exploratory Testing** | UI | Menjelajahi bug yang sengaja ditanam di SauceDemo (problem_user) |
| **Regression Smoke** | UI | Verifikasi flow utama end-to-end: login → add to cart → checkout |
| **API Contract Testing** | API | Validasi struktur response (field, tipe data, status code) |

### 2.2 Strategi Prioritas Test

Testing dilakukan secara **risk-based**: area dengan dampak bisnis tertinggi dan kemungkinan bug terbesar diuji lebih dahulu.

**Urutan eksekusi:**
1. Login (blocker – semua fitur lain bergantung pada ini)
2. Checkout end-to-end (flow utama revenue)
3. Cart (titik tengah antara browse dan checkout)
4. Product list & sorting
5. API testing (semua endpoint)
6. Exploratory untuk bug yang tersembunyi

---

## 3. Prioritas & Risk Assessment

| Area | Risk Level | Alasan |
|------|-----------|--------|
| Login / Authentication | 🔴 Critical | Semua fitur bergantung padanya; ada akun dengan kondisi berbeda (locked, problem, glitch) |
| Checkout Flow | 🔴 Critical | Core business flow; kegagalan di sini = kerugian langsung |
| Shopping Cart | 🟠 High | State management yang kompleks; rentan bug (badge count, item persistence) |
| Product Sorting & Filter | 🟡 Medium | Mudah rusak secara UI; problem_user diketahui memiliki isu di area ini |
| Product Detail | 🟡 Medium | Relatif sederhana, tapi bisa ada isu image/data di problem_user |
| API – Auth & Write Operations | 🔴 Critical | Token management; PUT/DELETE memerlukan autentikasi |
| API – Read Operations | 🟢 Low | GET umumnya lebih stabil; tapi tetap perlu validasi response schema |

---

## 4. Environment

| Item | Detail |
|------|--------|
| **OS** | Windows 11 / macOS Ventura (atau sesuaikan dengan environment kamu) |
| **Browser** | Google Chrome (latest), Firefox (latest) |
| **Tool – Manual Testing** | Browser DevTools, Postman v10+ |
| **Tool – Test Automation** | Playwright v1.x (Node.js 18+), TypeScript |
| **Tool – Test Management** | Markdown / Excel (lokal) |
| **Tool – Bug Evidence** | Screenshot via browser / Loom (screen recording) |
| **Target URL – UI** | https://www.saucedemo.com |
| **Target URL – API** | https://restful-booker.herokuapp.com |
| **Network** | Koneksi internet publik; tidak ada VPN/proxy khusus |

---

## 5. Exit Criteria

Testing dianggap **selesai** apabila seluruh kondisi berikut terpenuhi:

| # | Kriteria |
|---|----------|
| 1 | Minimal 20 test case telah ditulis dan dieksekusi |
| 2 | Semua test case untuk happy path pada fitur utama telah dijalankan |
| 3 | Minimal 5 test case negatif dan 3 boundary test telah dieksekusi |
| 4 | Minimal 3 bug report telah didokumentasikan dengan evidence |
| 5 | Postman collection mencakup semua 6 endpoint + 3 skenario negatif |
| 6 | Minimal 5 test case telah diotomasi dan dapat berjalan dengan `npx playwright test` |
| 7 | Test Summary Report telah ditulis |
| 8 | Semua deliverable telah di-push ke GitHub repository publik |

### Kondisi Penghenti (Suspension Criteria)

Testing akan **ditangguhkan sementara** jika:
- Aplikasi SauceDemo tidak dapat diakses (down) lebih dari 30 menit
- API Restful-Booker mengembalikan error 5xx secara konsisten (indikasi server issue)

Dalam kondisi tersebut, testing dilanjutkan dengan target yang masih tersedia dan didokumentasikan di Summary Report.

---

## 6. Asumsi & Dependensi

- Akun SauceDemo tersedia dan kredensial tidak berubah selama pengerjaan
- API Restful-Booker beroperasi normal (server publik, kadang tidak stabil)
- Tidak ada perubahan fitur atau deployment baru selama periode testing
- Data booking yang dibuat selama testing bersifat sementara dan dapat dihapus

---

## 7. Tools & Framework Rationale

| Tool | Alasan Dipilih |
|------|---------------|
| **Playwright** | Direkomendasikan di soal; mendukung multi-browser; auto-wait yang baik; TypeScript support native |
| **Postman** | Standard industri untuk API testing; mudah di-export sebagai .json; mendukung environment variable dan test script |
| **Markdown** | Portabel, mudah di-review di GitHub, tidak memerlukan software tambahan |

---

*Dokumen ini akan diperbarui jika ditemukan scope creep atau perubahan selama proses testing.*
