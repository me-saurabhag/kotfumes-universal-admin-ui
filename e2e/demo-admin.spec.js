import { expect, test } from "@playwright/test";

test("Demo Admin serves its sign-in application shell", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Sign In");
  await expect(page.locator("#app")).toBeAttached();
});
