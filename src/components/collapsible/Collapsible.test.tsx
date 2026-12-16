import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible";

function Setup(props?: Partial<Parameters<typeof Collapsible>[0]>) {
  return (
    <Collapsible {...props}>
      <CollapsibleTrigger asChild>
        <Button>Toggle</Button>
      </CollapsibleTrigger>
      <CollapsibleContent>Hidden content</CollapsibleContent>
    </Collapsible>
  );
}

describe("Collapsible", () => {
  it("content region has aria-labelledby pointing to trigger", () => {
    render(<Setup />);
    const region = screen.getByRole("region");
    const trigger = screen.getByRole("button", { name: "Toggle" });
    expect(trigger.id).toBeTruthy();
    expect(region).toHaveAttribute("aria-labelledby", trigger.id);
  });

  it("trigger has aria-expanded=false by default", () => {
    render(<Setup />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");
  });

  it("expands on trigger click", async () => {
    const user = userEvent.setup();
    render(<Setup />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true");
  });

  it("calls onOpenChange", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<Setup onOpenChange={handler} />);
    await user.click(screen.getByRole("button"));
    expect(handler).toHaveBeenCalledWith(true);
  });
});
