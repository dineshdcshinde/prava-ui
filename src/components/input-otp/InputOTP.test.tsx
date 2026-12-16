import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { InputOTP } from "./InputOTP";

describe("InputOTP", () => {
  it("renders the correct number of slots", () => {
    render(<InputOTP label="Code" length={6} />);
    expect(screen.getAllByRole("textbox")).toHaveLength(6);
  });

  it("each slot has an aria-label", () => {
    render(<InputOTP label="Code" length={4} />);
    expect(screen.getByRole("textbox", { name: "Digit 1 of 4" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Digit 4 of 4" })).toBeInTheDocument();
  });

  it("types a digit into the first slot", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<InputOTP label="Code" length={4} onChange={handler} />);
    const first = screen.getByRole("textbox", { name: "Digit 1 of 4" });
    await user.click(first);
    await user.keyboard("5");
    expect(handler).toHaveBeenCalledWith("5");
  });

  it("fires onComplete when all slots filled", async () => {
    const user = userEvent.setup();
    const complete = vi.fn();
    render(<InputOTP label="Code" length={4} onComplete={complete} />);
    const first = screen.getByRole("textbox", { name: "Digit 1 of 4" });
    await user.click(first);
    await user.keyboard("1234");
    expect(complete).toHaveBeenCalledWith("1234");
  });

  it("shows error message", () => {
    render(<InputOTP label="Code" length={4} error="Invalid code" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid code");
  });
});
