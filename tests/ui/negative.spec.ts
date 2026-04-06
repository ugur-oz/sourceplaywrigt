import { expect, test } from "../support/test";
import { env } from "../../config/env";
import testData from "../../data/test-data.json";
import { createShopLocators } from "../locators/shop.locators";
import { login } from "../pages/session.page";

test.describe("negative.spec.ts", { tag: "@ui" }, () => {
  test("Should Not Access Inventory Page Without Login", async ({ page }) => {
    await page.goto("/inventory.html");
    const l = createShopLocators(page);
    await expect(page).toHaveURL(`${env.baseUrl}/`);
    await expect(l.auth.loginButton).toBeVisible();
  });

  test("Should Not Access Cart Page Without Login", async ({ page }) => {
    await page.goto("/cart.html");
    const l = createShopLocators(page);
    await expect(page).toHaveURL(`${env.baseUrl}/`);
    await expect(l.auth.loginButton).toBeVisible();
  });

  test("Should Show Error for Suspicious Credentials", async ({ page }) => {
    const l = createShopLocators(page);
    await login(page, "' OR 1=1 --", "hack_attempt");
    await expect(l.auth.error).toContainText(testData.messages.loginInvalidCredentials);
  });

  test("Should Close Login Error Banner", async ({ page }) => {
    const l = createShopLocators(page);
    await login(page, env.users.wrongUsername, env.users.wrongPassword);
    await expect(l.auth.error).toContainText(testData.messages.loginInvalidCredentials);
    await l.auth.errorClose.click();
    await expect(l.auth.error).toHaveCount(0);
  });
});
