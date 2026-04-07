import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import CaseStudyPage from "./CaseStudyPage";
import { ThemeProvider } from "../theme";

describe("CaseStudyPage", () => {
  it("renders all three repair examples", () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <CaseStudyPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      screen.getByRole("heading", {
        name: /real repairs make the skill/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/chaotic landing to structured landing/i)).toBeInTheDocument();
    expect(screen.getByText(/ordinary dashboard to premium dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/over-decorated showcase to restrained showcase/i)).toBeInTheDocument();
  });

  it("shows before and after code blocks", () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <CaseStudyPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getAllByRole("button", { name: /copy/i }).length).toBeGreaterThanOrEqual(6);
  });
});
