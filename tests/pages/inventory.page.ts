import { expect, type Page } from "@playwright/test";
import { runStep, toPrice } from "../support/helpers";
import { createShopLocators } from "../locators/shop.locators";

export async function sortInventory(page: Page, value: string, label: string): Promise<void> {
  const l = createShopLocators(page);
  await runStep(`Sort inventory: ${label}`, async () => {
    await l.inventory.sort.selectOption(value);
    await expect(l.inventory.activeSort).toHaveText(label);
  });
}

export async function inventoryNames(page: Page): Promise<string[]> {
  const l = createShopLocators(page);
  return runStep("Read inventory names", async () => l.inventory.names.allInnerTexts());
}

export async function inventoryPrices(page: Page): Promise<number[]> {
  const l = createShopLocators(page);
  const values = await runStep("Read inventory prices", async () => l.inventory.prices.allInnerTexts());
  return values.map(toPrice);
}

export async function addBackpackFromInventory(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Add backpack to cart", async () => {
    await l.inventory.addBackpack.click();
  });
}

export async function removeBackpackFromInventory(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Remove backpack from cart", async () => {
    await l.inventory.removeBackpack.click();
  });
}

export async function addBikeLightFromInventory(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Add bike light to cart", async () => {
    await l.inventory.addBikeLight.click();
  });
}

export async function openBackpackDetails(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Open backpack details", async () => {
    await l.inventory.backpackLink.click();
    await expect(page).toHaveURL(/.*inventory-item\.html/);
  });
}
