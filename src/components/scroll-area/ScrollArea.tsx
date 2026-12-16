import type { HTMLAttributes, ReactNode } from "react";

export type ScrollAreaProps = HTMLAttributes<HTMLDivElement> & {
  /** Which axis gets the custom scrollbar. */
  orientation?: "vertical" | "horizontal" | "both";
  children?: ReactNode;
};

/**
 * A scrollable container with consistent, Prava-styled scrollbars across browsers.
 * @example
 * ```tsx
 * import { ScrollArea } from '@pravalabs/ui/scroll-area';
 * <ScrollArea style={{ height: 300 }}>
 *   {longContent}
 * </ScrollArea>
 * ```
 */
export function ScrollArea({
  orientation = "vertical",
  className,
  children,
  ...props
}: ScrollAreaProps) {
  return (
    <div
      {...props}
      className={["prava-scroll-area", className].filter(Boolean).join(" ")}
      data-orientation={orientation}
    >
      {children}
    </div>
  );
}
