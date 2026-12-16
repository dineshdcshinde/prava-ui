import type { Meta, StoryObj } from "@storybook/react-vite";
import { Kbd } from "./Kbd";

const meta = {
  title: "Display/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Displays a keyboard key name styled as a physical key cap. Use multiple Kbd elements for key chords.",
      },
    },
  },
} satisfies Meta<typeof Kbd>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "⌘" },
};

export const Chord: Story = {
  render: () => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
      <Kbd>⌘</Kbd> <Kbd>Shift</Kbd> <Kbd>P</Kbd>
    </span>
  ),
};

export const Small: Story = {
  args: { children: "Esc", size: "sm" },
};

export const InContext: Story = {
  render: () => (
    <p style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
      Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open command palette
    </p>
  ),
};
