import { expect, type Page } from "@playwright/test";
import { createShopLocators } from "../locators/shop.locators";
import { runStep } from "../support/helpers";

export async function openMenu(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Open side menu", async () => {
    await l.menu.open.click();
    await expect(l.menu.panel).toBeVisible();
  });
}

export async function closeMenu(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Close side menu", async () => {
    await l.menu.close.click();
    await expect(l.menu.panel).toHaveAttribute("aria-hidden", "true");
  });
}
