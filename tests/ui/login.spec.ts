import { expect, test } from "../support/test";
import { env } from "../../config/env";
import testData from "../../data/test-data.json";
import { expectLoginError, expectInventoryHome, login } from "../pages/session.page";

test.describe("login.spec.ts", { tag: "@ui" }, () => {
  const validUsers = [
    env.users.standardUsername,
    env.users.visualUsername,
    env.users.errorUsername,
    env.users.problemUsername,
    env.users.performanceUsername,
  ];

  for (const username of validUsers) {
    test(`Should Login with user "${username}"`, async ({ page }) => {
      await login(page, username);
      await expectInventoryHome(page);
    });
  }

  test("Should Not Login with Wrong Credentials", async ({ page }) => {
    await login(page, env.users.wrongUsername, env.users.wrongPassword);
    await expect(page).toHaveURL(`${env.baseUrl}/`);
    await expectLoginError(page, testData.messages.loginInvalidCredentials);
  });

  test("Should Not Login with Locked User", async ({ page }) => {
    await login(page, env.users.lockedUsername);
    await expect(page).toHaveURL(`${env.baseUrl}/`);
    await expectLoginError(page, testData.messages.lockedOutError);
  });

  test("Should Not Login with Empty User", async ({ page }) => {
    await login(page, "", env.users.standardPassword);
    await expectLoginError(page, testData.messages.loginUserRequired);
  });

  test("Should Not Login with Empty Password", async ({ page }) => {
    await login(page, env.users.standardUsername, "");
    await expectLoginError(page, testData.messages.loginPasswordRequired);
  });

  test("Should Not Login with Empty Credential", async ({ page }) => {
    await login(page, "", "");
    await expectLoginError(page, testData.messages.loginUserRequired);
  });
});
