import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContextMenu } from "./ContextMenu";

const meta = {
  title: "Overlays/ContextMenu",
  component: ContextMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A menu opened by right-click (or 500ms long-press on touch). Same items API as DropdownMenu.",
      },
    },
  },
} satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    trigger: <div>Right-click me</div>,
    items: [],
  },
  render: () => (
    <ContextMenu
      trigger={
        <div
          style={{
            padding: "2rem",
            border: "2px dashed var(--prava-color-border)",
            borderRadius: "var(--prava-radius-md)",
            userSelect: "none",
            cursor: "context-menu",
          }}
        >
          Right-click anywhere here
        </div>
      }
      items={[
        { label: "Open" },
        { label: "Rename" },
        { separator: true },
        { label: "Delete", tone: "danger" },
      ]}
    />
  ),
};
