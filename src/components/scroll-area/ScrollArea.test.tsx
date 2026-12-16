import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScrollArea } from "./ScrollArea";

describe("ScrollArea", () => {
  it("renders children", () => {
    render(<ScrollArea>content</ScrollArea>);
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("sets data-orientation", () => {
    render(<ScrollArea orientation="horizontal" data-testid="sa">x</ScrollArea>);
    expect(screen.getByTestId("sa")).toHaveAttribute("data-orientation", "horizontal");
  });

  it("defaults to vertical", () => {
    render(<ScrollArea data-testid="sa">x</ScrollArea>);
    expect(screen.getByTestId("sa")).toHaveAttribute("data-orientation", "vertical");
  });
});
