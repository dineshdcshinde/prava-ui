import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Kbd } from "./Kbd";

describe("Kbd", () => {
  it("renders a kbd element with the given key name", () => {
    render(<Kbd>⌘</Kbd>);
    expect(screen.getByText("⌘").tagName).toBe("KBD");
  });

  it("applies data-size attribute", () => {
    render(<Kbd size="sm">Esc</Kbd>);
    expect(screen.getByText("Esc")).toHaveAttribute("data-size", "sm");
  });

  it("forwards className and extra props", () => {
    render(<Kbd className="custom" data-testid="k">K</Kbd>);
    const el = screen.getByTestId("k");
    expect(el).toHaveClass("prava-kbd", "custom");
  });
});
