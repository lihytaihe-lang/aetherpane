import React from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { axe } from "vitest-axe";
import CaseStudyPage from "./CaseStudyPage";
import { ThemeProvider } from "../theme";

describe("CaseStudyPage accessibility", () => {
  it("has no detectable accessibility violations", async () => {
    const view = render(
      <ThemeProvider>
        <MemoryRouter>
          <CaseStudyPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    const results = await axe(view.container, {
      rules: {
        "color-contrast": { enabled: false },
      },
    });

    expect(results.violations).toHaveLength(0);
  });
});
