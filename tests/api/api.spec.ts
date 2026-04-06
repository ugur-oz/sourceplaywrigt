import { expect, test } from "../support/test";
import { env } from "../../config/env";

test.describe("api.spec.ts", { tag: "@api" }, () => {
  test("GET / should return 200", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/`);
    expect(res.status()).toBe(200);
  });

  test("GET / should return HTML content type", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/`);
    expect(res.headers()["content-type"] ?? "").toContain("text/html");
  });

  test("GET / should contain Swag Labs login text", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/`);
    const html = await res.text();
    expect(html).toContain("Swag Labs");
  });

  test("GET /robots.txt should return 200", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/robots.txt`);
    expect(res.status()).toBe(200);
  });

  test("GET /robots.txt should not be empty", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/robots.txt`);
    const text = await res.text();
    expect(text.trim().length).toBeGreaterThan(0);
  });

  test("GET /favicon.ico should return 200", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/favicon.ico`);
    expect(res.status()).toBe(200);
  });

  test("GET protected /inventory.html should return 404 (no auth)", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/inventory.html`);
    expect(res.status()).toBe(404);
  });

  test("GET protected /cart.html should return 404 (no auth)", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/cart.html`);
    expect(res.status()).toBe(404);
  });

  test("GET protected /checkout-step-one.html should return 404 (no auth)", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/checkout-step-one.html`);
    expect(res.status()).toBe(404);
  });

  test("GET unknown route should return 404", async ({ request }) => {
    const res = await request.get(`${env.baseUrl}/definitely-not-a-real-route`);
    expect(res.status()).toBe(404);
  });

  test("HEAD / should be reachable", async ({ request }) => {
    const res = await request.fetch(`${env.baseUrl}/`, { method: "HEAD" });
    expect(res.status()).toBeGreaterThanOrEqual(200);
    expect(res.status()).toBeLessThan(500);
  });

  test("GET / response time should be acceptable", async ({ request }) => {
    const start = Date.now();
    const res = await request.get(`${env.baseUrl}/`);
    const elapsed = Date.now() - start;
    expect(res.status()).toBe(200);
    expect(elapsed).toBeLessThan(5000);
  });
});
