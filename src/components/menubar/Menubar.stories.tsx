import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "./Menubar";

const meta = {
  title: "Navigation/Menubar",
  component: Menubar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A horizontal application-style menu bar. ← → move between menus; ↓ opens a menu.",
      },
    },
  },
} satisfies Meta<typeof Menubar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [wrap, setWrap] = useState(false);
    return (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => {}}>New file <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
            <MenubarItem onSelect={() => {}}>Open…</MenubarItem>
            <MenubarSeparator />
            <MenubarItem disabled onSelect={() => {}}>Save <MenubarShortcut>⌘S</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked={wrap} onCheckedChange={setWrap}>
              Word wrap
            </MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    );
  },
};
