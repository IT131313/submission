/**
 * TC-CART-001 ~ TC-CART-005
 * Covers: add to cart, remove from cart, cart badge, empty cart state
 * Also validates BUG-005 (cart add/remove broken for problem_user)
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { USERS } from "../utils/users";

test.describe("Cart – standard_user", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  // TC-CART-001
  test("TC-CART-001 | Produk berhasil ditambahkan ke cart, badge bertambah", async ({
    page,
  }) => {
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.addProductToCart("Sauce Labs Bike Light");
    await expect(inventoryPage.cartBadge).toHaveText("2");
  });

  // TC-CART-002
  test("TC-CART-002 | Tombol Add to Cart berubah jadi Remove setelah produk ditambahkan", async () => {
    const btn = await inventoryPage.getAddToCartButton("Sauce Labs Backpack");
    await expect(btn).toHaveText("Add to cart");
    await btn.click();
    await expect(btn).toHaveText("Remove");
  });

  // TC-CART-003
  test("TC-CART-003 | Produk yang ditambahkan muncul di halaman cart", async ({
    page,
  }) => {
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.cartIcon.click();
    await expect(page).toHaveURL(/cart/);
    const items = await cartPage.getCartItemNames();
    expect(items).toContain("Sauce Labs Backpack");
  });

  // TC-CART-004
  test("TC-CART-004 | Produk dapat dihapus dari cart, badge berkurang", async ({
    page,
  }) => {
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.cartIcon.click();
    await cartPage.removeItem("Sauce Labs Backpack");
    await expect(cartPage.cartItems).toHaveCount(0);
    // Badge harus hilang setelah cart kosong
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });

  // TC-CART-005 (edge case – empty cart)
  test("TC-CART-005 | [Edge Case] Cart kosong tidak menampilkan item apapun", async ({
    page,
  }) => {
    await inventoryPage.cartIcon.click();
    await expect(page).toHaveURL(/cart/);
    await expect(cartPage.cartItems).toHaveCount(0);
  });
});

test.describe("BUG-005 Verifikasi | Cart add/remove broken untuk problem_user", () => {
  test("TC-CART-006 | [BUG-005] problem_user – produk ke-3 (Fleece Jacket) tidak bisa ditambahkan ke cart", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.problem.username, USERS.problem.password);
    await expect(page).toHaveURL(/inventory/);

    const btn = await inventoryPage.getAddToCartButton(
      "Sauce Labs Fleece Jacket"
    );
    await btn.click();

    // Known bug: badge tidak bertambah untuk produk ini
    const badgeVisible = await inventoryPage.cartBadge.isVisible();
    if (!badgeVisible) {
      console.warn(
        "[KNOWN BUG] BUG-005: Fleece Jacket tidak bisa ditambahkan ke cart oleh problem_user"
      );
    }
    // Verifikasi bug masih ada: badge seharusnya "1" tapi tidak muncul
    await expect(inventoryPage.cartBadge).not.toHaveText("1");
  });
});
