import { expect, type Page } from "@playwright/test";
import { env } from "../../config/env";
import testData from "../../data/test-data.json";
import { runStep } from "../support/helpers";
import { createShopLocators } from "../locators/shop.locators";

export async function visitLogin(page: Page): Promise<void> {
  await runStep("Open login page", async () => {
    await page.goto("/");
  });
}

export async function login(page: Page, username: string, password = env.users.standardPassword): Promise<void> {
  const l = createShopLocators(page);
  await runStep(`Login as ${username || "empty-user"}`, async () => {
    await visitLogin(page);
    await l.auth.username.fill(username);
    await l.auth.password.fill(password);
    await l.auth.loginButton.click();
  });
}

export async function loginAsStandard(page: Page): Promise<void> {
  await login(page, env.users.standardUsername);
  await expectInventoryHome(page);
}

export async function expectInventoryHome(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Assert inventory home", async () => {
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(l.common.pageTitle).toHaveText(testData.messages.productsTitle);
  });
}

export async function expectLoginError(page: Page, message: string): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Assert login error", async () => {
    await expect(l.auth.error).toContainText(message);
  });
}
