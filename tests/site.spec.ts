import { test, expect } from "@playwright/test";

const routes = [
  "/",
  "/about/",
  "/about/history/",
  "/about/trust/",
  "/about/vision-mission/",
  "/about/core-values/",
  "/about/chairman/",
  "/about/principal/",
  "/about/management/",
  "/academics/",
  "/academics/methodology/",
  "/academics/calendar/",
  "/faculty/",
  "/admissions/",
  "/facilities/",
  "/rte/",
  "/mandatory-disclosure/",
  "/contact/",
  "/privacy-policy/",
  "/terms/",
];

test.describe("Static School Website Verification", () => {
  for (const route of routes) {
    test(`renders ${route} without console errors or horizontal overflow`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));

      await page.setViewportSize({ width: 1440, height: 900 });
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      expect(errors).toEqual([]);

      const overflowDesktop = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowDesktop).toBe(false);

      await page.setViewportSize({ width: 320, height: 640 });
      const overflowMobile = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowMobile).toBe(false);
    });
  }

  test("faculty search and category filter work", async ({ page }) => {
    await page.goto("/faculty/");
    await expect(page.getByText("Showing 51 of 51 staff members")).toBeVisible();

    await page.getByRole("button", { name: "Principal" }).click();
    await expect(page.getByText("Mr. B. H. Bandihal")).toBeVisible();

    await page.getByRole("button", { name: /All/ }).click();
    await page.getByPlaceholder("Search by name, designation, or department...").fill("Geeta");
    await expect(page.getByText("Mrs. Geeta Badiger")).toBeVisible();
  });
});
