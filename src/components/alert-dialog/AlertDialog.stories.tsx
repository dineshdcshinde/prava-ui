import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import { AlertDialog } from "./AlertDialog";

const meta = {
  title: "Overlays/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A modal requiring an explicit choice. Backdrop click and Escape alone do not close it — the user must pick Cancel or Confirm.",
      },
    },
  },
} satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    trigger: <Button variant="outline">Open alert</Button>,
    title: "Are you absolutely sure?",
    description: "This action cannot be undone. All data will be permanently deleted.",
    confirmLabel: "Yes, delete",
    cancelLabel: "Cancel",
    confirmVariant: "destructive",
  },
};

export const Simple: Story = {
  args: {
    trigger: <Button>Confirm purchase</Button>,
    title: "Confirm your purchase",
    confirmLabel: "Purchase",
  },
};
