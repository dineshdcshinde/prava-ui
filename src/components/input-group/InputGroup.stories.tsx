import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../input";
import { InputGroup, InputGroupAddon } from "./InputGroup";

const meta = {
  title: "Forms/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
  subcomponents: { InputGroupAddon },
  parameters: {
    docs: {
      description: {
        component: "Wraps an Input with prefix/suffix addons into one visual control.",
      },
    },
  },
} satisfies Meta<typeof InputGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithPrefix: Story = {
  render: () => (
    <InputGroup style={{ maxWidth: "24rem" }}>
      <InputGroupAddon>https://</InputGroupAddon>
      <Input label="Website" placeholder="example.com" />
    </InputGroup>
  ),
};

export const WithSuffix: Story = {
  render: () => (
    <InputGroup style={{ maxWidth: "24rem" }}>
      <Input label="Amount" placeholder="0.00" />
      <InputGroupAddon>USD</InputGroupAddon>
    </InputGroup>
  ),
};

export const BothSides: Story = {
  render: () => (
    <InputGroup style={{ maxWidth: "24rem" }}>
      <InputGroupAddon>$</InputGroupAddon>
      <Input label="Price" placeholder="0.00" />
      <InputGroupAddon>USD</InputGroupAddon>
    </InputGroup>
  ),
};
