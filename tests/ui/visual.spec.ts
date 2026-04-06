import { expect, test } from "../support/test";
import { env } from "../../config/env";
import { loginAsStandard } from "../pages/session.page";

test.describe("Visual Regression Tests", { tag: "@ui" }, () => {
  test("Login page should match snapshot", async ({ page }) => {
    await page.goto(`${env.baseUrl}/`);
    await expect(page.locator(".login_wrapper")).toBeVisible();
    await expect(page).toHaveScreenshot("login-page.png", { fullPage: true });
  });

  test("Inventory page should match snapshot", async ({ page }) => {
    await loginAsStandard(page);
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.locator(".inventory_list")).toBeVisible();
    await expect(page).toHaveScreenshot("inventory-page.png", { fullPage: true });
  });
});
