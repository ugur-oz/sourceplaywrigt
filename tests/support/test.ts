import { expect, test as base } from "@playwright/test";
import { env } from "../../config/env";

export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    const browserLogs: string[] = [];
    page.on("console", (msg) => {
      browserLogs.push(`[${msg.type()}] ${msg.text()}`);
    });

    await use(page);

    if (testInfo.status !== testInfo.expectedStatus && browserLogs.length > 0) {
      await testInfo.attach("browser-console.log", {
        body: Buffer.from(browserLogs.join("\n"), "utf8"),
        contentType: "text/plain",
      });
    }
  },
});
export { expect };

test.beforeEach(async ({ request, baseURL }, testInfo) => {
  const url = baseURL ?? env.baseUrl;
  const response = await request.get(url);
  expect(response.ok()).toBeTruthy();
  testInfo.annotations.push({ type: "suite", description: "e2e-regression" });
});
