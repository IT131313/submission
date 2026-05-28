# Bug Reports – SauceDemo

**Dibuat oleh:** [Ihsan Triyadi]  
**Tanggal Eksekusi:** 2026-05-28 
**Environment:** Chrome (latest), Windows 11 / macOS  
**Base URL:** https://www.saucedemo.com

---

## BUG-001

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-001 |
| **Judul** | [Checkout] – Checkout Berhasil Diproses Saat Keranjang Kosong |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | High |
| **Priority** | P2 |
| **Affected User** | standard_user, problem_user |

**Langkah Reproduksi:**
1. Buka https://www.saucedemo.com
2. Login dengan `standard_user` / `secret_sauce`
3. Tidak menambahkan produk apapun ke keranjang
4. Klik ikon cart di kanan atas
5. Klik tombol **Checkout**

**Expected Result:**  
Tombol Checkout seharusnya dinonaktifkan (disabled) atau menampilkan pesan error seperti *"Your cart is empty"* sehingga user tidak dapat melanjutkan proses checkout tanpa item.

**Actual Result:**  
Tombol Checkout tetap aktif dan user dapat melanjutkan ke halaman checkout step 1 (Your Information) meskipun tidak ada produk di keranjang. Proses dapat dilanjutkan hingga selesai.

**Bukti:** `evidence/BUG-001-empty-cart-checkout.png`

---

## BUG-002

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-002 |
| **Judul** | [problem_user – Navigation] – Klik Menu "About" Tidak Mengarah ke Halaman Saucelabs |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | Medium |
| **Priority** | P3 |
| **Affected User** | problem_user |

**Langkah Reproduksi:**
1. Buka https://www.saucedemo.com
2. Login dengan `problem_user` / `secret_sauce`
3. Klik ikon hamburger menu (☰) di kiri atas
4. Klik menu **About**

**Expected Result:**  
User diarahkan ke halaman https://saucelabs.com (seperti behavior pada `standard_user`).

**Actual Result:**  
Link About tidak berfungsi — tidak terjadi navigasi ke halaman Saucelabs. User tetap berada di halaman yang sama atau terjadi navigasi yang tidak sesuai.

**Bukti:** `evidence/BUG-002-about-link-broken.png`

---

## BUG-003

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-003 |
| **Judul** | [problem_user – Checkout Form] – Input Last Name Mengubah Field First Name, Kolom Last Name Selalu Kosong |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | Critical |
| **Priority** | P1 |
| **Affected User** | problem_user |

**Langkah Reproduksi:**
1. Login dengan `problem_user` / `secret_sauce`
2. Tambahkan minimal 1 produk ke keranjang
3. Buka cart → klik **Checkout**
4. Pada halaman *Your Information*, isi field **First Name** dengan teks (misal: "John")
5. Klik field **Last Name** dan mulai mengetik (misal: "Doe")

**Expected Result:**  
Field First Name tetap berisi "John", field Last Name berisi "Doe". User dapat melanjutkan checkout.

**Actual Result:**  
Ketikan pada field Last Name justru mengubah isi field First Name. Kolom Last Name tetap kosong setelah diketik. Akibatnya, validasi form gagal karena Last Name dianggap kosong dan checkout tidak dapat dilanjutkan.

**Bukti:** `evidence/BUG-003-lastname-input-bug.png`

---

## BUG-004

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-004 |
| **Judul** | [problem_user – Product List] – Fungsi Sorting Tidak Bekerja |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | Medium |
| **Priority** | P3 |
| **Affected User** | problem_user |

**Langkah Reproduksi:**
1. Login dengan `problem_user` / `secret_sauce`
2. Di halaman inventory, klik dropdown sorting
3. Pilih opsi **Name (Z to A)**
4. Amati urutan produk
5. Ulangi dengan opsi **Price (low to high)** dan **Price (high to low)**

**Expected Result:**  
Urutan produk berubah sesuai opsi sorting yang dipilih (seperti behavior pada `standard_user`).

**Actual Result:**  
Urutan produk tidak berubah setelah memilih opsi sorting apapun. Dropdown merespons klik namun daftar produk tetap dalam urutan semula.

**Bukti:** `evidence/BUG-004-sorting-not-working.png`

---

## BUG-005

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-005 |
| **Judul** | [problem_user – Cart] – Beberapa Produk Tidak Dapat Ditambahkan ke Keranjang; Semua Produk Tidak Dapat Dihapus dari Keranjang |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | Critical |
| **Priority** | P1 |
| **Affected User** | problem_user |

**Langkah Reproduksi:**
1. Login dengan `problem_user` / `secret_sauce`
2. Di halaman inventory, klik **Add to Cart** pada produk ke-3 (Fleece Jacket) dan produk ke-4 (Bolt T-Shirt)
3. Amati tombol dan badge cart
4. Tambahkan produk lainnya (produk 1, 2, 5, 6) ke keranjang
5. Buka halaman cart
6. Coba klik **Remove** pada item manapun

