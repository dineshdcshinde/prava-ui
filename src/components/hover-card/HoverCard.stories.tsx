import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "../avatar";
import { HoverCard } from "./HoverCard";

const meta = {
  title: "Overlays/HoverCard",
  component: HoverCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Floating card shown on hover or focus. Not triggered on touch — use Popover for that.",
      },
    },
  },
} satisfies Meta<typeof HoverCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { trigger: <a href="#">@dinesh</a> },
  render: () => (
    <div style={{ padding: "4rem 2rem" }}>
      <HoverCard
        trigger={
          <a href="#" style={{ color: "var(--prava-color-primary-text)" }}>
            @dinesh
          </a>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <Avatar firstName="Dinesh" lastName="Shinde" />
          <strong>Dinesh Shinde</strong>
          <span style={{ color: "var(--prava-color-text-muted)" }}>Building Prava UI</span>
        </div>
      </HoverCard>
    </div>
  ),
};
