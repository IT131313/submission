# SauceDemo – Playwright Automation Suite

Bagian 5 dari QA Testing Engineer Study Case.  
Framework: **Playwright** (TypeScript)  
Target: https://www.saucedemo.com

---

## Struktur Folder

```
automation/
├── pages/              # Page Object Model
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/              # Test specs
│   ├── login.spec.ts
│   ├── product.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── navigation.spec.ts
├── utils/
│   └── users.ts        # Credential config (env-aware)
├── .env.example
├── package.json
└── playwright.config.ts
```

---

## Cara Menjalankan

### 1. Clone & Install

```bash
git clone <repo-url>
cd automation
npm install
npx playwright install chromium
```

### 2. (Opsional) Setup Environment Variables

```bash
cp .env.example .env
# Edit .env sesuai kebutuhan
```

> Tanpa `.env`, test akan menggunakan fallback credentials yang sudah ada di `utils/users.ts`.  
> **Catatan:** Fallback hardcoded hanya untuk keperluan study case ini. Di production, selalu gunakan env vars.

### 3. Jalankan Test

```bash
# Semua test (headless)
npx playwright test

# Dengan browser terlihat
npx playwright test --headed

# Test spesifik
npx playwright test tests/login.spec.ts

# Lihat HTML report setelah test selesai
npx playwright show-report
```

---

## Daftar Test Cases

| Test ID | File | Deskripsi | Expected Status |
|---------|------|-----------|-----------------|
| TC-LOGIN-001 | login.spec.ts | Login berhasil – standard_user | ✅ Pass |
| TC-LOGIN-002 | login.spec.ts | Login gagal – password salah | ✅ Pass |
| TC-LOGIN-003 | login.spec.ts | Login gagal – username kosong | ✅ Pass |
| TC-LOGIN-004 | login.spec.ts | Login gagal – password kosong | ✅ Pass |
| TC-LOGIN-005 | login.spec.ts | locked_out_user mendapat error message | ✅ Pass |
| TC-PRODUCT-001 | product.spec.ts | Inventory menampilkan 6 produk | ✅ Pass |
| TC-PRODUCT-002 | product.spec.ts | Sorting A-Z bekerja | ✅ Pass |
| TC-PRODUCT-003 | product.spec.ts | Sorting Z-A bekerja | ✅ Pass |
| TC-PRODUCT-004 | product.spec.ts | Sorting harga low-to-high bekerja | ✅ Pass |
| TC-PRODUCT-005 | product.spec.ts | Klik produk buka halaman detail | ✅ Pass |
| TC-PRODUCT-006 | product.spec.ts | [BUG-004] Sorting tidak bekerja – problem_user | ❌ Fail (known bug) |
| TC-CART-001 | cart.spec.ts | Tambah produk, badge bertambah | ✅ Pass |
| TC-CART-002 | cart.spec.ts | Tombol berubah jadi Remove setelah add | ✅ Pass |
| TC-CART-003 | cart.spec.ts | Produk muncul di halaman cart | ✅ Pass |
| TC-CART-004 | cart.spec.ts | Produk bisa dihapus dari cart | ✅ Pass |
| TC-CART-005 | cart.spec.ts | Edge case: cart kosong tidak ada item | ✅ Pass |
| TC-CART-006 | cart.spec.ts | [BUG-005] Fleece Jacket tidak bisa ditambah – problem_user | ❌ Fail (known bug) |
| TC-CHECKOUT-001 | checkout.spec.ts | Full checkout flow berhasil | ✅ Pass |
| TC-CHECKOUT-002 | checkout.spec.ts | Negative: First Name kosong | ✅ Pass |
| TC-CHECKOUT-003 | checkout.spec.ts | Negative: Last Name kosong | ✅ Pass |
| TC-CHECKOUT-004 | checkout.spec.ts | Negative: Postal Code kosong | ✅ Pass |
| TC-CHECKOUT-005 | checkout.spec.ts | [BUG-001] Checkout dari cart kosong | ❌ Fail (known bug) |
| TC-CHECKOUT-006 | checkout.spec.ts | [BUG-003] Last Name input bug – problem_user | ❌ Fail (known bug) |
| TC-NAV-001 | navigation.spec.ts | Logout kembali ke halaman login | ✅ Pass |
| TC-NAV-002 | navigation.spec.ts | Back to Products dari halaman detail | ✅ Pass |
| TC-NAV-003 | navigation.spec.ts | Edge case: akses inventory setelah logout | ✅ Pass |
| TC-NAV-004 | navigation.spec.ts | [BUG-008] Glitch user redirect ke detail bukan inventory | ❌ Fail (known bug) |

**Total: 27 test cases** | ✅ ~18 Pass | ❌ ~4–5 Fail (semua known bugs yang terdokumentasi)

---

## Catatan Penting

### Test yang Sengaja Fail (Known Bugs)
Test case yang ditandai **[BUG-XXX]** memang dirancang untuk **FAIL** karena mendokumentasikan bug yang ditemukan. Ini adalah praktik yang umum di QA — test regresi yang akan berubah menjadi PASS ketika bug diperbaiki developer.

### Penggunaan AI
Automation script ini dibuat dengan bantuan **Claude (Anthropic)** untuk:
- Scaffolding struktur Page Object Model
- Boilerplate test cases berdasarkan bug reports dan test cases manual

Seluruh test logic, selector, dan keputusan coverage dipahami dan diverifikasi secara manual.

### Keterbatasan
- Hardcoded fallback credentials di `utils/users.ts` — hanya untuk study case, tidak ideal untuk production
- Test berjalan secara sequential (`workers: 1`) untuk menghindari race condition pada shared state SauceDemo
- Screenshot dan video disimpan otomatis saat test fail (di folder `test-results/`)