**Expected Result:**  
- Semua 6 produk dapat ditambahkan ke keranjang
- Tombol berubah menjadi "Remove" setelah produk ditambahkan
- Item dapat dihapus dari keranjang menggunakan tombol Remove

**Actual Result:**  
- Produk ke-3 dan ke-4 tidak dapat ditambahkan ke keranjang (tombol Add to Cart tidak merespons atau tidak mengubah state)
- Produk lain (1, 2, 5, 6) dapat ditambahkan
- Setelah masuk ke halaman cart, tidak ada satupun item yang dapat dihapus menggunakan tombol Remove

**Bukti:** `evidence/BUG-005-cart-add-remove-bug.png`

---

## BUG-006

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-006 |
| **Judul** | [problem_user – Product Detail] – Tombol "Add to Cart" di Halaman Detail Tidak Berubah Menjadi "Remove" Setelah Item Ditambahkan |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | Medium |
| **Priority** | P3 |
| **Affected User** | problem_user |

**Langkah Reproduksi:**
1. Login dengan `problem_user` / `secret_sauce`
2. Di halaman inventory, klik nama/gambar produk pertama untuk masuk ke halaman detail
3. Klik tombol **Add to Cart** di halaman detail
4. Amati label tombol setelah diklik

**Expected Result:**  
Setelah diklik, tombol berubah menjadi **"Remove"** untuk menunjukkan produk sudah ada di keranjang.

**Actual Result:**  
Tombol tetap bertuliskan **"Add to Cart"** meskipun produk sudah berhasil ditambahkan ke keranjang (badge cart bertambah). State tombol tidak terupdate secara visual.

**Catatan Tambahan:** Inkonsistensi ditemukan — beberapa produk di halaman inventory menunjukkan tombol yang tidak berubah setelah diklik, namun saat masuk ke halaman detail produk yang sama, tombol di sana baru menunjukkan status "Remove". Ini menunjukkan bug sinkronisasi state antara halaman inventory dan halaman detail.

**Bukti:** `evidence/BUG-006-add-to-cart-state-bug.png`

---

## BUG-007

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-007 |
| **Judul** | [locked_out_user – Authentication] – User Tidak Dapat Login, Akun Terkunci |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | Low |
| **Priority** | P4 |
| **Affected User** | locked_out_user |

**Langkah Reproduksi:**
1. Buka https://www.saucedemo.com
2. Masukkan username: `locked_out_user`
3. Masukkan password: `secret_sauce`
4. Klik tombol **Login**

**Expected Result:**  
*(Karena ini adalah akun yang sengaja dikunci)* Sistem menampilkan pesan error yang jelas bahwa akun ini terkunci, seperti: *"Sorry, this user has been locked out."*

**Actual Result:**  
Pesan error muncul: *"Epic sadface :( Sorry, this user has been locked out."* — User tidak dapat login dan tidak ada opsi untuk membuka kunci atau menghubungi admin.

**Catatan:** Bug ini bersifat **by design** (intentional) sebagai bagian dari SauceDemo. Severity Low karena behavior-nya sudah sesuai skenario yang diharapkan untuk akun ini. Yang perlu diperhatikan adalah **tidak adanya mekanisme recovery** untuk user yang ter-lockout di lingkungan produksi nyata.

**Bukti:** `evidence/BUG-007-locked-out-user.png`

---

## BUG-008

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-008 |
| **Judul** | [performance_glitch_user – Navigation] – Setelah Login, User Langsung Diarahkan ke Halaman Detail Produk, Bukan Halaman Inventory |
| **Environment** | Chrome (latest), Windows 11/macOS |
| **Severity** | High |
| **Priority** | P2 |
| **Affected User** | performance_glitch_user |

**Langkah Reproduksi:**
1. Buka https://www.saucedemo.com
2. Login dengan `performance_glitch_user` / `secret_sauce`
3. Amati halaman yang ditampilkan setelah login berhasil

**Expected Result:**  
Setelah login berhasil, user diarahkan ke halaman **inventory** (`/inventory.html`) yang menampilkan seluruh daftar produk.

**Actual Result:**  
User langsung diarahkan ke halaman **detail satu produk tertentu** (`/inventory-item.html`) tanpa melewati halaman inventory. Selain itu, setiap interaksi (klik, navigasi) terasa sangat lambat dan glitch — terdapat delay signifikan sebelum UI merespons.

**Bukti:** `evidence/BUG-008-glitch-user-wrong-redirect.png`

---

## Ringkasan Bug

| Bug ID | Area | Severity | Priority | Akun |
|--------|------|----------|----------|------|
| BUG-001 | Checkout | High | P2 | standard_user, problem_user |
| BUG-002 | Navigation | Medium | P3 | problem_user |
| BUG-003 | Checkout Form | Critical | P1 | problem_user |
| BUG-004 | Product List | Medium | P3 | problem_user |
| BUG-005 | Cart | Critical | P1 | problem_user |
| BUG-006 | Product Detail | Medium | P3 | problem_user |
| BUG-007 | Authentication | Low | P4 | locked_out_user |
| BUG-008 | Navigation | High | P2 | performance_glitch_user |
