import { expect, test } from "@playwright/test";

const routes = [
  { slug: "landing", path: "/#/landing" },
  { slug: "showcase", path: "/#/showcase" },
  { slug: "dashboard", path: "/#/dashboard" },
  { slug: "settings", path: "/#/settings" },
  { slug: "case-study", path: "/#/case-study" },
  { slug: "playground", path: "/#/playground" },
  { slug: "animations", path: "/#/animations" },
  { slug: "tokens", path: "/#/tokens" },
  { slug: "components", path: "/#/components" },
  { slug: "templates", path: "/#/templates" },
  { slug: "repair", path: "/#/repair" },
];

for (const route of routes) {
  test(`${route.slug} visual baseline`, async ({ page }) => {
    await page.setViewportSize(page.viewportSize() ?? { width: 1440, height: 1200 });
    await page.addInitScript(() => {
      window.localStorage.setItem("aetherpane-theme", "classic");
    });
    await page.goto(route.path);
    await page.addStyleTag({
      content: `
        *,
        *::before,
        *::after {
          animation: none !important;
          transition: none !important;
          caret-color: transparent !important;
        }
      `,
    });
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(300);
    await expect(page).toHaveScreenshot(`${route.slug}.png`, {
      fullPage: true,
      timeout: 15000,
    });
  });
}
