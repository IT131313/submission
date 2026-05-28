/**
 * TC-LOGIN-001 ~ TC-LOGIN-005
 * Covers: login success, locked user, invalid credentials, empty fields
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { USERS } from "../utils/users";

test.describe("Login", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // TC-LOGIN-001
  test("TC-LOGIN-001 | Login berhasil dengan standard_user", async ({
    page,
  }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator(".inventory_list")).toBeVisible();
  });

  // TC-LOGIN-002
  test("TC-LOGIN-002 | Login gagal dengan password salah", async ({ page }) => {
    await loginPage.login(USERS.standard.username, "wrongpassword");
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      "Username and password do not match"
    );
  });

  // TC-LOGIN-003
  test("TC-LOGIN-003 | Login gagal dengan username kosong", async ({ page }) => {
    await loginPage.login("", USERS.standard.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      "Username is required"
    );
  });

  // TC-LOGIN-004
  test("TC-LOGIN-004 | Login gagal dengan password kosong", async ({ page }) => {
    await loginPage.login(USERS.standard.username, "");
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText("Password is required");
  });

  // TC-LOGIN-005 | BUG-007 terkait (locked_out_user by design)
  test("TC-LOGIN-005 | locked_out_user tidak dapat login – error message muncul", async ({
    page,
  }) => {
    await loginPage.login(USERS.locked.username, USERS.locked.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      "Sorry, this user has been locked out"
    );
    // Harus tetap di halaman login
    await expect(page).toHaveURL("/");
  });
});
