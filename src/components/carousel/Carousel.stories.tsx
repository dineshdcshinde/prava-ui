import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./Carousel";

const meta = {
  title: "Display/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A scrollable sequence of slides with optional prev/next controls and pagination dots.",
      },
    },
  },
} satisfies Meta<typeof Carousel>;
export default meta;
type Story = StoryObj<typeof meta>;

const colors = ["#2b4db5", "#c22826", "#125b3a", "#7f490c", "#005581"];

export const Default: Story = {
  args: { "aria-label": "Featured items" },
  render: () => (
    <Carousel aria-label="Featured items" style={{ maxWidth: "32rem" }}>
      <CarouselContent>
        {colors.map((color, i) => (
          <CarouselItem key={i}>
            <div style={{ height: "200px", background: color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "1.5rem", fontWeight: 600 }}>
              Slide {i + 1}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  ),
};
