import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import { AlertDialog } from "./AlertDialog";

describe("AlertDialog", () => {
  it("trigger shows and has aria-haspopup=dialog", () => {
    render(
      <AlertDialog
        trigger={<Button>Open</Button>}
        title="Delete?"
      />,
    );
    expect(screen.getByRole("button", { name: "Open" })).toHaveAttribute(
      "aria-haspopup",
      "dialog",
    );
  });

  it("calls onConfirm when confirm clicked", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(
      <AlertDialog
        trigger={<Button>Open</Button>}
        title="Delete?"
        confirmLabel="Delete"
        onConfirm={onConfirm}
        defaultOpen
      />,
    );
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(onConfirm).toHaveBeenCalled();
  });

  it("calls onCancel when cancel clicked", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(
      <AlertDialog
        trigger={<Button>Open</Button>}
        title="Delete?"
        onCancel={onCancel}
        defaultOpen
      />,
    );
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalled();
  });
});
