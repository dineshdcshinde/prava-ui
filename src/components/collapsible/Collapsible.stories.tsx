import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible";

const meta = {
  title: "Layout/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
  subcomponents: { CollapsibleTrigger, CollapsibleContent },
  parameters: {
    docs: {
      description: {
        component: "A primitive show/hide region. Simpler than Accordion — single section, no group.",
      },
    },
  },
} satisfies Meta<typeof Collapsible>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Collapsible {...args} style={{ maxWidth: "24rem" }}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost">Show advanced options</Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div style={{ padding: "0.75rem 0" }}>
          <p>These options are rarely needed. Use with care.</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
};

export const DefaultOpen: Story = {
  render: () => (
    <Collapsible defaultOpen style={{ maxWidth: "24rem" }}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost">Hide details</Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p style={{ padding: "0.75rem 0" }}>Visible by default.</p>
      </CollapsibleContent>
    </Collapsible>
  ),
};
