import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import { ButtonGroup } from "./ButtonGroup";

describe("ButtonGroup", () => {
  it("renders a group role", () => {
    render(
      <ButtonGroup aria-label="View">
        <Button variant="outline">List</Button>
        <Button variant="outline">Grid</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("group", { name: "View" })).toBeInTheDocument();
  });

  it("sets data-orientation", () => {
    render(
      <ButtonGroup orientation="vertical" aria-label="v">
        <Button variant="outline">A</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("group")).toHaveAttribute("data-orientation", "vertical");
  });
});
