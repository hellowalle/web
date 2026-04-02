import { test, expect } from "@playwright/test";

test("game page loads and shows canvas", async ({ page }) => {
  await page.goto("/");
  // Phaser renders into a canvas element
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible({ timeout: 10000 });
});

test("page title is Tank Battle", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Tank Battle");
});
