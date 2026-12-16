import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Toggle } from "./Toggle";

describe("Toggle", () => {
  it("starts unpressed by default", () => {
    render(<Toggle aria-label="Bold">B</Toggle>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
  });

  it("toggles pressed state on click", async () => {
    const user = userEvent.setup();
    render(<Toggle aria-label="Bold">B</Toggle>);
    const btn = screen.getByRole("button");
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "false");
  });

  it("calls onPressedChange with new state", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<Toggle aria-label="Bold" onPressedChange={handler}>B</Toggle>);
    await user.click(screen.getByRole("button"));
    expect(handler).toHaveBeenCalledWith(true);
  });

  it("respects controlled pressed prop", () => {
    render(<Toggle aria-label="Bold" pressed={true}>B</Toggle>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("is disabled when disabled prop set", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<Toggle aria-label="Bold" disabled onPressedChange={handler}>B</Toggle>);
    await user.click(screen.getByRole("button"));
    expect(handler).not.toHaveBeenCalled();
  });
});
