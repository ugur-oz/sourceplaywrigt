import { expect, type Page } from "@playwright/test";
import testData from "../../data/test-data.json";
import { createShopLocators } from "../locators/shop.locators";
import { runStep } from "../support/helpers";

export async function fillCheckoutForm(page: Page, values?: Partial<typeof testData.checkout>): Promise<void> {
  const l = createShopLocators(page);
  const firstName = values?.firstName ?? testData.checkout.firstName;
  const lastName = values?.lastName ?? testData.checkout.lastName;
  const postalCode = values?.postalCode ?? testData.checkout.postalCode;

  await runStep("Fill checkout form", async () => {
    if (firstName !== "") await l.checkout.firstName.fill(firstName);
    if (lastName !== "") await l.checkout.lastName.fill(lastName);
    if (postalCode !== "") await l.checkout.postalCode.fill(postalCode);
  });
}

export async function continueCheckout(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Continue checkout", async () => {
    await l.checkout.continue.click();
  });
}

export async function expectCheckoutError(page: Page, message: string): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Assert checkout error", async () => {
    await expect(l.auth.error).toContainText(message);
  });
}

export async function finishCheckout(page: Page): Promise<void> {
  const l = createShopLocators(page);
  await runStep("Finish checkout", async () => {
    await l.checkout.finish.click();
    await expect(l.checkout.completeHeader).toHaveText(testData.messages.checkoutCompleteHeader);
  });
}
