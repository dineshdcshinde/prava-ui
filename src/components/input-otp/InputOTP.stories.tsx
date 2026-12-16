import type { Meta, StoryObj } from "@storybook/react-vite";
import { InputOTP } from "./InputOTP";

const meta = {
  title: "Forms/InputOTP",
  component: InputOTP,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Individual character slots for OTP / verification code entry. Keyboard-navigable, paste-aware.",
      },
    },
  },
} satisfies Meta<typeof InputOTP>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { length: 6, label: "Verification code" },
};

export const Alphanumeric: Story = {
  args: { length: 6, label: "Recovery code", pattern: "alphanumeric" },
};

export const WithError: Story = {
  args: { length: 6, label: "Verification code", error: "Invalid code. Try again." },
};

export const Short: Story = {
  args: { length: 4, label: "PIN" },
};
