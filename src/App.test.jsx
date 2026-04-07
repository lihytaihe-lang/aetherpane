import React from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "./App";
import { ThemeProvider } from "./theme";

const ROUTE_TIMEOUT = 5000;

afterEach(() => {
  window.location.hash = "";
});

describe("AetherPane routes", () => {
  it("renders the landing page by default", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/landing"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /premium pages begin with/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the showcase page when the hash route changes", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/showcase"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /product stories feel premium/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the dashboard page", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/dashboard"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /calm shells support/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the settings page", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/settings"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /utility pages feel polished/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the case study page", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/case-study"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /real repairs make the skill/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the tokens page", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/tokens"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /design tokens/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the playground page", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/playground"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /edit markup in real time/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the animations page", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/animations"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /animation library/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the not found page for an unknown route", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/missing-route"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /page not found/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the component gallery route", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/components"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /reusable building blocks for/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the starter templates route", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/templates"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /start from a usable page shell/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });

  it("renders the repair workflow route", async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/repair"]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(
      await screen.findByRole("heading", {
        name: /diagnose rough pages/i,
      }, {
        timeout: ROUTE_TIMEOUT,
      })
    ).toBeInTheDocument();
  });
});
