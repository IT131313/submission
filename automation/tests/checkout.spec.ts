/**
 * TC-CHECKOUT-001 ~ TC-CHECKOUT-006
 * Covers: full checkout flow, empty cart checkout (BUG-001),
 *         form validation, problem_user lastname bug (BUG-003)
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { USERS } from "../utils/users";

test.describe("Checkout – standard_user", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  // TC-CHECKOUT-001
  test("TC-CHECKOUT-001 | Full checkout flow berhasil hingga order confirmation", async ({
    page,
  }) => {
    // Add item
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.cartIcon.click();
    await expect(page).toHaveURL(/cart/);

    // Go to checkout
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL(/checkout-step-one/);

    // Fill form
    await checkoutPage.fillInfo("Budi", "Santoso", "12345");
    await checkoutPage.continue();
    await expect(page).toHaveURL(/checkout-step-two/);

    // Verify item summary visible
    await expect(page.locator(".cart_item")).toHaveCount(1);
    await expect(page.locator(".summary_total_label")).toBeVisible();

    // Finish
    await checkoutPage.finish();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkoutPage.confirmationHeader).toHaveText(
      "Thank you for your order!"
    );
  });

  // TC-CHECKOUT-002 (negative – empty first name)
  test("TC-CHECKOUT-002 | [Negative] Checkout gagal jika First Name kosong", async ({
    page,
  }) => {
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.cartIcon.click();
    await cartPage.checkoutButton.click();

    await checkoutPage.fillInfo("", "Santoso", "12345");
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(
      "First Name is required"
    );
  });

  // TC-CHECKOUT-003 (negative – empty last name)
  test("TC-CHECKOUT-003 | [Negative] Checkout gagal jika Last Name kosong", async ({
    page,
  }) => {
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.cartIcon.click();
    await cartPage.checkoutButton.click();

    await checkoutPage.fillInfo("Budi", "", "12345");
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(
      "Last Name is required"
    );
  });

  // TC-CHECKOUT-004 (negative – empty postal code)
  test("TC-CHECKOUT-004 | [Negative] Checkout gagal jika Postal Code kosong", async ({
    page,
  }) => {
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.cartIcon.click();
    await cartPage.checkoutButton.click();

    await checkoutPage.fillInfo("Budi", "Santoso", "");
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(
      "Postal Code is required"
    );
  });

  // TC-CHECKOUT-005 – BUG-001: Checkout dari cart kosong
  test("TC-CHECKOUT-005 | [BUG-001] Checkout dari cart kosong seharusnya dicegah", async ({
    page,
  }) => {
    // Langsung ke cart tanpa menambahkan produk
    await inventoryPage.cartIcon.click();
    await expect(page).toHaveURL(/cart/);
    await expect(cartPage.cartItems).toHaveCount(0);

    // BUG-001: tombol Checkout masih aktif dan bisa diklik
    // Expected behavior: tombol disabled ATAU error message muncul
    const isDisabled = await cartPage.checkoutButton.isDisabled();
    if (!isDisabled) {
      console.warn(
        "[KNOWN BUG] BUG-001: Checkout bisa dilanjutkan dari cart kosong"
      );
      await cartPage.checkoutButton.click();
      // Seharusnya tidak pindah ke checkout, tapi faktanya pindah (bug)
      // Test ini akan PASS saat bug diperbaiki (tombol disabled atau ada error)
    }
    await expect(cartPage.checkoutButton).toBeDisabled(); // akan FAIL karena BUG-001
  });
});

test.describe("BUG-003 Verifikasi | Checkout form problem_user – Last Name bug", () => {
  test("TC-CHECKOUT-006 | [BUG-003] problem_user – input Last Name mengubah field First Name", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.problem.username, USERS.problem.password);
    await expect(page).toHaveURL(/inventory/);

    // Add item dan masuk ke checkout
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.cartIcon.click();
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL(/checkout-step-one/);

    // Isi First Name, lalu Last Name
    await checkoutPage.firstNameInput.fill("John");
    await checkoutPage.lastNameInput.fill("Doe");

    const firstNameValue = await checkoutPage.firstNameInput.inputValue();
    const lastNameValue = await checkoutPage.lastNameInput.inputValue();

    // BUG-003: first name akan berubah menjadi "Doe", last name tetap kosong
    if (firstNameValue !== "John" || lastNameValue !== "Doe") {
      console.warn(
        `[KNOWN BUG] BUG-003: firstName="${firstNameValue}", lastName="${lastNameValue}" – input tidak sesuai`
      );
    }

    // Assertion yang benar: setelah bug diperbaiki ini harus pass
    expect(firstNameValue).toBe("John");
    expect(lastNameValue).toBe("Doe");
  });
});
