import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "./Menubar";

function Setup() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onSelect={vi.fn()}>New file</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

describe("Menubar", () => {
  it("renders with menubar role", () => {
    render(<Setup />);
    expect(screen.getByRole("menubar")).toBeInTheDocument();
  });

  it("content is in the DOM but not open until trigger clicked", () => {
    render(<Setup />);
    // menu exists in DOM but has no data-open attribute
    const menus = screen.queryAllByRole("menu");
    expect(menus.every((m) => !m.hasAttribute("data-open"))).toBe(true);
  });

  it("opens menu on trigger click", async () => {
    const user = userEvent.setup();
    render(<Setup />);
    await user.click(screen.getByRole("menuitem", { name: "File" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("calls onSelect on item click", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={handler}>New file</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>,
    );
    await user.click(screen.getByRole("menuitem", { name: "File" }));
    await user.click(screen.getByRole("menuitem", { name: "New file" }));
    expect(handler).toHaveBeenCalled();
  });
});
