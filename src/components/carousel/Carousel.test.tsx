import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./Carousel";

function Setup({ onIndexChange }: { onIndexChange?: (i: number) => void }) {
  return (
    <Carousel aria-label="Test carousel" onIndexChange={onIndexChange}>
      <CarouselContent>
        <CarouselItem>Slide 1</CarouselItem>
        <CarouselItem>Slide 2</CarouselItem>
        <CarouselItem>Slide 3</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
}

describe("Carousel", () => {
  it("renders slides", () => {
    render(<Setup />);
    expect(screen.getByText("Slide 1")).toBeInTheDocument();
    expect(screen.getByText("Slide 3")).toBeInTheDocument();
  });

  it("next button advances index", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<Setup onIndexChange={handler} />);
    await user.click(screen.getByRole("button", { name: "Next slide" }));
    expect(handler).toHaveBeenCalledWith(1);
  });

  it("renders pagination dots", () => {
    render(<Setup />);
    expect(screen.getAllByRole("tab")).toHaveLength(3);
  });

  it("region has aria-label", () => {
    render(<Setup />);
    expect(screen.getByRole("region", { name: "Test carousel" })).toBeInTheDocument();
  });
});
