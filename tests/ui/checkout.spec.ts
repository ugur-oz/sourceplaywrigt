import { expect, test } from "../support/test";
import type { Page } from "@playwright/test";
import testData from "../../data/test-data.json";
import { loginAsStandard } from "../pages/session.page";
import { addBackpackFromInventory } from "../pages/inventory.page";
import { openCart, proceedToCheckout } from "../pages/cart.page";
import {
  continueCheckout,
  expectCheckoutError,
  fillCheckoutForm,
  finishCheckout,
} from "../pages/checkout.page";
import { createShopLocators } from "../locators/shop.locators";

const goToCheckoutStepOne = async (page: Page) => {
  await loginAsStandard(page);
  await addBackpackFromInventory(page);
  await openCart(page);
  await proceedToCheckout(page);
};

test.describe("checkout.spec.ts", { tag: "@ui" }, () => {
  test("Should Checkout and Go Back Home", async ({ page }) => {
    const l = createShopLocators(page);
    await goToCheckoutStepOne(page);
    await fillCheckoutForm(page);
    await continueCheckout(page);
    await finishCheckout(page);
    await l.checkout.backHome.click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test("Should Not Checkout with Empty Form", async ({ page }) => {
    await goToCheckoutStepOne(page);
    await continueCheckout(page);
    await expectCheckoutError(page, testData.messages.checkoutFirstNameRequired);
  });

  test("Should Not Checkout Without First Name", async ({ page }) => {
    await goToCheckoutStepOne(page);
    await fillCheckoutForm(page, { firstName: "" });
    await continueCheckout(page);
    await expectCheckoutError(page, testData.messages.checkoutFirstNameRequired);
  });

  test("Should Not Checkout Without Last Name", async ({ page }) => {
    await goToCheckoutStepOne(page);
    await fillCheckoutForm(page, { lastName: "" });
    await continueCheckout(page);
    await expectCheckoutError(page, testData.messages.checkoutLastNameRequired);
  });

  test("Should Not Checkout Without Zip Code", async ({ page }) => {
    await goToCheckoutStepOne(page);
    await fillCheckoutForm(page, { postalCode: "" });
    await continueCheckout(page);
    await expectCheckoutError(page, testData.messages.checkoutPostalCodeRequired);
  });

  test("Should Cancel Checkout on Step One", async ({ page }) => {
    const l = createShopLocators(page);
    await goToCheckoutStepOne(page);
    await l.checkout.cancel.click();
    await expect(page).toHaveURL(/.*cart\.html/);
  });

  test("Should Cancel Checkout on Step Two", async ({ page }) => {
    const l = createShopLocators(page);
    await goToCheckoutStepOne(page);
    await fillCheckoutForm(page);
    await continueCheckout(page);
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    await l.checkout.cancel.click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });
});
