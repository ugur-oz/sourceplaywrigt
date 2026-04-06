import { expect, test } from "../support/test";
import testData from "../../data/test-data.json";
import { loginAsStandard } from "../pages/session.page";
import { openBackpackDetails } from "../pages/inventory.page";
import { createShopLocators } from "../locators/shop.locators";

test.describe("inventoryItem.spec.ts", { tag: "@ui" }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandard(page);
    await openBackpackDetails(page);
  });

  test("Should Add to Cart and Update Cart Counter", async ({ page }) => {
    const l = createShopLocators(page);
    await l.inventory.backpackAddOnDetails.click();
    await expect(l.common.cartBadge).toHaveText("1");
  });

  test("Should Remove from Cart and Update Cart Counter", async ({ page }) => {
    const l = createShopLocators(page);
    await l.inventory.backpackAddOnDetails.click();
    await expect(l.common.cartBadge).toHaveText("1");
    await l.inventory.backpackRemoveOnDetails.click();
    await expect(l.common.cartBadge).toHaveCount(0);
  });

  test("Should Return to Inventory Page", async ({ page }) => {
    const l = createShopLocators(page);
    await l.inventory.backToProducts.click();
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(l.common.pageTitle).toHaveText(testData.messages.productsTitle);
  });
});
