import { defineConfig, devices } from "@playwright/test";
import type { ReporterDescription } from "@playwright/test";
import { env } from "./config/env";

const reporters: ReporterDescription[] = [
  ["list"],
  ["html", { outputFolder: "playwright-report", open: "never" }],
];

if (env.xray.enabled) {
  reporters.push([
    "playwright-xray",
    {
      jira: {
        url: env.xray.jiraUrl,
        type: env.xray.jiraType,
        apiVersion: env.xray.jiraApiVersion,
      },
      cloud: {
        client_id: env.xray.clientId,
        client_secret: env.xray.clientSecret,
      },
      projectKey: env.xray.projectKey,
      testPlan: env.xray.testPlan,
      debug: env.xray.debug,
      dryRun: env.xray.dryRun,
      runResult: true,
      uploadScreenShot: env.xray.uploadScreenshot,
      uploadTrace: env.xray.uploadTrace,
      uploadVideo: env.xray.uploadVideo,
      stepCategories: ["expect", "pw:api", "test.step"],
    },
  ]);
}

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
    toHaveScreenshot: {
      maxDiffPixels: 200,
    },
  },
  snapshotPathTemplate: "{testDir}/__snapshots__/{testFileName}/{arg}-{projectName}{ext}",
  reporter: reporters,
  use: {
    baseURL: env.baseUrl,
    testIdAttribute: "data-test",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "api",
      testMatch: "**/api/**/*.spec.ts",
    },
    {
      name: "chromium",
      testIgnore: "**/api/**",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      testIgnore: "**/api/**",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      testIgnore: "**/api/**",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
