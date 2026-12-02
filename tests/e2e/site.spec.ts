import { expect, test } from "@playwright/test";

const PUBLIC_PAGES = [
  "/",
  "/contact",
  "/cement-for-your-home",
  "/guides",
  "/faq",
];

const VIEWPORTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

test.describe("Contact consultation form", () => {
  test("validates required fields and submits cleanly to thank-you state", async ({
    page,
  }) => {
    await page.goto("/contact");

    await page.getByRole("button", { name: /Get Expert Consultation/i }).click();

    await expect(page.locator("#err-name")).toBeVisible();
    await expect(page.locator("#err-mobile")).toBeVisible();
    await expect(page.locator("#err-city")).toBeVisible();
    await expect(page.locator("#err-question")).toBeVisible();
    await expect(page.locator("#err-consent")).toBeVisible();

    await page.locator("#contact-name").fill("Demo Homebuilder");
    await page.locator("#contact-mobile").fill("1234567890");
    await page.locator("#contact-city").fill("Nashik");
    await page
      .locator("#contact-question")
      .fill("Which cement and curing schedule should I discuss for a G+1 slab?");
    await page.locator("#contact-consent").check();

    await page.getByRole("button", { name: /Get Expert Consultation/i }).click();
    await expect(page.locator("#err-mobile")).toContainText(
      "Enter a valid 10-digit Indian mobile number."
    );

    await page.locator("#contact-mobile").fill("9876543210");
    await page.getByRole("button", { name: /Get Expert Consultation/i }).click();

    const status = page.getByRole("status");
    await expect(status).toBeVisible();
    await expect(status).toContainText(/Thank you/i);
  });
});

test.describe("Responsive horizontal overflow check", () => {
  for (const viewport of VIEWPORTS) {
    for (const route of PUBLIC_PAGES) {
      test(`${route} has no horizontal overflow at ${viewport.name}`, async ({
        page,
      }) => {
        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });
        const response = await page.goto(route);
        expect(response?.status()).toBeLessThan(400);

        const dimensions = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));

        expect(dimensions.scrollWidth).toBeLessThanOrEqual(
          dimensions.innerWidth
        );
      });
    }
  }
});
