import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./Command";

function Setup({ onSelect = vi.fn() }: { onSelect?: () => void }) {
  return (
    <Command defaultOpen>
      <CommandInput />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem value="new-file" onSelect={onSelect}>New file</CommandItem>
          <CommandItem value="settings" onSelect={onSelect}>Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

describe("Command", () => {
  it("renders items when open", () => {
    render(<Setup />);
    expect(screen.getByText("New file")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("filters items on input", async () => {
    const user = userEvent.setup();
    render(<Setup />);
    // Input has type="text" and aria attributes; find it by its placeholder
    const input = screen.getByPlaceholderText("Search…");
    await user.click(input);
    await user.type(input, "file");
    expect(screen.getByText("New file")).toBeInTheDocument();
    expect(screen.queryByText("Settings")).not.toBeInTheDocument();
  });

  it("calls onSelect on item click", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<Setup onSelect={handler} />);
    await user.click(screen.getByText("New file"));
    expect(handler).toHaveBeenCalled();
  });
});
