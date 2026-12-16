import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toggle } from "./Toggle";

const meta = {
  title: "Actions/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A two-state button. aria-pressed reflects the current state. Use in toolbars and filter bars.",
      },
    },
  },
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "Bold", "aria-label": "Bold", defaultPressed: false },
};

export const Pressed: Story = {
  args: { children: "Bold", "aria-label": "Bold", defaultPressed: true },
};

export const Outline: Story = {
  args: { children: "Italic", "aria-label": "Italic", variant: "outline" },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Toggle size="sm" aria-label="Small">Sm</Toggle>
      <Toggle size="md" aria-label="Medium">Md</Toggle>
      <Toggle size="lg" aria-label="Large">Lg</Toggle>
    </div>
  ),
};
