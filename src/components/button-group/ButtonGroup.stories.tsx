import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import { ButtonGroup } from "./ButtonGroup";

const meta = {
  title: "Actions/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Joins Button children into one visual unit. Children manage their own state.",
      },
    },
  },
} satisfies Meta<typeof ButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ViewSwitcher: Story = {
  render: () => {
    const [view, setView] = useState("list");
    return (
      <ButtonGroup aria-label="View">
        <Button variant="outline" aria-pressed={view === "list"} onClick={() => setView("list")}>List</Button>
        <Button variant="outline" aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</Button>
        <Button variant="outline" aria-pressed={view === "map"} onClick={() => setView("map")}>Map</Button>
      </ButtonGroup>
    );
  },
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Time range" style={{ width: "8rem" }}>
      <Button variant="outline">Day</Button>
      <Button variant="outline">Week</Button>
      <Button variant="outline">Month</Button>
    </ButtonGroup>
  ),
};
