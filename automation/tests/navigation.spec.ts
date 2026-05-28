/**
 * TC-NAV-001 ~ TC-NAV-003
 * Covers: logout, back-to-products navigation, performance_glitch_user redirect bug
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { USERS } from "../utils/users";

test.describe("Logout & Navigation – standard_user", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  // TC-NAV-001
  test("TC-NAV-001 | Logout berhasil mengarahkan user ke halaman login", async ({
    page,
  }) => {
    await inventoryPage.logout();
    await expect(page).toHaveURL("/");
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  // TC-NAV-002
  test("TC-NAV-002 | Tombol Back to Products di halaman detail kembali ke inventory", async ({
    page,
  }) => {
    await page.locator(".inventory_item_name").first().click();
    await expect(page).toHaveURL(/inventory-item/);

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.productItems).toHaveCount(6);
  });

  // TC-NAV-003 – akses halaman inventory setelah logout harus redirect ke login
  test("TC-NAV-003 | [Edge Case] Akses /inventory.html setelah logout diredirect ke login", async ({
    page,
  }) => {
    await inventoryPage.logout();
    await page.goto("/inventory.html");
    await expect(page).toHaveURL("/");
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });
});

test.describe("BUG-008 Verifikasi | performance_glitch_user redirect ke product detail", () => {
  test("TC-NAV-004 | [BUG-008] performance_glitch_user – setelah login seharusnya diarahkan ke inventory", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.glitch.username, USERS.glitch.password);

    // BUG-008: user diredirect ke halaman detail produk, bukan inventory
    // Test ini akan PASS saat bug diperbaiki
    await expect(page).toHaveURL(/inventory\.html/, { timeout: 10000 });

    if (page.url().includes("inventory-item")) {
      console.warn(
        "[KNOWN BUG] BUG-008: performance_glitch_user diredirect ke inventory-item bukan inventory"
      );
    }
  });
});
