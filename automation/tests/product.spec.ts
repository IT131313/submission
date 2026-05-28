/**
 * TC-PRODUCT-001 ~ TC-PRODUCT-004
 * Covers: product list visibility, sorting (A-Z, Z-A, price), detail page
 * Also validates BUG-004 (sorting broken for problem_user)
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { USERS } from "../utils/users";

test.describe("Product List & Sorting – standard_user", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  // TC-PRODUCT-001
  test("TC-PRODUCT-001 | Halaman inventory menampilkan 6 produk", async () => {
    await expect(inventoryPage.productItems).toHaveCount(6);
  });

  // TC-PRODUCT-002
  test("TC-PRODUCT-002 | Sorting Name (A to Z) mengurutkan produk secara alfabet naik", async () => {
    await inventoryPage.sortBy("az");
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  // TC-PRODUCT-003
  test("TC-PRODUCT-003 | Sorting Name (Z to A) mengurutkan produk secara alfabet turun", async () => {
    await inventoryPage.sortBy("za");
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  // TC-PRODUCT-004
  test("TC-PRODUCT-004 | Sorting Price (low to high) mengurutkan produk dari harga terendah", async () => {
    await inventoryPage.sortBy("lohi");
    const prices = await inventoryPage.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  // TC-PRODUCT-005
  test("TC-PRODUCT-005 | Klik nama produk membuka halaman detail produk", async ({
    page,
  }) => {
    await page.locator(".inventory_item_name").first().click();
    await expect(page).toHaveURL(/inventory-item/);
    await expect(page.locator(".inventory_details_name")).toBeVisible();
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
  });
});

test.describe("BUG-004 Verifikasi | Sorting tidak bekerja untuk problem_user", () => {
  test("TC-PRODUCT-006 | [BUG-004] problem_user – sorting tidak mengubah urutan produk (known bug)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.problem.username, USERS.problem.password);
    await expect(page).toHaveURL(/inventory/);

    const namesBefore = await inventoryPage.getProductNames();
    await inventoryPage.sortBy("za");
    const namesAfter = await inventoryPage.getProductNames();

    // Bug diketahui: urutan tidak berubah. Test ini mendokumentasikan bug tsb.
    // Jika bug sudah fix, test ini akan fail dan harus diupdate.
    const isUnchanged =
      JSON.stringify(namesBefore) === JSON.stringify(namesAfter);
    if (isUnchanged) {
      console.warn(
        "[KNOWN BUG] BUG-004: Sorting tidak bekerja untuk problem_user"
      );
    }
    // Assertion: verifikasi sorted Z-A harusnya berbeda dari default
    const sortedDesc = [...namesBefore].sort().reverse();
    expect(namesAfter).not.toEqual(sortedDesc); // ini akan FAIL saat bug diperbaiki
  });
});
