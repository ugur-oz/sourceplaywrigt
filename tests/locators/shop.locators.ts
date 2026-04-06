import type { Locator, Page } from "@playwright/test";

export type ShopLocators = {
  auth: {
    username: Locator;
    password: Locator;
    loginButton: Locator;
    error: Locator;
    errorClose: Locator;
  };
  common: {
    pageTitle: Locator;
    cartBadge: Locator;
  };
  inventory: {
    sort: Locator;
    activeSort: Locator;
    names: Locator;
    prices: Locator;
    addBackpack: Locator;
    removeBackpack: Locator;
    addBikeLight: Locator;
    backpackLink: Locator;
    backpackAddOnDetails: Locator;
    backpackRemoveOnDetails: Locator;
    backToProducts: Locator;
  };
  cart: {
    cartLink: Locator;
    cartItems: Locator;
    checkout: Locator;
    continueShopping: Locator;
    removeBikeLight: Locator;
  };
  checkout: {
    firstName: Locator;
    lastName: Locator;
    postalCode: Locator;
    continue: Locator;
    finish: Locator;
    cancel: Locator;
    completeHeader: Locator;
    backHome: Locator;
  };
  menu: {
    open: Locator;
    close: Locator;
    panel: Locator;
    reset: Locator;
    about: Locator;
    allItems: Locator;
    logout: Locator;
  };
};

export function createShopLocators(page: Page): ShopLocators {
  return {
    auth: {
      username: page.getByPlaceholder("Username"),
      password: page.getByPlaceholder("Password"),
      loginButton: page.getByRole("button", { name: "Login" }),
      error: page.getByTestId("error"),
      errorClose: page.getByTestId("error-button"),
    },
    common: {
      pageTitle: page.locator(".title"),
      cartBadge: page.locator(".shopping_cart_badge"),
    },
    inventory: {
      sort: page.getByTestId("product-sort-container"),
      activeSort: page.locator(".active_option"),
      names: page.locator(".inventory_item_name"),
      prices: page.locator(".inventory_item_price"),
      addBackpack: page.getByTestId("add-to-cart-sauce-labs-backpack"),
      removeBackpack: page.getByTestId("remove-sauce-labs-backpack"),
      addBikeLight: page.getByTestId("add-to-cart-sauce-labs-bike-light"),
      backpackLink: page.getByTestId("item-4-title-link"),
      backpackAddOnDetails: page.getByRole("button", { name: "Add to cart" }),
      backpackRemoveOnDetails: page.getByRole("button", { name: "Remove" }),
      backToProducts: page.getByTestId("back-to-products"),
    },
    cart: {
      cartLink: page.getByTestId("shopping-cart-link"),
      cartItems: page.locator(".cart_item"),
      checkout: page.getByTestId("checkout"),
      continueShopping: page.getByTestId("continue-shopping"),
      removeBikeLight: page.getByTestId("remove-sauce-labs-bike-light"),
    },
    checkout: {
      firstName: page.getByTestId("firstName"),
      lastName: page.getByTestId("lastName"),
      postalCode: page.getByTestId("postalCode"),
      continue: page.getByTestId("continue"),
      finish: page.getByTestId("finish"),
      cancel: page.getByTestId("cancel"),
      completeHeader: page.locator(".complete-header"),
      backHome: page.getByTestId("back-to-products"),
    },
    menu: {
      open: page.getByRole("button", { name: "Open Menu" }),
      close: page.getByRole("button", { name: "Close Menu" }),
      panel: page.locator(".bm-menu-wrap"),
      reset: page.getByRole("link", { name: "Reset App State" }),
      about: page.getByRole("link", { name: "About" }),
      allItems: page.getByRole("link", { name: "All Items" }),
      logout: page.getByRole("link", { name: "Logout" }),
    },
  };
}
