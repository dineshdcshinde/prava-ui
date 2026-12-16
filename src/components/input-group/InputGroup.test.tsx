import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { InputGroup, InputGroupAddon } from "./InputGroup";

describe("InputGroup", () => {
  it("renders addon text and input together", () => {
    render(
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <Input label="Website" placeholder="example.com" />
      </InputGroup>,
    );
    expect(screen.getByText("https://")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("forwards className", () => {
    render(
      <InputGroup className="custom" data-testid="g">
        <Input label="x" />
      </InputGroup>,
    );
    expect(screen.getByTestId("g")).toHaveClass("prava-input-group", "custom");
  });
});
