import { expect, test } from "../support/test";
import { loginAsStandard } from "../pages/session.page";
import { proceedToCheckout, seedCartWithTwoItems } from "../pages/cart.page";
import { createShopLocators } from "../locators/shop.locators";

test.describe("cart.spec.ts", { tag: "@ui" }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandard(page);
    await seedCartWithTwoItems(page);
  });

  test("Should Remove Item and Decrease Cart Counter", async ({ page }) => {
    const l = createShopLocators(page);
    await expect(l.common.cartBadge).toHaveText("2");
    await l.inventory.removeBackpack.click();
    await expect(l.common.cartBadge).toHaveText("1");
  });

  test("Should Remove All Items", async ({ page }) => {
    const l = createShopLocators(page);
    await l.inventory.removeBackpack.click();
    await l.cart.removeBikeLight.click();
    await expect(l.cart.cartItems).toHaveCount(0);
    await expect(l.common.cartBadge).toHaveCount(0);
  });

  test("Should Continue Shopping", async ({ page }) => {
    const l = createShopLocators(page);
    await l.cart.continueShopping.click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test("Should Checkout", async ({ page }) => {
    await proceedToCheckout(page);
  });
});
