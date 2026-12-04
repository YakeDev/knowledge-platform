import { test } from "node:test";
import assert from "node:assert/strict";
import { publicAnalyticsUrl } from "../src/lib/analytics";

test("analytics strips query parameters and fragments", () => {
  assert.equal(publicAnalyticsUrl("https://yakedev.vercel.app/library?token=secret#section"), "https://yakedev.vercel.app/library");
});
test("analytics excludes private and API routes", () => {
  for (const path of ["/studio", "/studio/", "/studio/edit", "/api", "/api/studio/login"]) {
    assert.equal(publicAnalyticsUrl("https://yakedev.vercel.app" + path), null);
  }
});
test("analytics preserves public routes and rejects invalid URLs", () => {
  assert.equal(publicAnalyticsUrl("https://yakedev.vercel.app/"), "https://yakedev.vercel.app/");
  assert.equal(publicAnalyticsUrl("invalid"), null);
  assert.equal(publicAnalyticsUrl("javascript:alert(1)"), null);
});
