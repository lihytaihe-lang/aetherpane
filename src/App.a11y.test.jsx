import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { AppRoutes } from "./App";
import { ThemeProvider } from "./theme";

const ROUTE_TIMEOUT = 5000;

afterEach(() => {
  cleanup();
});

async function renderRoute(route, headingPattern, options = {}) {
  const view = render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[route]}>
        <AppRoutes />
      </MemoryRouter>
    </ThemeProvider>
  );

  await screen.findByRole("heading", {
    name: headingPattern,
  }, {
    timeout: ROUTE_TIMEOUT,
  });

  if (options.excludeIframes) {
    view.container.querySelectorAll("iframe").forEach((element) => element.remove());
  }

  const results = await axe(view.container, {
    rules: {
      // JSDOM cannot reliably compute browser color contrast, so browser a11y
      // coverage in Playwright owns that part of the release gate.
      "color-contrast": { enabled: false },
    },
  });
  return results;
}

describe("AetherPane accessibility", () => {
  it("has no detectable accessibility violations on landing", async () => {
    const results = await renderRoute("/landing", /premium pages begin with/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on showcase", async () => {
    const results = await renderRoute("/showcase", /product stories feel premium/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on dashboard", async () => {
    const results = await renderRoute("/dashboard", /calm shells support/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on settings", async () => {
    const results = await renderRoute("/settings", /utility pages feel polished/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on case study", async () => {
    const results = await renderRoute("/case-study", /real repairs make the skill/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on tokens", async () => {
    const results = await renderRoute("/tokens", /design tokens/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on playground", async () => {
    const results = await renderRoute("/playground", /edit markup in real time/i, {
      excludeIframes: true,
    });
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on animations", async () => {
    const results = await renderRoute("/animations", /animation library/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on not found", async () => {
    const results = await renderRoute("/missing-route", /page not found/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on components", async () => {
    const results = await renderRoute("/components", /reusable building blocks for/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on templates", async () => {
    const results = await renderRoute("/templates", /start from a usable page shell/i);
    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on repair", async () => {
    const results = await renderRoute("/repair", /diagnose rough pages/i);
    expect(results.violations).toHaveLength(0);
  });
});
