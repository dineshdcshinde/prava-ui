import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "./Command";

const meta = {
  title: "Navigation/Command",
  component: Command,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A command palette / search overlay. Type to filter items. Keyboard-first: ↑↓ move, Enter selects, Escape closes.",
      },
    },
  },
} satisfies Meta<typeof Command>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open command palette</Button>
        <Command open={open} onOpenChange={setOpen}>
          <CommandInput placeholder="Search…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem value="new-file" onSelect={() => setOpen(false)}>New file</CommandItem>
              <CommandItem value="open-settings" onSelect={() => setOpen(false)}>Settings</CommandItem>
              <CommandItem value="close" disabled>Close (disabled)</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Recent">
              <CommandItem value="dashboard" onSelect={() => setOpen(false)}>Dashboard</CommandItem>
              <CommandItem value="projects" onSelect={() => setOpen(false)}>Projects</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </>
    );
  },
};
