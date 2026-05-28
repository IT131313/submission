# Bagian 6: Test Summary Report

## 1. Ringkasan Eksekusi Test Case
* **Total Test Case:** 25
* **Pass:** 17
* **Fail:** 6
* **Blocked:** 2

## 2. Daftar Bug yang Ditemukan
Selama proses eksplorasi aplikasi SauceDemo, ditemukan 8 bug dengan rincian *severity* sebagai berikut:

| Bug ID | Area | Deskripsi Singkat | Severity |
| :--- | :--- | :--- | :--- |
| **BUG-003** | Checkout Form | Ketikan di field *Last Name* mengubah isi *First Name*, menyebabkan validasi *checkout* gagal. | **Critical** |
| **BUG-005** | Cart | Beberapa produk tidak bisa ditambahkan ke keranjang dan produk di dalam keranjang tidak dapat dihapus. | **Critical** |
| **BUG-001** | Checkout | Tombol *Checkout* tetap aktif dan bisa diproses meskipun keranjang belanja kosong. | **High** |
| **BUG-008** | Navigation | Setelah *login*, user (`performance_glitch_user`) langsung diarahkan ke detail produk, bukan halaman *inventory*, dengan performa yang sangat lambat. | **High** |
| **BUG-002** | Navigation | Menu navigasi "About" rusak dan tidak mengarah ke halaman Saucelabs. | **Medium** |
| **BUG-004** | Product List | Fungsi *sorting* pada daftar produk tidak bekerja. | **Medium** |
| **BUG-006** | Product Detail | Tombol "Add to Cart" di halaman detail produk tidak berubah menjadi "Remove" setelah diklik. | **Medium** |
| **BUG-007** | Authentication | *Error message* "Epic sadface" pada akun terkunci, tanpa adanya mekanisme *recovery* bagi *user*. | **Low** |

## 3. Area yang Tidak Sempat Diuji
Sesuai dengan batasan *scope* pengujian, beberapa area berikut tidak diuji pada fase ini:
* **Performance / Load Testing:** Difokuskan pada *functional* dan *UI testing* sesuai instruksi awal.
* **Security Testing Mendalam:** Tidak dilakukan pengujian *penetration testing* atau evaluasi OWASP karena di luar cakupan evaluasi utama.
* **Mobile Testing:** Pengujian secara eksklusif dilakukan pada *environment desktop* (Chrome browser pada Windows/macOS).

## 4. Rekomendasi Rilis
**Status: TIDAK LAYAK RILIS (Not Recommended for Release)**

**Alasan:**
Aplikasi e-commerce ini tidak layak dirilis ke fase *production* karena ditemukannya **2 bug tingkat Critical** (BUG-003 dan BUG-005) dan **2 bug tingkat High** (BUG-001 dan BUG-008) yang secara langsung menghambat *core journey* seorang pengguna. Cacat pada sistem keranjang belanja (tidak bisa hapus/tambah produk tertentu) dan *form checkout* (kesalahan validasi nama) akan berdampak langsung pada kegagalan transaksi, yang berpotensi besar merugikan sisi bisnis perusahaan secara finansial dan reputasi. Seluruh *bug* dengan tingkat *Critical* dan *High* wajib diperbaiki (di-*resolve*) oleh tim *Developer* sebelum aplikasi dapat dipertimbangkan untuk dirilis.

## 5. Rencana Lanjutan
Jika terdapat alokasi waktu tambahan untuk *testing*, langkah selanjutnya yang akan dilakukan adalah:
1. **Menambah Coverage UI Automation:** Memperluas skrip otomasi pada Playwright/Cypress tidak hanya untuk *happy path*, tetapi juga mengotomasi pengujian *negative case* (seperti login dengan akun terkunci atau validasi *checkout* kosong).
2. **Exploratory API Testing:** Melakukan pengujian ekstra terhadap *endpoint* Restful-Booker, berfokus pada *edge cases* seperti otorisasi *token* kedaluwarsa atau manipulasi *payload body* yang ekstrem.
3. **Integrasi CI/CD:** Mengonfigurasi GitHub Actions sederhana agar rangkaian *automated test* dapat berjalan secara otomatis setiap kali ada *pull request* baru.