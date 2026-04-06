import { expect, type Page } from "@playwright/test";
import { addBackpackFromInventory, addBikeLightFromInventory } from "./inventory.page";
import { createShopLocators } from "../locators/shop.locators";
import { runStep } from "../support/helpers";

export async function openCart(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Open cart page", async () => {
    await l.cart.cartLink.click();
    await expect(page).toHaveURL(/.*cart\.html/);
  });
}

export async function seedCartWithTwoItems(page: Page): Promise<void> {
  await addBackpackFromInventory(page);
  await addBikeLightFromInventory(page);
  await openCart(page);
}

export async function proceedToCheckout(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Go to checkout step one", async () => {
    await l.cart.checkout.click();
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  });
}
