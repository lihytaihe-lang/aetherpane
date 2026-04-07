import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
} from "./ui";

describe("Tabs", () => {
  it("renders the active tab content and switches with keyboard navigation", () => {
    render(
      <Tabs defaultValue="overview" label="Sections">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview content</TabsContent>
        <TabsContent value="details">Details content</TabsContent>
        <TabsContent value="settings">Settings content</TabsContent>
      </Tabs>
    );

    expect(screen.getByRole("tabpanel")).toHaveTextContent("Overview content");

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    overviewTab.focus();
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });

    expect(screen.getByRole("tab", { name: "Details" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Details content");
  });
});

describe("Dropdown", () => {
  it("opens, supports keyboard navigation, and selects an option", () => {
    function TestDropdown() {
      const [value, setValue] = React.useState("Stable");

      return (
        <Dropdown onChange={setValue} value={value}>
          <DropdownTrigger>{value}</DropdownTrigger>
          <DropdownContent>
            <DropdownItem value="Stable">Stable</DropdownItem>
            <DropdownItem value="Beta">Beta</DropdownItem>
            <DropdownSeparator />
            <DropdownItem disabled value="Preview">
              Preview
            </DropdownItem>
          </DropdownContent>
        </Dropdown>
      );
    }

    render(<TestDropdown />);

    const trigger = screen.getByRole("combobox", { name: "Stable" });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    expect(screen.getByRole("option", { name: "Stable" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("option", { name: "Beta" }));

    expect(screen.getByRole("combobox", { name: "Beta" })).toBeInTheDocument();
  });
});

describe("Tooltip", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("appears on focus after the configured delay", async () => {
    render(
      <Tooltip content="Helpful hint" delay={300} side="top">
        <button className="button secondary" type="button">
          Hover me
        </button>
      </Tooltip>
    );

    const trigger = screen.getByRole("button", { name: "Hover me" });
    fireEvent.focus(trigger);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(300);
    });

    expect(screen.getByRole("tooltip")).toHaveTextContent("Helpful hint");
    expect(trigger).toHaveAttribute("aria-describedby");
  });
});
