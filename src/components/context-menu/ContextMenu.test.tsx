import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextMenu } from "./ContextMenu";

describe("ContextMenu", () => {
  it("menu items not visible initially (not mounted)", () => {
    render(
      <ContextMenu
        trigger={<div data-testid="target">Target</div>}
        items={[{ label: "Copy" }]}
      />,
    );
    // Items are only mounted via usePresence after first open
    expect(screen.queryByText("Copy")).not.toBeInTheDocument();
  });

  it("opens on right-click and shows items", async () => {
    const user = userEvent.setup();
    render(
      <ContextMenu
        trigger={<div data-testid="target">Target</div>}
        items={[{ label: "Copy" }, { label: "Paste" }]}
      />,
    );
    await user.pointer({ target: screen.getByTestId("target"), keys: "[MouseRight]" });
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByText("Copy")).toBeInTheDocument();
  });

  it("calls onSelect when item clicked", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(
      <ContextMenu
        trigger={<div data-testid="target">Target</div>}
        items={[{ label: "Copy", onSelect: handler }]}
      />,
    );
    await user.pointer({ target: screen.getByTestId("target"), keys: "[MouseRight]" });
    await user.click(screen.getByText("Copy"));
    expect(handler).toHaveBeenCalled();
  });
});
