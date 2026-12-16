import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollArea } from "./ScrollArea";

const meta = {
  title: "Layout/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A scrollable container with consistent Prava-styled scrollbars across browsers. CSS-only — no layout shift.",
      },
    },
  },
} satisfies Meta<typeof ScrollArea>;
export default meta;
type Story = StoryObj<typeof meta>;

const items = Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`);

export const Vertical: Story = {
  render: () => (
    <ScrollArea style={{ height: 200, border: "1px solid var(--prava-color-border)", borderRadius: "var(--prava-radius-md)", padding: "0.5rem" }}>
      {items.map((item) => (
        <div key={item} style={{ padding: "0.25rem 0.5rem" }}>{item}</div>
      ))}
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ScrollArea orientation="horizontal" style={{ width: 300, border: "1px solid var(--prava-color-border)", borderRadius: "var(--prava-radius-md)", padding: "0.5rem" }}>
      <div style={{ display: "flex", gap: "0.5rem", width: "max-content" }}>
        {items.map((item) => (
          <div key={item} style={{ padding: "0.5rem 1rem", background: "var(--prava-color-surface-raised)", borderRadius: "var(--prava-radius-sm)", whiteSpace: "nowrap" }}>{item}</div>
        ))}
      </div>
    </ScrollArea>
  ),
};
