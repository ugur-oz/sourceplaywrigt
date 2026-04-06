import { expect, test } from "../support/test";
import { loginAsStandard } from "../pages/session.page";
import { env } from "../../config/env";
import { closeMenu, openMenu } from "../pages/menu.page";
import { createShopLocators } from "../locators/shop.locators";

test.describe("menu.spec.ts", { tag: "@ui" }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandard(page);
  });

  test("Should Open and Close Menu", async ({ page }) => {
    await openMenu(page);
    await closeMenu(page);
  });

  test("Should Reset App State", async ({ page }) => {
    const l = createShopLocators(page);
    await l.inventory.addBackpack.click();
    await expect(l.common.cartBadge).toHaveText("1");
    await openMenu(page);
    await l.menu.reset.click();
    await expect(l.common.cartBadge).toHaveCount(0);
  });

  test("Should Visit About", async ({ page }) => {
    const l = createShopLocators(page);
    await openMenu(page);
    await l.menu.about.click();
    await expect(page).toHaveURL(/saucelabs\.com/i);
  });

  test("Should Visit All Items", async ({ page }) => {
    const l = createShopLocators(page);
    await l.inventory.backpackLink.click();
    await expect(page).toHaveURL(/.*inventory-item\.html/);
    await openMenu(page);
    await l.menu.allItems.click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test("Should Logout", async ({ page }) => {
    const l = createShopLocators(page);
    await openMenu(page);
    await l.menu.logout.click();
    await expect(page).toHaveURL(`${env.baseUrl}/`);
  });
});
