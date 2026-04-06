import { expect, test } from "../support/test";
import testData from "../../data/test-data.json";
import { loginAsStandard } from "../pages/session.page";
import {
  addBackpackFromInventory,
  inventoryNames,
  inventoryPrices,
  removeBackpackFromInventory,
  sortInventory,
} from "../pages/inventory.page";
import { createShopLocators } from "../locators/shop.locators";

test.describe("inventory.spec.ts", { tag: "@ui" }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandard(page);
  });

  test("Should List by Name (Z to A)", async ({ page }) => {
    await sortInventory(page, testData.inventory.sortValueNameDesc, testData.inventory.sortLabelNameDesc);
    const names = await inventoryNames(page);
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });

  test("Should List by Name (A to Z)", async ({ page }) => {
    await sortInventory(page, testData.inventory.sortValueNameAsc, testData.inventory.sortLabelNameAsc);
    const names = await inventoryNames(page);
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test("Should List by Price (Low to High)", async ({ page }) => {
    await sortInventory(
      page,
      testData.inventory.sortValuePriceLowHigh,
      testData.inventory.sortLabelPriceLowHigh
    );
    const prices = await inventoryPrices(page);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test("Should List by Price (High to Low)", async ({ page }) => {
    await sortInventory(
      page,
      testData.inventory.sortValuePriceHighLow,
      testData.inventory.sortLabelPriceHighLow
    );
    const prices = await inventoryPrices(page);
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test("Should Add to Cart and Then Remove from Cart", async ({ page }) => {
    const l = createShopLocators(page);
    await addBackpackFromInventory(page);
    await expect(l.common.cartBadge).toHaveText("1");
    await removeBackpackFromInventory(page);
    await expect(l.common.cartBadge).toHaveCount(0);
  });
});
