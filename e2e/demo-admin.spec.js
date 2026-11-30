import { expect, test } from "@playwright/test";

test("Demo Admin serves its HTML application shell", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Universal Admin UI — Demo Admin/);
  await expect(page.locator("#app")).toBeAttached();
});
