import axe from "axe-core";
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
  test(`${route.slug} browser accessibility baseline`, async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name.includes("mobile"),
      "Browser accessibility smoke runs on the desktop baseline."
    );

    await page.addInitScript(() => {
      window.localStorage.setItem("aetherpane-theme", "classic");
    });
    await page.goto(route.path);
    await page.addScriptTag({ content: axe.source });

    const results = await page.evaluate(async () => {
      return await axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa"],
        },
      });
    });

    expect(results.violations, results.violations.map((item) => item.id).join(", ")).toEqual([]);
  });
}
