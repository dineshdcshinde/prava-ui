import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "./NavigationMenu";

function Setup() {
  return (
    <NavigationMenu>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Products</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="#">Prava UI</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}

describe("NavigationMenu", () => {
  it("renders with navigation role", () => {
    render(<Setup />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("content not visible (no data-open) until trigger clicked", () => {
    render(<Setup />);
    const groups = screen.queryAllByRole("group");
    expect(groups.every((g) => !g.hasAttribute("data-open"))).toBe(true);
  });

  it("renders link in content after trigger click", () => {
    render(<Setup />);
    expect(screen.queryByText("Prava UI")).not.toBeInTheDocument();
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    expect(screen.getByText("Prava UI")).toBeInTheDocument();
  });
});
