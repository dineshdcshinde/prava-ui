import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { HoverCard } from "./HoverCard";

describe("HoverCard", () => {
  it("trigger has aria-haspopup=dialog", () => {
    render(
      <HoverCard trigger={<button>Hover me</button>}>Card content</HoverCard>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-haspopup", "dialog");
  });

  it("content appears on mouse enter (after delay)", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <HoverCard trigger={<button>Hover me</button>} openDelay={0}>
        Card content
      </HoverCard>,
    );
    await user.hover(screen.getByRole("button"));
    // content should be in the DOM after delay=0
    expect(await screen.findByText("Card content")).toBeInTheDocument();
  });
});
