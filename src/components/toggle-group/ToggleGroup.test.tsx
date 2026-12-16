import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "./ToggleGroup";

function Alignment({ onValueChange }: { onValueChange?: (v: string | string[]) => void }) {
  return (
    <ToggleGroup type="single" aria-label="Alignment" onValueChange={onValueChange}>
      <ToggleGroupItem value="left" aria-label="Left">L</ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Center">C</ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Right">R</ToggleGroupItem>
    </ToggleGroup>
  );
}

describe("ToggleGroup", () => {
  it("renders all items", () => {
    render(<Alignment />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("selects an item on click (single)", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<Alignment onValueChange={handler} />);
    await user.click(screen.getByText("L"));
    expect(handler).toHaveBeenCalledWith("left");
  });

  it("toggles item in multiple mode", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(
      <ToggleGroup type="multiple" aria-label="Format" onValueChange={handler}>
        <ToggleGroupItem value="bold">B</ToggleGroupItem>
        <ToggleGroupItem value="italic">I</ToggleGroupItem>
      </ToggleGroup>,
    );
    await user.click(screen.getByText("B"));
    expect(handler).toHaveBeenCalledWith(["bold"]);
    await user.click(screen.getByText("I"));
    expect(handler).toHaveBeenCalledWith(["bold", "italic"]);
  });
});
