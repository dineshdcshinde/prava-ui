import {
  Children,
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
} from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { useControllable } from "../../internal/useControllable";
import { usePravaConfig } from "../provider/PravaProvider";

type CarouselContextValue = {
  index: number;
  count: number;
  id: string;
  orientation: "horizontal" | "vertical";
  goTo: (i: number) => void;
  goNext: () => void;
  goPrev: () => void;
};

const CarouselContext = createContext<CarouselContextValue>({
  index: 0,
  count: 0,
  id: "",
  orientation: "horizontal",
  goTo: () => {},
  goNext: () => {},
  goPrev: () => {},
});

export type CarouselProps = HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
  loop?: boolean;
  autoPlay?: number;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
  children?: ReactNode;
};

export type CarouselContentProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type CarouselItemProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type CarouselNavProps = HTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
};

export function CarouselContent({ className, children, ...props }: CarouselContentProps) {
  const { id, orientation } = useContext(CarouselContext);
  return (
    <div
      {...props}
      id={`${id}-track`}
      className={["prava-carousel__track", className].filter(Boolean).join(" ")}
      data-orientation={orientation}
    >
      {Children.map(children, (child, i) => (
        <div
          className="prava-carousel__item-wrapper"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${Children.count(children)}`}
        >
          {child}
        </div>
      ))}
    </div>
  );
}

export function CarouselItem({ className, children, ...props }: CarouselItemProps) {
  return (
    <div {...props} className={["prava-carousel__item", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

export function CarouselPrevious({ className, children, ...props }: CarouselNavProps) {
  const { goPrev, index } = useContext(CarouselContext);
  return (
    <button
      {...props}
      type="button"
      className={["prava-carousel__nav prava-carousel__nav--prev", className]
        .filter(Boolean)
        .join(" ")}
      aria-label="Previous slide"
      onClick={goPrev}
    >
      {children ?? (
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 4L6 8l4 4" />
        </svg>
      )}
    </button>
  );
}

export function CarouselNext({ className, children, ...props }: CarouselNavProps) {
  const { goNext } = useContext(CarouselContext);
  return (
    <button
      {...props}
      type="button"
      className={["prava-carousel__nav prava-carousel__nav--next", className]
        .filter(Boolean)
        .join(" ")}
      aria-label="Next slide"
      onClick={goNext}
    >
      {children ?? (
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 4l4 4-4 4" />
        </svg>
      )}
    </button>
  );
}

export function CarouselDots({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { index, count, goTo } = useContext(CarouselContext);
  return (
    <div
      {...props}
      role="tablist"
      aria-label="Slides"
      className={["prava-carousel__dots", className].filter(Boolean).join(" ")}
    >
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-label={`Go to slide ${i + 1}`}
          className="prava-carousel__dot"
          data-active={i === index ? "" : undefined}
          onClick={() => goTo(i)}
        />
      ))}
    </div>
  );
}

/**
 * A horizontally scrollable sequence of slides with optional prev/next controls and dots.
 * @example
 * ```tsx
 * import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots } from '@pravalabs/ui/carousel';
 * <Carousel aria-label="Featured items">
 *   <CarouselContent>
 *     <CarouselItem>Slide 1</CarouselItem>
 *     <CarouselItem>Slide 2</CarouselItem>
 *   </CarouselContent>
 *   <CarouselPrevious />
 *   <CarouselNext />
 *   <CarouselDots />
 * </Carousel>
 * ```
 */
export function Carousel({
  orientation = "horizontal",
  loop = false,
  autoPlay,
  index: indexProp,
  defaultIndex = 0,
  onIndexChange,
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: CarouselProps) {
  const [index, setIndex] = useControllable(
    indexProp,
    defaultIndex,
    onIndexChange,
  );
  const id = useId();
  const { direction } = usePravaConfig();
  const trackRef = useRef<HTMLElement | null>(null);
  // Count items by scanning CarouselContent children
  const count = useRef(0);

  // Scroll the track to the active slide
  useEffect(() => {
    const track = document.getElementById(`${id}-track`);
    if (!track) return;
    const slides = track.children;
    count.current = slides.length;
    if (slides[index]) {
      (slides[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: orientation === "horizontal" ? "start" : "nearest",
      });
    }
  }, [index, id, orientation]);

  // Count CarouselContent > CarouselItem children for dots
  // We'll derive count from the DOM after render
  const totalSlides = (() => {
    let n = 0;
    Children.forEach(children, (child: any) => {
      if (child?.type === CarouselContent)
        n = Children.count(child.props.children);
    });
    return n;
  })();

  const clamp = (i: number) => {
    if (loop) return (i + totalSlides) % totalSlides;
    return Math.max(0, Math.min(i, totalSlides - 1));
  };
  const goTo = (i: number) => setIndex(clamp(i));
  const goNext = () => goTo(index + 1);
  const goPrev = () => goTo(index - 1);

  // Auto-play
  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(goNext, autoPlay);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, index]);

  return (
    <CarouselContext.Provider
      value={{ index, count: totalSlides, id, orientation, goTo, goNext, goPrev }}
    >
      <div
        {...props}
        className={["prava-carousel", className].filter(Boolean).join(" ")}
        role="region"
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        data-orientation={orientation}
        dir={orientation === "horizontal" ? direction : undefined}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}
